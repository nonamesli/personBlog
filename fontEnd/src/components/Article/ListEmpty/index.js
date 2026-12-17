import React from 'react';
import { Button } from 'antd';
import { Link } from 'react-router-dom';
import EmptyState from 'components/Common/EmptyState';

export default function ListEmpty ({ hasFilter, isAdmin, onClear }) {
  if (hasFilter) {
    return (
      <EmptyState
        title='这个筛选条件下还没有文章'
        desc='试试清除标签或关键词，或者看看全部文章。'
        action={<Button type='primary' onClick={onClear}>清除筛选</Button>}
      />
    );
  }

  return (
    <EmptyState
      title='这个栏目还没有文章'
      desc={isAdmin ? '作为管理员，你可以写下第一篇。' : '内容正在准备中，先去别的栏目逛逛。'}
      action={
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link className='pb-btn' to='/tech?cat=all'>查看全部文章</Link>
          {isAdmin && <Link className='pb-btn pb-btn--primary' to='/write'>写第一篇</Link>}
        </div>
      }
    />
  );
}
