import React from 'react';
import { timeAgo, formatNumber } from 'utils/format';
import BreadCrumb from 'components/BreadCrumb';

export default function MessageHero ({ stats }) {
  return (
    <>
      <BreadCrumb pathList={[{ name: '首页', path: '/' }, { name: '留言板' }]} />
      <header className='pb-message-hero'>
        <span className='pb-kicker'>GUESTBOOK</span>
        <h1>路过就留个脚印</h1>
        <p>
          技术问题我会给可执行的答案，合作请直接邮件。拒绝广告与无关推广。
          留言会展示在下方，博主回复会以高亮块标出。
        </p>
        <div className='pb-message-hero__stats'>
          <div className='pb-message-hero__stat'>
            <b>{stats ? formatNumber(stats.total) : '—'}</b>
            <span>条留言</span>
          </div>
          <div className='pb-message-hero__stat'>
            <b>{stats ? formatNumber(stats.visitors) : '—'}</b>
            <span>位访客</span>
          </div>
          <div className='pb-message-hero__stat'>
            <b>{stats?.lastAt ? timeAgo(stats.lastAt) : '—'}</b>
            <span>最近留言</span>
          </div>
          <div className='pb-message-hero__stat'>
            <b>24h</b>
            <span>工作日回复</span>
          </div>
        </div>
      </header>
    </>
  );
}
