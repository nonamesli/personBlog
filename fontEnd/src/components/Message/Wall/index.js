import React from 'react';
import { MESSAGE_SORT_OPTIONS } from 'constants/messages';
import { MessageSkeleton } from 'components/Common/Skeletons';
import ErrorState from 'components/Common/ErrorState';
import EmptyState from 'components/Common/EmptyState';
import MessageCard from 'components/Message/Card';

export default function MessageWall ({
  list,
  status,
  error,
  total,
  sort,
  onSortChange,
  onRetry,
  admin,
  adminStatus,
  onAdminStatusChange,
  onLike,
  onReply,
  onStatus,
  onDelete,
  hasMore,
  loadingMore,
  onLoadMore,
  onFocusForm
}) {
  return (
    <section className='pb-message-wall'>
      <div className='pb-message-wall__head'>
        <h2>留言墙 <span className='pb-muted' style={{ fontSize: 13, fontWeight: 400 }}>共 {total} 条</span></h2>
        <div className='pb-message-wall__sort' role='group' aria-label='留言排序'>
          {MESSAGE_SORT_OPTIONS.map(opt => (
            <button
              key={opt.value}
              type='button'
              className={`pb-filters__chip ${sort === opt.value ? 'is-active' : ''}`}
              onClick={() => onSortChange(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {admin && (
        <div className='pb-message-wall__sort' role='group' aria-label='留言状态筛选' style={{ marginBottom: 14 }}>
          {[
            { value: '1', label: '已发布' },
            { value: '0', label: '待审核' },
            { value: '2', label: '已隐藏' },
            { value: 'all', label: '全部' }
          ].map(opt => (
            <button
              key={opt.value}
              type='button'
              className={`pb-filters__chip ${adminStatus === opt.value ? 'is-active' : ''}`}
              onClick={() => onAdminStatusChange(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {status === 'loading' && <MessageSkeleton rows={3} />}
      {status === 'error' && <ErrorState error={error} onRetry={onRetry} />}
      {status === 'empty' && (
        <EmptyState
          title='还没有留言，来做第一个'
          desc='说点什么吧，技术问题、建议或打个招呼都行。'
          action={<button type='button' className='pb-btn pb-btn--primary' onClick={onFocusForm}>去写留言</button>}
        />
      )}

      {status === 'success' && (
        <>
          {list.map(item => (
            <MessageCard
              key={item.id}
              item={item}
              admin={admin}
              onLike={onLike}
              onReply={onReply}
              onStatus={onStatus}
              onDelete={onDelete}
            />
          ))}
          <div className='pb-load-more'>
            {loadingMore && <span>加载中...</span>}
            {!loadingMore && hasMore && (
              <button type='button' onClick={onLoadMore}>加载更多留言</button>
            )}
            {!loadingMore && !hasMore && list.length > 0 && <span>— 已经到底了 —</span>}
          </div>
        </>
      )}
    </section>
  );
}
