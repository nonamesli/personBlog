import React from 'react';
import BreadCrumb from 'components/BreadCrumb';
import ArticleList from 'components/Article/List';

const pathList = [
  { name: '首页', path: '/' },
  { name: '技术札记', path: '/tech' }
];

export default function Tech () {
  return (
    <>
      <div className='pb-container' style={{ marginTop: 20 }}>
        <BreadCrumb pathList={pathList} />
      </div>
      <ArticleList defaultCat='tech' />
    </>
  );
}
