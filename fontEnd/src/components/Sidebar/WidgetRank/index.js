import React from 'react';
import { Link } from 'react-router-dom';
import { articlePath } from 'constants/article';
import { formatNumber } from 'utils/format';
import Widget from 'components/Sidebar/Widget';

export default function WidgetRank ({ articles = [], title = '热门文章', moreTo }) {
  return (
    <Widget
      title={title}
      extra={moreTo ? <Link to={moreTo}>更多</Link> : null}
    >
      {articles.length === 0 && <p className='pb-muted' style={{ fontSize: 12.5 }}>暂无数据</p>}
      {articles.map((article, index) => (
        <Link key={article.id} to={articlePath(article)} className='pb-rank-item'>
          <span className={`pb-rank-item__index ${index < 3 ? 'is-top' : ''}`}>{index + 1}</span>
          <span className='pb-rank-item__title'>{article.title}</span>
          <span className='pb-rank-item__views'>{formatNumber(article.views)}</span>
        </Link>
      ))}
    </Widget>
  );
}
