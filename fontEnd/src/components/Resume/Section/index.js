import React from 'react';

export default function Section ({ id, index, title, desc, children }) {
  return (
    <section className='pb-resume-section' id={id}>
      <div className='pb-resume-section__head'>
        <span>{index}</span>
        <h2>{title}</h2>
        {desc && <small>{desc}</small>}
      </div>
      {children}
    </section>
  );
}
