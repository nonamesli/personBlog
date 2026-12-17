import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundState ({
  title = '页面或内容不存在',
  desc = '它可能已被删除，或链接地址有误。',
  backTo = '/',
  backText = '回到首页'
}) {
  return (
    <div className='pb-state'>
      <div className='pb-state__code' aria-hidden='true'>404</div>
      <h2 className='pb-state__title'>{title}</h2>
      <p className='pb-state__desc'>{desc}</p>
      <div className='pb-state__actions'>
        <Link className='pb-btn pb-btn--primary' to={backTo}>{backText}</Link>
        <Link className='pb-btn' to='/tech'>浏览文章</Link>
      </div>
    </div>
  );
}
