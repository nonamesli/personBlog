import React from 'react';
import { Tabs } from 'antd';
import { TYPE_FULL_LABEL } from 'constants/article';
import { formatDate, formatNumber } from 'utils/format';

const { TabPane } = Tabs;

export default function ListHeader ({
  cat,
  title,
  description,
  stats,
  total,
  tagCount,
  latest,
  onTabChange
}) {
  const catStat = stats?.types?.[cat === 'all' ? 'all' : cat] || {};

  return (
    <header className='pb-list-header'>
      <span className='pb-kicker'>ARTICLES</span>
      <h1 className='pb-list-header__title'>{title}</h1>
      <p className='pb-list-header__desc'>{description}</p>

      <div className='pb-list-header__stats'>
        <div className='pb-list-header__stat'>
          <b>{total ?? '—'}</b>
          <span>当前筛选</span>
        </div>
        <div className='pb-list-header__stat'>
          <b>{catStat.total ?? '—'}</b>
          <span>栏目总数</span>
        </div>
        <div className='pb-list-header__stat'>
          <b>{tagCount ?? '—'}</b>
          <span>标签数</span>
        </div>
        <div className='pb-list-header__stat'>
          <b>{catStat.totalViews !== undefined ? formatNumber(catStat.totalViews) : '—'}</b>
          <span>累计阅读</span>
        </div>
        <div className='pb-list-header__stat'>
          <b>{formatDate(catStat.latestTime || latest) || '—'}</b>
          <span>最近更新</span>
        </div>
      </div>

      <Tabs
        className='pb-list-header__tabs'
        activeKey={cat}
        onChange={onTabChange}
        animated={false}
      >
        <TabPane tab='全部文章' key='all' />
        <TabPane tab={TYPE_FULL_LABEL.tech} key='tech' />
        <TabPane tab={TYPE_FULL_LABEL.live} key='live' />
      </Tabs>
    </header>
  );
}
