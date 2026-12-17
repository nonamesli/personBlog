import React from 'react';
import { Link } from 'react-router-dom';
import { articlePath, TYPE_LABEL, normalizeArticleType } from 'constants/article';
import { formatDate, formatNumber } from 'utils/format';

export default function Related ({ articles = [], current }) {
  if (!articles.length) return null;

  return (
    <section className='pb-detail-head' style={{ flexDirection: 'column', alignItems: 'stretch' }}>
      <h2>相关文章</h2>
      <div className='pb-related'>
        {articles.slice(0, 3).map(item => (
          <Link
            key={item.id}
            to={articlePath({ id: item.id, type: item.type || current?.type })}
            className='pb-related__card'
          >
            <span className='pb-tag'>{TYPE_LABEL[normalizeArticleType(item.type)] || '文章'}</span>
            <h4>{item.title}</h4>
            <span>{formatDate(item.submitTime)} · {formatNumber(item.views)} 阅读</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
