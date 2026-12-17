import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightOutlined, RobotOutlined, FileTextOutlined } from '@ant-design/icons';
import { useAiAssistant } from 'context/AiAssistantContext';
import { formatDate, formatNumber } from 'utils/format';

export default function HeroSection ({ stats, messagesTotal, status, children }) {
  const { open } = useAiAssistant();
  const all = stats?.types?.all;
  const failed = status === 'error';

  return (
    <section className='pb-hero'>
      <div className='pb-container'>
        <div className='pb-hero__grid'>
          <div>
            <span className='pb-hero__eyebrow'>
              <span className='pb-hero__dot' aria-hidden='true' />
              WEEKLY UPDATED · 本周已更新 {all ? all.weekCount : '—'} 篇
            </span>
            <h1 className='pb-hero__title'>
              把踩过的坑，<br />写成<span className='grad'>看得懂的笔记</span>
            </h1>
            <p className='pb-hero__sub'>
              我是青春的脚步，一名前端工程师。这里记录技术实践、性能治理与工程化，也写生活里的细枝末节。
            </p>
            <div className='pb-hero__actions'>
              <Link to='/tech' className='pb-btn pb-btn--primary'>开始阅读 <ArrowRightOutlined /></Link>
              <Link to='/concat' className='pb-btn'>查看简历</Link>
              <button type='button' className='pb-btn pb-btn--ghost' onClick={() => open('这个博客主要写什么？')}>
                <RobotOutlined /> AI 助手
              </button>
            </div>
            {!failed && (
              <div className='pb-hero__meta'>
                <span><FileTextOutlined /> 最近更新 {formatDate(all?.latestTime) || '—'}</span>
                <span>{all ? formatNumber(all.total) : '—'} 篇文章</span>
                <span>{all ? formatNumber(all.wordCount) : '—'} 字</span>
                <span>{messagesTotal !== undefined ? formatNumber(messagesTotal) : '—'} 条留言</span>
              </div>
            )}
          </div>
          {children || <div className='pb-hero__profile-slot' data-slot='profile' />}
        </div>
      </div>
    </section>
  );
}
