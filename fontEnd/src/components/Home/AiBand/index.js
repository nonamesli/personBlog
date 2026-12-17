import React from 'react';
import { Link } from 'react-router-dom';
import { RobotOutlined, MessageOutlined } from '@ant-design/icons';
import { useAiAssistant } from 'context/AiAssistantContext';

const QUESTIONS = [
  '这个博客主要写什么？',
  '帮我总结一下最近的文章'
];

export default function AiBand () {
  const { open } = useAiAssistant();

  return (
    <section className='pb-section pb-section--tight'>
      <div className='pb-ai-band'>
        <div>
          <h2>有具体问题？先问问博客 AI</h2>
          <p>
            它读过这里的文章，可以帮你找内容、做总结，也能回答前端开发中的常见问题。
            如果它答不上来，去留言板告诉我。
          </p>
          <div className='pb-ai-band__questions'>
            <button type='button' className='pb-btn pb-btn--primary' onClick={() => open()}>
              <RobotOutlined /> 打开 AI 助手
            </button>
            <Link to='/guestbook' className='pb-btn'><MessageOutlined /> 去留言板</Link>
          </div>
        </div>
        <div style={{ display: 'grid', gap: 10 }}>
          {QUESTIONS.map(q => (
            <button
              key={q}
              type='button'
              className='pb-card'
              style={{ padding: '14px 16px', textAlign: 'left', cursor: 'pointer', color: 'var(--text-2)' }}
              onClick={() => open(q)}
            >
              “{q}”
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
