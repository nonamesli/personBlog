import React from 'react';
import { Link } from 'react-router-dom';
import Widget from 'components/Sidebar/Widget';

export default function WidgetProfile ({ profile = {} }) {
  const name = profile.name || '青春的脚步';
  return (
    <Widget title='关于我' extra={<Link to='/concat'>简历</Link>}>
      <div className='pb-profile-mini'>
        <div className='pb-profile-mini__avatar' aria-hidden='true'>
          {name.slice(0, 1)}
        </div>
        <div>
          <div className='pb-profile-mini__name'>{name}</div>
          <div className='pb-profile-mini__role'>{profile.title || '前端工程师'} · {profile.city || profile.location || '武汉'}</div>
        </div>
      </div>
      <p className='pb-profile-mini__desc'>
        {(profile.experience || '9 年')}前端经验，关注中后台、性能治理与工程化。这里记录踩坑后的沉淀与生活片段。
      </p>
      <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
        <Link className='pb-btn pb-btn--sm' to='/concat'>查看简历</Link>
        <Link className='pb-btn pb-btn--sm' to='/guestbook'>去留言</Link>
      </div>
    </Widget>
  );
}
