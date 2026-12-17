import React from 'react';

export default function TimelineItem ({ item }) {
  return (
    <div className='pb-timeline__item'>
      <div className='pb-timeline__head'>
        <h3>{item.company || '未填写公司'}</h3>
        <span>{item.period || '—'}</span>
      </div>
      <div className='pb-timeline__position'>{item.position || '未填写职位'}</div>

      {Array.isArray(item.products) && item.products.length > 0 && (
        <div className='pb-timeline__row'>
          <b>产品 / 项目</b>
          <div style={{ color: 'var(--text-2)', fontSize: 13 }}>{item.products.join('、')}</div>
        </div>
      )}

      {Array.isArray(item.tech) && item.tech.length > 0 && (
        <div className='pb-timeline__tags'>
          {item.tech.map(tag => <span key={tag} className='pb-tag'>{tag}</span>)}
        </div>
      )}

      {Array.isArray(item.duties) && item.duties.length > 0 && (
        <div className='pb-timeline__row'>
          <b>工作描述</b>
          <ul>{item.duties.map((duty, index) => <li key={index}>{duty}</li>)}</ul>
        </div>
      )}

      {Array.isArray(item.projectDesc) && item.projectDesc.length > 0 && (
        <div className='pb-timeline__row'>
          <b>项目描述</b>
          <ul>{item.projectDesc.map((desc, index) => <li key={index}>{desc}</li>)}</ul>
        </div>
      )}
    </div>
  );
}
