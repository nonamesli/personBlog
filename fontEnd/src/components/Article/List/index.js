import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useHistory, useLocation } from 'react-router-dom';
import { ARTICLE_PAGE_SIZE, parseListQuery, toListSearch, TYPE_FULL_LABEL, TYPE_LABEL } from 'constants/article';
import { getArticleList, getArticleStats } from 'api/article';
import useMediaQuery from 'hooks/useMediaQuery';
import useRequest from 'hooks/useRequest';
import { useAuth } from 'context/AuthContext';
import PageContainer from 'components/Common/PageContainer';
import AsyncBoundary from 'components/Common/AsyncBoundary';
import { ArticleListSkeleton } from 'components/Common/Skeletons';
import ArticleCard from 'components/Article/Card';
import ListHeader from 'components/Article/ListHeader';
import Filters from 'components/Article/Filters';
import ListEmpty from 'components/Article/ListEmpty';
import ArticlePagination from 'components/Article/Pagination';
import LoadMore from 'components/Article/LoadMore';
import WidgetRank from 'components/Sidebar/WidgetRank';
import WidgetTags from 'components/Sidebar/WidgetTags';

const DEFAULT_DESCRIPTION = {
  tech: '记录前端开发、工具链等领域的实践与思考。从 React 到 Node.js，从 Webpack 到数据库优化，每一篇都是真实项目中踩坑后的沉淀。',
  live: '生活不止代码，还有诗和远方。这里分享日常感悟、读书笔记、旅行见闻，以及那些与技术无关却同样珍贵的瞬间。'
};

export default function ArticleList ({ defaultCat = 'tech', title, description }) {
  const history = useHistory();
  const location = useLocation();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const { isAdmin } = useAuth();
  const query = parseListQuery(location.search, defaultCat);

  const [list, setList] = useState([]);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadMoreError, setLoadMoreError] = useState(null);
  const [loadedPage, setLoadedPage] = useState(query.page);
  const [refreshTick, setRefreshTick] = useState(0);

  const inFlightRef = useRef(false);
  const requestIdRef = useRef(0);
  const sentinelRef = useRef(null);

  const statsReq = useRequest(
    () => getArticleStats(query.cat === 'all' ? {} : { type: query.cat }),
    { deps: [query.cat], emptyWhen: () => false }
  );

  const rankReq = useRequest(
    () => getArticleList({ type: query.cat, pageNum: 1, pageSize: 5, sort: 'views' }),
    { deps: [query.cat], emptyWhen: () => false }
  );

  useEffect(() => {
    const id = ++requestIdRef.current;
    inFlightRef.current = true;
    setStatus('loading');
    setError(null);
    setLoadMoreError(null);

    getArticleList({
      type: query.cat,
      tag: query.tag || undefined,
      keyword: query.keyword || undefined,
      sort: query.sort,
      pageNum: query.page,
      pageSize: ARTICLE_PAGE_SIZE
    })
      .then(res => {
        if (id !== requestIdRef.current) return;
        const data = res.data || [];
        setList(data);
        setTotal(res.total || 0);
        setLoadedPage(query.page);
        setStatus(data.length ? 'success' : 'empty');
      })
      .catch(err => {
        if (id !== requestIdRef.current) return;
        setError(err);
        setStatus(err.isForbidden ? 'forbidden' : err.isNotFound ? 'notFound' : 'error');
      })
      .finally(() => {
        if (id === requestIdRef.current) inFlightRef.current = false;
      });

    return () => { requestIdRef.current += 1; };
  }, [query.cat, query.tag, query.keyword, query.sort, query.page, refreshTick]);

  useEffect(() => {
    if (!isMobile) return undefined;
    const node = sentinelRef.current;
    if (!node || status !== 'success') return undefined;

    const observer = new IntersectionObserver(entries => {
      if (entries[0]?.isIntersecting) loadMore();
    }, { rootMargin: '220px' });
    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile, status, list.length, total, loadedPage]);

  const loadMore = useCallback(() => {
    if (inFlightRef.current || list.length >= total) return;
    const nextPage = loadedPage + 1;
    const requestId = requestIdRef.current;
    inFlightRef.current = true;
    setLoadingMore(true);
    setLoadMoreError(null);

    getArticleList({
      type: query.cat,
      tag: query.tag || undefined,
      keyword: query.keyword || undefined,
      sort: query.sort,
      pageNum: nextPage,
      pageSize: ARTICLE_PAGE_SIZE
    })
      .then(res => {
        if (requestId !== requestIdRef.current) return;
        setList(prev => [...prev, ...(res.data || [])]);
        setTotal(res.total || 0);
        setLoadedPage(nextPage);
      })
      .catch(err => {
        if (requestId !== requestIdRef.current) return;
        setLoadMoreError(err);
      })
      .finally(() => {
        if (requestId !== requestIdRef.current) return;
        inFlightRef.current = false;
        setLoadingMore(false);
      });
  }, [loadedPage, list.length, total, query.cat, query.tag, query.keyword, query.sort]);

  const updateQuery = (patch) => {
    const next = { ...query, ...patch, page: patch.page || 1 };
    history.replace(`${location.pathname}${toListSearch(next)}`);
  };

  const handleTabChange = (key) => {
    const base = key === 'live' ? '/live' : '/tech';
    const params = new URLSearchParams();
    params.set('cat', key);
    if (query.keyword) params.set('keyword', query.keyword);
    history.push(`${base}?${params.toString()}`);
  };

  const handleClear = () => {
    history.replace(`${location.pathname}${toListSearch({ cat: query.cat, sort: query.sort, page: 1 })}`);
  };

  const pageTitle = query.cat === 'all'
    ? '全部文章'
    : (title || TYPE_FULL_LABEL[query.cat] || '文章列表');
  const pageDesc = query.cat === 'all'
    ? '把技术札记与生活随笔放在一起，按时间与热度浏览。'
    : (description || DEFAULT_DESCRIPTION[query.cat] || '');

  // http 返回的是信封 { data, meta }，业务数据在 data.data
  const stats = statsReq.data?.data;
  const tags = stats?.tags || [];

  return (
    <div className='pb-page'>
      <PageContainer columns='two'>
        <div>
          <ListHeader
            cat={query.cat}
            title={pageTitle}
            description={pageDesc}
            stats={stats}
            total={status === 'success' || status === 'empty' ? total : null}
            tagCount={stats ? tags.length : null}
            latest={stats?.types?.[query.cat]?.latestTime}
            onTabChange={handleTabChange}
          />

          <Filters
            tags={tags}
            activeTag={query.tag}
            sort={query.sort}
            onTagChange={tag => updateQuery({ tag })}
            onSortChange={sort => updateQuery({ sort })}
          />

          {query.keyword && (
            <div className='pb-search-banner'>
              <span>搜索：<strong>{query.keyword}</strong></span>
              <button type='button' className='pb-btn pb-btn--text' onClick={handleClear}>清除搜索</button>
            </div>
          )}

          <AsyncBoundary
            status={status}
            error={error}
            onRetry={() => setRefreshTick(v => v + 1)}
            skeleton={<ArticleListSkeleton rows={3} />}
            empty={
              <ListEmpty
                hasFilter={!!(query.tag || query.keyword)}
                isAdmin={isAdmin}
                onClear={handleClear}
              />
            }
          >
            <div style={{ marginTop: 8 }}>
              {list.map((article, index) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  pinned={index === 0 && !query.tag && !query.keyword && query.sort === 'new'}
                />
              ))}
            </div>

            {!isMobile && (
              <ArticlePagination
                page={query.page}
                total={total}
                pageSize={ARTICLE_PAGE_SIZE}
                onChange={page => {
                  updateQuery({ page });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {isMobile && (
              <LoadMore
                loading={loadingMore}
                hasMore={list.length < total}
                error={loadMoreError}
                onLoadMore={loadMore}
                sentinelRef={sentinelRef}
              />
            )}
          </AsyncBoundary>
        </div>

        <aside className='pb-sidebar'>
          <WidgetRank
            title='本栏目热榜'
            articles={rankReq.data?.data || []}
            moreTo={`/${query.cat === 'live' ? 'live' : 'tech'}?cat=${query.cat}&sort=views`}
          />
          <WidgetTags tags={tags} type={query.cat} />
          <div className='pb-write-cta'>
            <h3>有想写的东西？</h3>
            <p>把踩过的坑写下来，下一次就能少走一点弯路。</p>
            <Link to='/write'>去写文章 →</Link>
          </div>
          <div className='pb-widget'>
            <div className='pb-widget__body'>
              <p className='pb-muted' style={{ fontSize: 12.5, marginBottom: 8 }}>
                当前栏目：{query.cat === 'all' ? '全部文章' : TYPE_LABEL[query.cat]}
              </p>
              <Link className='pb-btn pb-btn--sm' to='/guestbook'>去留言板聊聊</Link>
            </div>
          </div>
        </aside>
      </PageContainer>
    </div>
  );
}
