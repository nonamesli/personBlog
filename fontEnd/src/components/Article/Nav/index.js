import React from 'react';
import { Link } from 'react-router-dom';
import { articlePath } from 'constants/article';

export default function ArticleNav ({ article }) {
  if (!article?.prevArticle && !article?.nextArticle) return null;
  const type = article.type;

  return (
    <div className='pb-article-nav'>
      {article.prevArticle ? (
        <Link
          to={articlePath({ id: article.prevArticle.id, type })}
          className='pb-article-nav__item'
        >
          <span>← 上一篇</span>
          <strong>{article.prevArticle.title}</strong>
        </Link>
      ) : <span />}

      {article.nextArticle ? (
        <Link
          to={articlePath({ id: article.nextArticle.id, type })}
          className='pb-article-nav__item pb-article-nav__item--next'
        >
          <span>下一篇 →</span>
          <strong>{article.nextArticle.title}</strong>
        </Link>
      ) : <span />}
    </div>
  );
}
