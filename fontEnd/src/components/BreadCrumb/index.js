import React from 'react';
import { Breadcrumb } from 'antd';
import { Link } from 'react-router-dom';

// 保留原有 pathList 入参： [{ name, path }]
export default function BreadCrumb ({ pathList = [] }) {
  if (!pathList.length) return null;

  return (
    <Breadcrumb className='pb-breadcrumb' aria-label='面包屑导航'>
      {pathList.map((item, index) => {
        const isLast = index === pathList.length - 1;
        return (
          <Breadcrumb.Item key={`${item.path}-${index}`}>
            {isLast || !item.path
              ? <span aria-current={isLast ? 'page' : undefined}>{item.name}</span>
              : <Link to={item.path}>{item.name}</Link>}
          </Breadcrumb.Item>
        );
      })}
    </Breadcrumb>
  );
}
