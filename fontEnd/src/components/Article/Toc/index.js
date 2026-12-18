import React from 'react';
import { scrollToHeading } from 'utils/toc';

export default function Toc ({ items = [], activeId }) {
  if (!items.length) {
    return (
      <div className='pb-toc'>
        <h3>目录</h3>
        <p className='pb-muted' style={{ marginTop: 8, fontSize: 12.5 }}>本文暂无小标题</p>
      </div>
    );
  }

  return (
    <nav className='pb-toc' aria-label='文章目录'>
      <h3>目录</h3>
      <div className='pb-toc__list'>
        {items.map(item => (
          <button
            key={item.id}
            type='button'
            className={`pb-toc__item ${item.level === 3 ? 'pb-toc__item--h3' : ''} ${activeId === item.id ? 'is-active' : ''}`}
            onClick={() => scrollToHeading(item.id)}
            style={{ border: 0, background: 'transparent', width: '100%', textAlign: 'left', cursor: 'pointer' }}
          >
            {item.text}
          </button>
        ))}
      </div>
    </nav>
  );
}
