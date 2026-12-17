import React from 'react';
import { Link } from 'react-router-dom';
import { CodeOutlined, HeartOutlined, MessageOutlined } from '@ant-design/icons';
import { formatNumber } from 'utils/format';

export default function CategoryGrid ({ stats, messagesTotal }) {
  const cards = [
    {
      key: 'tech',
      icon: <CodeOutlined />,
      kicker: 'TECH',
      title: '技术札记',
      desc: '前端开发、工具链、性能与工程化的真实实践。',
      total: stats?.types?.tech?.total,
      latest: stats?.types?.tech?.latestArticle?.title,
      href: '/tech'
    },
    {
      key: 'live',
      icon: <HeartOutlined />,
      kicker: 'LIFE',
      title: '生活随笔',
      desc: '读书、旅行与日常里，那些值得记下来的瞬间。',
      total: stats?.types?.live?.total,
      latest: stats?.types?.live?.latestArticle?.title,
      href: '/live'
    },
    {
      key: 'guestbook',
      icon: <MessageOutlined />,
      kicker: 'TALK',
      title: '留言板',
      desc: '有问题、有想法，或者只是路过，都欢迎留下足迹。',
      total: messagesTotal,
      latest: messagesTotal === 0 ? '还没有留言，来做第一个' : '去看看大家聊了什么',
      href: '/guestbook'
    }
  ];

  return (
    <section className='pb-section pb-section--tight'>
      <div className='pb-category-grid'>
        {cards.map(card => (
          <div key={card.key} className='pb-category-card'>
            <span className='pb-category-card__icon' aria-hidden='true'>{card.icon}</span>
            <span className='pb-category-card__kicker'>{card.kicker}</span>
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
            <div className='pb-category-card__foot'>
              <span>
                {card.total === undefined ? '— 篇' : `${formatNumber(card.total)} ${card.key === 'guestbook' ? '条' : '篇'}`}
                {card.latest ? ` · ${card.latest}` : ''}
              </span>
              <Link to={card.href}>进入 →</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
