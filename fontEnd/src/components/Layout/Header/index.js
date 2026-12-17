import React, { useState } from 'react';
import { Layout, Button, Avatar, Dropdown, Menu, Drawer, Tag, Input, message } from 'antd';
import {
  PlusOutlined,
  UserOutlined,
  MenuOutlined,
  SearchOutlined,
  LogoutOutlined,
  LockOutlined,
  IdcardOutlined
} from '@ant-design/icons';
import { Link, useHistory, useLocation } from 'react-router-dom';
import { useAuth } from 'context/AuthContext';
import { NAV_ITEMS, SITE } from 'constants/site';
import useMediaQuery from 'hooks/useMediaQuery';
import ChangePasswordModal from 'components/ChangePassword';
import './index.scss';

const { Header } = Layout;

export default function AppHeader () {
  const { user, isLogin, isAdmin, logout } = useAuth();
  const history = useHistory();
  const location = useLocation();
  const isNarrow = useMediaQuery('(max-width: 960px)');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [changePasswordVisible, setChangePasswordVisible] = useState(false);
  const [keyword, setKeyword] = useState('');

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/article`);
  };

  const handleSearch = () => {
    const value = keyword.trim();
    history.push(`/tech?cat=all${value ? `&keyword=${encodeURIComponent(value)}` : ''}`);
    setDrawerOpen(false);
  };

  const handleLogout = () => {
    logout();
    message.success('已退出登录');
    history.push('/');
  };

  const userMenu = (
    <Menu>
      <Menu.Item key='changePassword' icon={<LockOutlined />} onClick={() => setChangePasswordVisible(true)}>
        修改密码
      </Menu.Item>
      {isAdmin && (
        <Menu.Item key='resumeEdit' icon={<IdcardOutlined />} onClick={() => history.push('/resume/edit')}>
          编辑简历
        </Menu.Item>
      )}
      <Menu.Divider />
      <Menu.Item key='logout' icon={<LogoutOutlined />} onClick={handleLogout}>退出登录</Menu.Item>
    </Menu>
  );

  const actions = (
    <div className='pb-header__actions'>
      <div className='pb-header__search'>
        <Input
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          onPressEnter={handleSearch}
          allowClear
          placeholder='搜索文章'
          prefix={<SearchOutlined aria-hidden='true' />}
          aria-label='搜索文章'
        />
      </div>
      <Link to='/write' className='pb-header__write'>
        <PlusOutlined aria-hidden='true' />
        <span>写文章</span>
      </Link>
      {isLogin ? (
        <Dropdown overlay={userMenu} placement='bottomRight' trigger={['click']}>
          <button type='button' className='pb-header__user' aria-label='用户菜单'>
            <Avatar size='small' icon={<UserOutlined />} />
            <span className='pb-header__username'>{user?.nickname || user?.username || '用户'}</span>
            {isAdmin && <Tag color='gold' className='pb-header__admin'>管理员</Tag>}
          </button>
        </Dropdown>
      ) : (
        <Button type='primary' onClick={() => history.push('/login')}>登录 / 注册</Button>
      )}
    </div>
  );

  return (
    <Header className='pb-header'>
      <div className='pb-header__inner'>
        <Link to='/' className='pb-header__brand'>
          <span className='pb-header__logo' aria-hidden='true'>青</span>
          <span className='pb-header__brand-text'>
            <strong>{SITE.name}</strong>
            <small>前端工程师 · 技术札记</small>
          </span>
        </Link>

        {!isNarrow && (
          <nav className='pb-header__nav' aria-label='主导航'>
            {NAV_ITEMS.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`pb-header__link ${isActive(item.path) ? 'is-active' : ''}`}
                aria-current={isActive(item.path) ? 'page' : undefined}
              >
                {item.title}
              </Link>
            ))}
          </nav>
        )}

        {!isNarrow ? actions : (
          <div className='pb-header__actions pb-header__actions--compact'>
            <button
              type='button'
              className='pb-header__icon-btn'
              aria-label='搜索文章'
              onClick={() => history.push('/tech?cat=all')}
            >
              <SearchOutlined />
            </button>
            <button
              type='button'
              className='pb-header__icon-btn'
              aria-label='打开菜单'
              onClick={() => setDrawerOpen(true)}
            >
              <MenuOutlined />
            </button>
          </div>
        )}
      </div>

      <Drawer
        title='菜单'
        placement='right'
        width={280}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        className='pb-header__drawer'
      >
        <nav className='pb-header__drawer-nav' aria-label='移动端导航'>
          {NAV_ITEMS.map(item => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setDrawerOpen(false)}
              className={isActive(item.path) ? 'is-active' : ''}
              aria-current={isActive(item.path) ? 'page' : undefined}
            >
              {item.title}
            </Link>
          ))}
        </nav>
        <div className='pb-header__drawer-search'>
          <Input
            value={keyword}
            onChange={e => setKeyword(e.target.value)}
            onPressEnter={handleSearch}
            placeholder='搜索文章'
            aria-label='搜索文章'
            prefix={<SearchOutlined />}
          />
          <Button type='primary' block onClick={handleSearch}>搜索</Button>
        </div>
        <div className='pb-header__drawer-actions'>
          <Link to='/write' className='pb-btn pb-btn--primary' onClick={() => setDrawerOpen(false)}>
            <PlusOutlined /> 写文章
          </Link>
          {isLogin ? (
            <>
              <div className='pb-header__drawer-user'>
                <Avatar size='small' icon={<UserOutlined />} />
                <span>{user?.nickname || user?.username || '用户'}</span>
                {isAdmin && <Tag color='gold'>管理员</Tag>}
              </div>
              <Button block onClick={() => { setDrawerOpen(false); setChangePasswordVisible(true); }}>修改密码</Button>
              {isAdmin && <Button block onClick={() => { setDrawerOpen(false); history.push('/resume/edit'); }}>编辑简历</Button>}
              <Button block danger onClick={() => { setDrawerOpen(false); handleLogout(); }}>退出登录</Button>
            </>
          ) : (
            <Link to='/login' className='pb-btn' onClick={() => setDrawerOpen(false)}>登录 / 注册</Link>
          )}
        </div>
      </Drawer>

      <ChangePasswordModal visible={changePasswordVisible} onCancel={() => setChangePasswordVisible(false)} />
    </Header>
  );
}
