import React from 'react';
import { Link } from 'react-router-dom';
import { GithubOutlined, MailOutlined, FileTextOutlined, MessageOutlined } from '@ant-design/icons';
import { SITE } from 'constants/site';
import { formatNumber } from 'utils/format';

export default function ProfileCard ({ profile = {}, stats, messagesTotal }) {
  const name = profile.name || SITE.author;
  const all = stats?.types?.all;
  const tags = (profile.skillTags || ['React', 'TypeScript', 'Webpack', 'Ant Design', 'Node.js']).slice(0, 5);

  return (
    <aside className='pb-profile-card' aria-label='作者名片'>
      <div className='pb-profile-card__head'>
        <div className='pb-profile-card__avatar'>
          {profile.avatarUrl
            ? <img src={profile.avatarUrl} alt={`${name} 的头像`} />
            : name.slice(0, 1)}
        </div>
        <div>
          <div className='pb-profile-card__name'>
            {name}
            {profile.status && <span className='pb-tag pb-tag--success'>{profile.status}</span>}
          </div>
          <div className='pb-profile-card__role'>
            {profile.title || SITE.role} · {profile.experience || '9 年'}经验
          </div>
          <div className='pb-profile-card__status'>● 当前在职，开放交流</div>
        </div>
      </div>

      <div className='pb-profile-card__stats'>
        <div>
          <b>{profile.experience || '9 年'}</b>
          <small>工作经验</small>
        </div>
        <div>
          <b>{all ? formatNumber(all.total) : '—'}</b>
          <small>公开文章</small>
        </div>
        <div>
          <b>{messagesTotal !== undefined ? formatNumber(messagesTotal) : '—'}</b>
          <small>条留言</small>
        </div>
      </div>

      <div className='pb-profile-card__tags'>
        {tags.map(tag => <span key={tag} className='pb-tag'>{tag}</span>)}
      </div>

      <div className='pb-profile-card__foot'>
        <div className='pb-profile-card__social'>
          <a href={profile.github || SITE.github} target='_blank' rel='noreferrer' aria-label='GitHub'>
            <GithubOutlined />
          </a>
          <a href={`mailto:${profile.email || SITE.email}`} aria-label='发送邮件'>
            <MailOutlined />
          </a>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link className='pb-btn pb-btn--sm' to='/concat'><FileTextOutlined /> 简历</Link>
          <Link className='pb-btn pb-btn--sm' to='/guestbook'><MessageOutlined /> 留言</Link>
        </div>
      </div>
    </aside>
  );
}
