import React from 'react';
import { SITE } from 'constants/site';

export default function StatusCard ({ profile = {}, updatedAt }) {
  return (
    <div className='pb-resume-status'>
      <h3>求职状态</h3>
      <dl>
        <div>
          <dt>期望城市</dt>
          <dd>{profile.expectCity || '未填写'}</dd>
        </div>
        <div>
          <dt>到岗时间</dt>
          <dd>{profile.expectTime || '未填写'}</dd>
        </div>
        <div>
          <dt>最近更新</dt>
          <dd>{updatedAt || '—'}</dd>
        </div>
        <div>
          <dt>联系</dt>
          <dd><a href={`mailto:${profile.email || SITE.email}`} style={{ color: 'var(--primary-600)' }}>发邮件</a></dd>
        </div>
      </dl>
    </div>
  );
}
