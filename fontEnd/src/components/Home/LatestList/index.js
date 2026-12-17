import React from 'react';
import { Link } from 'react-router-dom';
import { EyeOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { articlePath, TYPE_LABEL, normalizeArticleType } from 'constants/article';
import { formatMonthDay, formatNumber } from 'utils/format';
import SectionHead from 'components/Common/SectionHead';
import ErrorState from 'components/Common/ErrorState';
import EmptyState from 'components/Common/EmptyState';
import TagList from 'components/Common/TagList';

function LatestSkeleton () {
  return (
    <div>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className='pb-latest-item'>
          <div className='pb-skeleton' style={{ width: 56, height: 42 }} />
          <div style={{ flex: 1 }}>
            <div className='pb-skeleton' style={{ width: '62%', height: 16 }} />
            <div className='pb-skeleton' style={{ width: '90%', height: 12, marginTop: 10 }} />
            <div className='pb-skeleton' style={{ width: '40%', height: 10, marginTop: 10 }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function LatestList ({ articles = [], status, error, onRetry, isAdmin }) {
  return (
    <section className='pb-section pb-section--tight'>
      <SectionHead
        kicker='LATEST'
        title='最近在写什么'
        desc='按时间倒序，记录最近的技术与生活。'
        extra={<Link className='pb-btn pb-btn--sm' to='/tech?cat=all'>查看全部</Link>}
      />

      {status === 'loading' && <LatestSkeleton />}
      {status === 'error' && <ErrorState error={error} onRetry={onRetry} compact />}
      {status === 'empty' && (
        <EmptyState
          title='还没有发布文章'
          desc={isAdmin ? '写第一篇，让首页动起来。' : '内容正在准备中。'}
          action={isAdmin ? <Link className='pb-btn pb-btn--primary' to='/write'>去写第一篇</Link> : null}
        />
      )}

      {status === 'success' && (
        <div className='pb-card' style={{ padding: '6px 22px' }}>
          {articles.slice(0, 5).map(article => {
            const date = formatMonthDay(article.submitTime);
            return (
              <div key={article.id} className='pb-latest-item'>
                <div className='pb-latest-item__date' aria-hidden='true'>
                  <b>{date.day}</b>
                  <span>{date.month}</span>
                </div>
                <div className='pb-latest-item__body'>
                  <Link to={articlePath(article)} className='pb-latest-item__title'>{article.title}</Link>
                  <div className='pb-latest-item__desc'>{article.description}</div>
                  <div className='pb-latest-item__meta'>
                    <span className='pb-tag'>{TYPE_LABEL[normalizeArticleType(article.type)] || '文章'}</span>
                    <TagList tags={article.tags} max={2} />
                    <span><ClockCircleOutlined /> 约 {article.readingTime || 1} 分钟</span>
                    <span><EyeOutlined /> {formatNumber(article.views)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
