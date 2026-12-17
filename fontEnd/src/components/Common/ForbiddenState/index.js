import React from 'react';
import { Button } from 'antd';
import { LockOutlined } from '@ant-design/icons';
import { Link, useLocation } from 'react-router-dom';

export default function ForbiddenState ({
  title = '该内容暂不可见',
  desc = '该文章为非公开状态，只有作者或管理员可以查看。',
  loginTo = true,
  backTo = '/tech',
  backText = '返回文章列表'
}) {
  const location = useLocation();
  const redirect = encodeURIComponent(location.pathname + location.search);

  return (
    <div className='pb-state'>
      <div className='pb-state__icon' aria-hidden='true'><LockOutlined /></div>
      <h2 className='pb-state__title'>{title}</h2>
      <p className='pb-state__desc'>{desc}</p>
      <div className='pb-state__actions'>
        {loginTo && <Link className='pb-btn pb-btn--primary' to={`/login?redirect=${redirect}`}>去登录</Link>}
        <Link className='pb-btn' to={backTo}>{backText}</Link>
      </div>
    </div>
  );
}
