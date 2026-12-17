import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from 'antd';
import { GithubOutlined, MailOutlined } from '@ant-design/icons';
import { SITE } from 'constants/site';
import './index.scss';

const { Footer } = Layout;

export default function AppFooter () {
  return (
    <Footer className='pb-footer'>
      <div className='pb-footer__inner'>
        <div className='pb-footer__col pb-footer__intro'>
          <div className='pb-footer__brand'>{SITE.fullName}</div>
          <p>{SITE.description}</p>
          <div className='pb-footer__social'>
            <a href={SITE.github} target='_blank' rel='noreferrer' aria-label='GitHub'>
              <GithubOutlined />
            </a>
            <a href={`mailto:${SITE.email}`} aria-label='发送邮件'>
              <MailOutlined />
            </a>
          </div>
        </div>

        <div className='pb-footer__col'>
          <h3>浏览</h3>
          <Link to='/'>首页</Link>
          <Link to='/tech'>技术札记</Link>
          <Link to='/live'>生活随笔</Link>
          <Link to='/guestbook'>留言板</Link>
        </div>

        <div className='pb-footer__col'>
          <h3>关于</h3>
          <Link to='/concat'>个人简历</Link>
          <a href={`mailto:${SITE.email}`}>联系我</a>
          <a href={SITE.github} target='_blank' rel='noreferrer'>GitHub</a>
        </div>

        <div className='pb-footer__col'>
          <h3>联系</h3>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <span>{SITE.city}</span>
          <span>工作日 24h 内回复</span>
        </div>
      </div>
      <div className='pb-footer__bottom'>
        <span>© {new Date().getFullYear()} {SITE.fullName}</span>
        <span>React 17 · Ant Design 4 · Express</span>
      </div>
    </Footer>
  );
}
