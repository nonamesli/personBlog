import React from 'react';
import { Link } from 'react-router-dom';
import { PushpinOutlined, EyeOutlined, UserOutlined } from '@ant-design/icons';
import { articlePath, normalizeArticleType, TYPE_LABEL } from 'constants/article';
import { formatDate, formatReadingTime, formatNumber } from 'utils/format';
import TagList from 'components/Common/TagList';

export default function ArticleCard ({ article, pinned = false, showTags = true }) {
  if (!article) return null;
  const type = normalizeArticleType(article.type) || 'tech';
  const isPublic = article.is_public !== 0;

  return (
    <article className={`pb-article-card ${pinned ? 'pb-article-card--pinned' : ''}`}>
      <div className='pb-article-card__top'>
        <span className={`pb-article-card__badge ${type === 'live' ? 'pb-article-card__badge--live' : ''}`}>
          {TYPE_LABEL[type]}
        </span>
        <span>{formatDate(article.submitTime)}</span>
        {article.readingTime > 0 && <span>{formatReadingTime(article.readingTime)}</span>}
        {pinned && (
          <span className='pb-article-card__pin'>
            <PushpinOutlined aria-hidden='true' /> 置顶
          </span>
        )}
        {!isPublic && <span className='pb-tag'>非公开</span>}
      </div>

      <h3 className='pb-article-card__title'>
        <Link to={articlePath(article)}>{article.title}</Link>
      </h3>
      {article.description && <p className='pb-article-card__desc'>{article.description}</p>}

      <div className='pb-article-card__foot'>
        <div className='pb-article-meta'>
          <span className='pb-article-meta__item'>
            <UserOutlined aria-hidden='true' /> {article.submiter || '青春的脚步'}
          </span>
          <span className='pb-article-meta__item'>
            <EyeOutlined aria-hidden='true' /> {formatNumber(article.views)} 阅读
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          {showTags && <TagList tags={article.tags} max={3} />}
          <Link to={articlePath(article)} className='pb-article-card__read'>阅读全文 →</Link>
        </div>
      </div>
    </article>
  );
}
