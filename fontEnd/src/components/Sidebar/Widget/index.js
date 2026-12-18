import React from 'react';

export default function Widget ({ title, extra, children }) {
  return (
    <section className='pb-widget'>
      <div className='pb-widget__head'>
        <h3>{title}</h3>
        {extra}
      </div>
      <div className='pb-widget__body'>{children}</div>
    </section>
  );
}
