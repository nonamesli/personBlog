import React from 'react';
import { UserOutlined, CalendarOutlined, ClockCircleOutlined, EyeOutlined } from '@ant-design/icons';
import { formatDate, formatReadingTime, formatNumber } from 'utils/format';

export default function ArticleMeta ({ article, compact = false, showAuthor = true }) {
  if (!article) return null;
  return (
    <div className={`pb-article-meta ${compact ? 'pb-article-meta--compact' : ''}`}>
      {showAuthor && (
        <span className='pb-article-meta__item'>
          <UserOutlined aria-hidden='true' /> {article.submiter || '青春的脚步'}
        </span>
      )}
      <span className='pb-article-meta__item'>
        <CalendarOutlined aria-hidden='true' /> {formatDate(article.submitTime)}
      </span>
      {article.readingTime > 0 && (
        <span className='pb-article-meta__item'>
          <ClockCircleOutlined aria-hidden='true' /> {formatReadingTime(article.readingTime)}
        </span>
      )}
      <span className='pb-article-meta__item'>
        <EyeOutlined aria-hidden='true' /> {formatNumber(article.views)}
      </span>
    </div>
  );
}
