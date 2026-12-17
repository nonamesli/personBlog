import React, { useCallback, useRef, useState } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { Modal, message } from 'antd';
import { getArticleDetail, deleteArticle } from 'api/article';
import useRequest from 'hooks/useRequest';
import useScrollSpy from 'hooks/useScrollSpy';
import { useAuth } from 'context/AuthContext';
import PageContainer from 'components/Common/PageContainer';
import AsyncBoundary from 'components/Common/AsyncBoundary';
import { ArticleDetailSkeleton } from 'components/Common/Skeletons';
import BreadCrumb from 'components/BreadCrumb';
import DetailHeader from 'components/Article/DetailHeader';
import DetailBody from 'components/Article/DetailBody';
import Toc from 'components/Article/Toc';
import Copyright from 'components/Article/Copyright';
import AuthorCard from 'components/Article/AuthorCard';
import ArticleNav from 'components/Article/Nav';
import Related from 'components/Article/Related';
import Comments from 'components/Article/Comments';
import ReadingProgress from 'components/Article/ReadingProgress';
import BackTop from 'components/Common/BackTop';
import NotFoundState from 'components/Common/NotFoundState';
import ForbiddenState from 'components/Common/ForbiddenState';

export default function Detail () {
  const { id } = useParams();
  const history = useHistory();
  const { user, isAdmin } = useAuth();
  const [toc, setToc] = useState([]);
  const bodyRef = useRef(null);

  const detailReq = useRequest(
    () => getArticleDetail(id),
    { deps: [id], emptyWhen: data => !(data?.data?.length) }
  );

  const rawArticle = detailReq.data?.data?.[0];
  // 切换文章时 useRequest 会保留上一份 data，id 不一致时按 loading 处理，避免闪回旧内容
  const article = rawArticle && String(rawArticle.id) === String(id) ? rawArticle : null;
  const detailStatus = detailReq.status === 'success' && rawArticle && !article ? 'loading' : detailReq.status;
  const activeId = useScrollSpy(toc.map(item => item.id));

  const canEdit = article && (isAdmin || (user && Number(user.id) === Number(article.user_id)));
  const isOwner = article && user && Number(user.id) === Number(article.user_id);

  const handleCopy = useCallback(() => {
    const url = window.location.href;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url)
        .then(() => message.success('链接已复制'))
        .catch(() => message.warning('复制失败，请手动复制地址栏'));
    } else {
      message.info(url);
    }
  }, []);

  const handleDelete = () => {
    Modal.confirm({
      title: '确认删除',
      content: '删除后无法恢复，是否继续？',
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        try {
          await deleteArticle(article.id);
          message.success('删除成功');
          history.push(`/${article.type || 'tech'}`);
        } catch (err) {
          message.error(err.message || '删除失败');
        }
      }
    });
  };

  if (detailReq.status === 'forbidden') {
    return (
      <div className='pb-page'>
        <PageContainer>
          <BreadCrumb pathList={[{ name: '首页', path: '/' }, { name: '文章详情' }]} />
          <ForbiddenState
            title='该文章为非公开状态'
            desc='只有作者或管理员可以查看这篇内容。登录作者账号后再试。'
            backTo='/tech'
          />
        </PageContainer>
      </div>
    );
  }

  if (detailReq.status === 'notFound') {
    return (
      <div className='pb-page'>
        <PageContainer>
          <BreadCrumb pathList={[{ name: '首页', path: '/' }, { name: '文章详情' }]} />
          <NotFoundState title='文章不存在或已删除' backTo='/tech' backText='返回文章列表' />
        </PageContainer>
      </div>
    );
  }

  return (
    <div className='pb-page'>
      {article && <ReadingProgress targetRef={bodyRef} />}
      <PageContainer>
        <AsyncBoundary
          status={detailStatus}
          error={detailReq.error}
          onRetry={detailReq.refresh}
          skeleton={<ArticleDetailSkeleton />}
        >
          {article && (
            <div className='pb-detail'>
              <main className='pb-detail__main'>
                <DetailHeader
                  article={article}
                  canEdit={canEdit}
                  isOwner={isOwner}
                  isAdmin={isAdmin}
                  onDelete={handleDelete}
                  onCopy={handleCopy}
                />

                <DetailBody html={article.content} onTocChange={setToc} bodyRef={bodyRef} />

                <div className='pb-detail-footer'>
                  <Copyright article={article} />
                  <AuthorCard />
                  <ArticleNav article={article} />
                  <Related articles={article.related || []} current={article} />
                  <Comments />
                </div>
              </main>

              <aside className='pb-detail-aside'>
                <Toc items={toc} activeId={activeId} />
                <div className='pb-widget'>
                  <div className='pb-widget__body' style={{ display: 'grid', gap: 8 }}>
                    <button type='button' className='pb-btn pb-btn--sm' onClick={handleCopy}>复制链接</button>
                    <a className='pb-btn pb-btn--sm' href='#comments'>去评论</a>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </AsyncBoundary>
      </PageContainer>
      <BackTop />
    </div>
  );
}
