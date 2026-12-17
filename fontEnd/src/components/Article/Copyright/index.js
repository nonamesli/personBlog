import React from 'react';

export default function Copyright ({ article }) {
  return (
    <div className='pb-copyright'>
      <div>本文作者：{article.submiter || '青春的脚步'}</div>
      <div>版权声明：本文采用 <a href='https://creativecommons.org/licenses/by-nc-sa/4.0/' target='_blank' rel='noreferrer'>CC BY-NC-SA 4.0</a> 许可协议，转载请注明作者与原文链接，禁止商用。</div>
      {article.updateTime && <div>最后更新：{article.updateTime}</div>}
    </div>
  );
}
