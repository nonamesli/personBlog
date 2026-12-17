import React from 'react';
import { LoadingOutlined } from '@ant-design/icons';

export default function LoadMore ({ loading, hasMore, error, onLoadMore, sentinelRef }) {
  return (
    <div className='pb-load-more' ref={sentinelRef}>
      {loading && <span><LoadingOutlined /> 加载中...</span>}
      {!loading && error && (
        <button type='button' onClick={onLoadMore}>加载失败，点击重试</button>
      )}
      {!loading && !error && hasMore && (
        <button type='button' onClick={onLoadMore}>上拉加载更多</button>
      )}
      {!loading && !error && !hasMore && <span>— 已经到底了 —</span>}
    </div>
  );
}
