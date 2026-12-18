import React from 'react';

// 1180 容器；columns="two" 时输出 1fr / 308px 两栏
export default function PageContainer ({ children, columns = 'one', className = '' }) {
  const inner = columns === 'two'
    ? <div className={`pb-layout-2col ${className}`}>{children}</div>
    : <div className={className}>{children}</div>;

  return <div className='pb-container'>{inner}</div>;
}
