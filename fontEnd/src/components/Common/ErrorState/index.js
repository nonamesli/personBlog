import React from 'react';
import { Button } from 'antd';
import { WarningOutlined } from '@ant-design/icons';

export default function ErrorState ({ error, onRetry, title = '内容加载失败', compact = false }) {
  return (
    <div className={`pb-error ${compact ? 'pb-error--compact' : ''}`} role='alert'>
      <WarningOutlined className='pb-error__icon' />
      <div className='pb-error__main'>
        <div className='pb-error__title'>{title}</div>
        <div className='pb-error__desc'>{error?.message || '请检查网络后重试'}</div>
      </div>
      {onRetry && (
        <Button type='primary' ghost onClick={onRetry}>重试</Button>
      )}
    </div>
  );
}
