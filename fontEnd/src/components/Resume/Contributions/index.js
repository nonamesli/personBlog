import React from 'react';

export default function Contributions ({ items = [] }) {
  if (!items.length) {
    return <p className='pb-muted' style={{ fontSize: 13 }}>暂无项目贡献记录。</p>;
  }
  return (
    <div className='pb-contribution-grid'>
      {items.map((item, index) => (
        <div key={index} className='pb-contribution-grid__card'>{item}</div>
      ))}
    </div>
  );
}
