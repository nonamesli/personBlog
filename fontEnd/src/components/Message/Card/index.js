import React, { useState } from 'react';
import { Button, Input, Modal, message as antMessage } from 'antd';
import {
  LikeOutlined,
  LikeFilled,
  PushpinOutlined,
  EyeInvisibleOutlined,
  DeleteOutlined,
  MessageOutlined
} from '@ant-design/icons';
import { timeAgo } from 'utils/format';

export default function MessageCard ({
  item,
  admin,
  onLike,
  onReply,
  onStatus,
  onDelete
}) {
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [replyLoading, setReplyLoading] = useState(false);

  const handleReply = async () => {
    if (!replyText.trim()) {
      antMessage.warning('回复内容不能为空');
      return;
    }
    setReplyLoading(true);
    try {
      await onReply(item.id, replyText.trim());
      setReplyOpen(false);
      setReplyText('');
    } finally {
      setReplyLoading(false);
    }
  };

  const handleDelete = () => {
    Modal.confirm({
      title: '删除这条留言？',
      content: '删除后不可恢复。',
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: () => onDelete(item.id)
    });
  };

  return (
    <article className={`pb-message-card ${item.is_top ? 'pb-message-card--top' : ''}`}>
      <div className='pb-message-card__head'>
        <div className='pb-message-card__avatar' aria-hidden='true'>
          {item.nickname.slice(0, 1)}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className='pb-message-card__who'>
            <span className='pb-message-card__name'>{item.nickname}</span>
            {item.is_author && <span className='pb-tag pb-tag--primary'>博主</span>}
            {item.is_top === 1 && (
              <span className='pb-tag' style={{ color: '#b45309' }}><PushpinOutlined /> 置顶</span>
            )}
            {item.status === 0 && <span className='pb-tag'>审核中</span>}
            {item.status === 2 && <span className='pb-tag' style={{ color: '#b91c1c' }}>已隐藏</span>}
            {item.website && (
              <a href={item.website} target='_blank' rel='noreferrer' className='pb-tag'>网站</a>
            )}
          </div>
          <div className='pb-message-card__time'>{timeAgo(item.created_at)}</div>
        </div>
      </div>

      <div className='pb-message-card__body'>{item.content}</div>

      {item.reply && (
        <div className='pb-message-card__reply'>
          <b>博主回复</b>
          <div>{item.reply.content}</div>
        </div>
      )}

      <div className='pb-message-card__actions'>
        <button
          type='button'
          className={`pb-message-card__action ${item.liked ? 'is-liked' : ''}`}
          onClick={() => onLike(item)}
          aria-label={item.liked ? '已点赞' : '点赞'}
        >
          {item.liked ? <LikeFilled /> : <LikeOutlined />} {item.like_count || 0}
        </button>
        <span>{timeAgo(item.created_at)}</span>

        {admin && (
          <div className='pb-message-card__admin'>
            <button type='button' className='pb-message-card__action' onClick={() => setReplyOpen(v => !v)}>
              <MessageOutlined /> 回复
            </button>
            <button
              type='button'
              className='pb-message-card__action'
              onClick={() => onStatus(item.id, { is_top: item.is_top ? 0 : 1 })}
            >
              <PushpinOutlined /> {item.is_top ? '取消置顶' : '置顶'}
            </button>
            {item.status !== 1 && (
              <button
                type='button'
                className='pb-message-card__action'
                onClick={() => onStatus(item.id, { status: 1 })}
              >
                {item.status === 0 ? '通过' : '恢复'}
              </button>
            )}
            {item.status !== 2 && (
              <button
                type='button'
                className='pb-message-card__action'
                onClick={() => onStatus(item.id, { status: 2 })}
              >
                <EyeInvisibleOutlined /> 隐藏
              </button>
            )}
            <button type='button' className='pb-message-card__action' onClick={handleDelete}>
              <DeleteOutlined /> 删除
            </button>
          </div>
        )}
      </div>

      {replyOpen && admin && (
        <div style={{ marginTop: 12 }}>
          <Input.TextArea
            rows={2}
            value={replyText}
            onChange={e => setReplyText(e.target.value)}
            maxLength={300}
            placeholder='以博主身份回复...'
          />
          <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
            <Button type='primary' size='small' loading={replyLoading} onClick={handleReply}>保存回复</Button>
            <Button size='small' onClick={() => setReplyOpen(false)}>取消</Button>
          </div>
        </div>
      )}
    </article>
  );
}
