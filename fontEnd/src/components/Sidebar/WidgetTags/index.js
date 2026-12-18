import React from 'react';
import { Link } from 'react-router-dom';
import Widget from 'components/Sidebar/Widget';

export default function WidgetTags ({ tags = [], type = 'all', title = '常用标签', limit = 12 }) {
  const list = tags.slice(0, limit);
  return (
    <Widget
      title={title}
      extra={<Link to={`/tech?cat=all`}>全部</Link>}
    >
      {list.length === 0 && <p className='pb-muted' style={{ fontSize: 12.5 }}>暂无标签</p>}
      <div className='pb-tag-list'>
        {list.map(tag => {
          const cat = type === 'all' ? 'all' : type;
          const to = `/${cat === 'live' ? 'live' : 'tech'}?cat=${cat}&tag=${encodeURIComponent(tag.name)}`;
          return (
            <Link key={tag.name} to={to} className='pb-tag pb-tag--primary'>
              {tag.name} <span style={{ color: 'var(--text-4)' }}>{tag.count}</span>
            </Link>
          );
        })}
      </div>
    </Widget>
  );
}
