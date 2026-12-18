import React from 'react';

function valueOrEmpty (value) {
  return value === undefined || value === null || value === '' ? '未填写' : value;
}

export default function IntentGrid ({ profile = {} }) {
  const items = [
    { label: '工作性质', value: profile.jobType },
    { label: '期望职位', value: profile.title },
    { label: '期望城市', value: profile.expectCity },
    { label: '期望月薪', value: profile.salary },
    { label: '工作经验', value: profile.experience },
    { label: '到岗时间', value: profile.expectTime }
  ];

  return (
    <div className='pb-intent-grid'>
      {items.map(item => {
        const empty = valueOrEmpty(item.value) === '未填写';
        return (
          <div key={item.label} className='pb-intent-grid__item'>
            <span>{item.label}</span>
            <b className={empty ? 'is-empty' : ''}>{valueOrEmpty(item.value)}</b>
          </div>
        );
      })}
    </div>
  );
}
