import React from 'react';
import { scrollToHeading } from 'utils/toc';

const ITEMS = [
  { id: 'resume-intent', index: '01', title: '求职意向' },
  { id: 'resume-capability', index: '02', title: '核心能力' },
  { id: 'resume-work', index: '03', title: '工作经历' },
  { id: 'resume-contributions', index: '04', title: '项目贡献' },
  { id: 'resume-skills', index: '05', title: '专业技能' },
  { id: 'resume-evaluation', index: '06', title: '自我评价' }
];

export default function SideNav ({ activeId }) {
  return (
    <nav className='pb-resume-nav' aria-label='简历锚点导航'>
      {ITEMS.map(item => (
        <button
          key={item.id}
          type='button'
          className={activeId === item.id ? 'is-active' : ''}
          onClick={() => scrollToHeading(item.id)}
          style={{ border: 0, background: 'transparent', width: '100%', textAlign: 'left', cursor: 'pointer' }}
        >
          <span>{item.index}</span>
          {item.title}
        </button>
      ))}
    </nav>
  );
}

export { ITEMS };
