import React from 'react';
import { Link } from 'react-router-dom';
import { articlePath, TYPE_LABEL, normalizeArticleType } from 'constants/article';
import { formatDate, formatNumber } from 'utils/format';
import { ArticleListSkeleton } from 'components/Common/Skeletons';
import EmptyState from 'components/Common/EmptyState';
import ErrorState from 'components/Common/ErrorState';
import SectionHead from 'components/Common/SectionHead';

export default function FeaturedSection ({ articles = [], status, error, onRetry, isAdmin }) {
  const list = articles.slice(0, 3);
  const main = list[0];
  const side = list.slice(1, 3);

  return (
    <section className='pb-section'>
      <SectionHead
        kicker='FEATURED'
        title='精选长文'
        desc='挑几篇值得完整读一遍的内容，从问题到方案都写清楚。'
        extra={<Link className='pb-btn pb-btn--sm' to='/tech?cat=all'>全部文章</Link>}
      />
      {status === 'loading' && <ArticleListSkeleton rows={2} />}
      {status === 'error' && <ErrorState error={error} onRetry={onRetry} compact />}
      {status === 'empty' && (
        <EmptyState
          title='还没有发布文章'
          desc={isAdmin ? '你还没有写第一篇，现在就开始吧。' : '内容正在准备中。'}
          action={isAdmin ? <Link className='pb-btn pb-btn--primary' to='/write'>去写第一篇</Link> : null}
        />
      )}
      {status === 'success' && (
        <div className='pb-feature-grid'>
          <Link to={articlePath(main)} className='pb-feature-main'>
            <span className='pb-tag pb-tag--primary' style={{ alignSelf: 'flex-start' }}>
              {TYPE_LABEL[normalizeArticleType(main.type)] || '文章'}
            </span>
            <h3>{main.title}</h3>
            <p>{main.description}</p>
            <div style={{ marginTop: 12, fontSize: 12, opacity: 0.8 }}>
              {formatDate(main.submitTime)} · {formatNumber(main.views)} 阅读 · 约 {main.readingTime || 1} 分钟
            </div>
          </Link>
          <div className='pb-feature-side'>
            {side.map(item => (
              <Link key={item.id} to={articlePath(item)} className='pb-feature-small'>
                <span className='pb-tag'>{TYPE_LABEL[normalizeArticleType(item.type)] || '文章'}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className='pb-muted' style={{ marginTop: 8, fontSize: 11.5 }}>
                  {formatDate(item.submitTime)} · {formatNumber(item.views)} 阅读
                </div>
              </Link>
            ))}
            {side.length === 0 && (
              <div className='pb-feature-small'>
                <h3>更多文章正在路上</h3>
                <p>先去技术札记里看看其他内容。</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
