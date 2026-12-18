import React from 'react';
import { Pagination } from 'antd';

export default function ArticlePagination ({ page, total, pageSize, onChange }) {
  if (total <= pageSize) return null;
  return (
    <div className='pb-pagination'>
      <Pagination
        current={page}
        total={total}
        pageSize={pageSize}
        onChange={onChange}
        showSizeChanger={false}
        showQuickJumper
        showTotal={(count, range) => `第 ${range[0]}-${range[1]} 篇 / 共 ${count} 篇`}
        aria-label='文章分页'
      />
    </div>
  );
}
