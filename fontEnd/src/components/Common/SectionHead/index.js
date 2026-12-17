import React from 'react';

export default function SectionHead ({ kicker, title, desc, extra, id }) {
  return (
    <div className='pb-section-head' id={id}>
      <div>
        {kicker && <span className='pb-kicker'>{kicker}</span>}
        {title && <h2 className='pb-section-title'>{title}</h2>}
        {desc && <p className='pb-section-desc'>{desc}</p>}
      </div>
      {extra && <div>{extra}</div>}
    </div>
  );
}
