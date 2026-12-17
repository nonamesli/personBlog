import React from 'react';
import { Link } from 'react-router-dom';
import { SITE } from 'constants/site';

export default function AuthorCard () {
  return (
    <div className='pb-author-card'>
      <div className='pb-author-card__avatar' aria-hidden='true'>青</div>
      <div>
        <h3>{SITE.author}</h3>
        <p>{SITE.role}，关注中后台、性能治理与工程化。这里记录踩坑后的沉淀，也写生活里的片段。</p>
        <div className='pb-author-card__actions'>
          <Link className='pb-btn pb-btn--sm' to='/concat'>看简历</Link>
          <Link className='pb-btn pb-btn--sm' to='/guestbook'>去留言</Link>
          <a className='pb-btn pb-btn--sm' href={`mailto:${SITE.email}`}>发邮件</a>
        </div>
      </div>
    </div>
  );
}
