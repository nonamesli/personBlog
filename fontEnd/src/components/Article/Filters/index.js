import React from 'react';
import { Select } from 'antd';
import { SORT_OPTIONS } from 'constants/article';

export default function Filters ({ tags = [], activeTag, sort, onTagChange, onSortChange }) {
  return (
    <div className='pb-filters'>
      <div className='pb-filters__chips' role='group' aria-label='标签筛选'>
        <button
          type='button'
          className={`pb-filters__chip ${!activeTag ? 'is-active' : ''}`}
          onClick={() => onTagChange('')}
        >
          全部
        </button>
        {tags.slice(0, 10).map(tag => (
          <button
            key={tag.name}
            type='button'
            className={`pb-filters__chip ${activeTag === tag.name ? 'is-active' : ''}`}
            onClick={() => onTagChange(tag.name)}
          >
            {tag.name}
          </button>
        ))}
      </div>
      <div className='pb-filters__right'>
        <span className='pb-muted' style={{ fontSize: 12.5 }}>排序</span>
        <Select
          value={sort}
          onChange={onSortChange}
          options={SORT_OPTIONS}
          style={{ width: 124 }}
          aria-label='排序方式'
        />
      </div>
    </div>
  );
}
