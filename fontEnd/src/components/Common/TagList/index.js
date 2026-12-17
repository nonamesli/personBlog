import React from 'react';
import { Link } from 'react-router-dom';

// 标签渲染：最多 N 个；传 type 时生成列表页筛选链接
export default function TagList ({ tags = [], max = 5, type, clickable = false, className = '' }) {
  const list = (Array.isArray(tags) ? tags : []).filter(Boolean).slice(0, max);
  if (!list.length) return null;

  return (
    <div className={`pb-tag-list ${className}`}>
      {list.map(tag => {
        const href = type
          ? `/${type === 'all' ? 'tech' : type}?cat=${type}&tag=${encodeURIComponent(tag)}`
          : null;
        if (clickable && href) {
          return (
            <Link key={tag} to={href} className='pb-tag pb-tag--primary'>{tag}</Link>
          );
        }
        return <span key={tag} className='pb-tag'>{tag}</span>;
      })}
    </div>
  );
}
