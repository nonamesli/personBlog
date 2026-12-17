import React from 'react';
import { CheckOutlined } from '@ant-design/icons';

export default function Evaluation ({ items = [] }) {
  return (
    <div className='pb-evaluation'>
      {items.map((item, index) => (
        <div key={index} className='pb-evaluation__item'>
          <span className='pb-evaluation__check'><CheckOutlined /></span>
          <span>{item}</span>
        </div>
      ))}
      <div className='pb-evaluation__quote'>
        希望找到一家重视工程质量与长期价值的团队，把复杂问题拆解成可交付的方案。
      </div>
    </div>
  );
}
