import React from 'react';
import { Empty } from 'antd';

export default function EmptyState ({ icon, title = '暂时还没有内容', desc, action }) {
  return (
    <div className='pb-empty'>
      <Empty
        image={icon || Empty.PRESENTED_IMAGE_SIMPLE}
        description={
          <div>
            <div className='pb-empty__title'>{title}</div>
            {desc && <div className='pb-empty__desc'>{desc}</div>}
          </div>
        }
      >
        {action}
      </Empty>
    </div>
  );
}
