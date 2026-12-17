import React from 'react';
import BreadCrumb from 'components/BreadCrumb';
import ArticleList from 'components/Article/List';

const pathList = [
  { name: '首页', path: '/' },
  { name: '生活随笔', path: '/live' }
];

export default function Live () {
  return (
    <>
      <div className='pb-container' style={{ marginTop: 20 }}>
        <BreadCrumb pathList={pathList} />
      </div>
      <ArticleList defaultCat='live' />
    </>
  );
}
