import React from 'react';
import { Button, Tag } from 'antd';
import { PrinterOutlined, EditOutlined, MailOutlined, GithubOutlined, PhoneOutlined, EnvironmentOutlined, CalendarOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { SITE } from 'constants/site';

function isEmpty (value) {
  return value === undefined || value === null || value === '';
}

export default function ResumeHeader ({ profile = {}, numbers, isAdmin }) {
  const name = profile.name || '未填写';
  const numberItems = [
    { value: profile.experience || '—', label: '工作经验' },
    { value: numbers.companies ?? '—', label: '家公司' },
    { value: numbers.contributions ?? '—', label: '项贡献' },
    { value: numbers.sections ?? 6, label: '个板块' }
  ];

  return (
    <header className='pb-resume-header'>
      <div className='pb-resume-header__top'>
        <div className='pb-resume-header__avatar'>
          {profile.avatarUrl ? <img src={profile.avatarUrl} alt={`${name} 的头像`} /> : name.slice(0, 1)}
        </div>
        <div style={{ minWidth: 0 }}>
          <div className='pb-resume-header__name'>
            {name}
            {profile.title && <span className='pb-resume-header__position'>{profile.title}</span>}
          </div>
          <div className='pb-resume-header__line'>
            {profile.experience || '—'}经验 · {profile.title || '前端工程师'} · 中后台 / 性能治理 / 工程化
          </div>
          {profile.status && <div className='pb-resume-header__status'>● {profile.status}</div>}

          <div className='pb-resume-header__chips'>
            {!isEmpty(profile.phone) && (
              <span className='pb-resume-header__chip'><PhoneOutlined /> {profile.phone}</span>
            )}
            {!isEmpty(profile.email) && (
              <span className='pb-resume-header__chip'>
                <MailOutlined /> <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </span>
            )}
            {!isEmpty(profile.location) && (
              <span className='pb-resume-header__chip'><EnvironmentOutlined /> {profile.location}</span>
            )}
            {!isEmpty(profile.birth) && (
              <span className='pb-resume-header__chip'><CalendarOutlined /> {profile.birth}</span>
            )}
            {!isEmpty(profile.github) && (
              <span className='pb-resume-header__chip'>
                <GithubOutlined /> <a href={profile.github} target='_blank' rel='noreferrer'>GitHub</a>
              </span>
            )}
            {!isEmpty(profile.website) && (
              <span className='pb-resume-header__chip'>
                <a href={profile.website} target='_blank' rel='noreferrer'>个人网站</a>
              </span>
            )}
          </div>
        </div>
      </div>

      <div className='pb-resume-header__numbers'>
        {numberItems.map(item => (
          <div key={item.label}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      <div className='pb-resume-header__actions'>
        <Button type='primary' icon={<PrinterOutlined />} onClick={() => window.print()}>打印 / 保存 PDF</Button>
        <Link className='pb-btn' to='/guestbook'>去留言</Link>
        <a className='pb-btn' href={`mailto:${profile.email || SITE.email}`}><MailOutlined /> 发邮件</a>
        {isAdmin && (
          <Link className='pb-btn' to='/resume/edit'><EditOutlined /> 编辑简历</Link>
        )}
        {profile.status && <Tag color='green' style={{ marginInlineStart: 'auto' }}>{profile.status}</Tag>}
      </div>
    </header>
  );
}
