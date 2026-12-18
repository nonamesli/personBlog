import React from 'react';
import { Layout } from 'antd';
import AppHeader from './Header';
import AppFooter from './Footer';

const { Content } = Layout;

export default function AppLayout ({ children }) {
  return (
    <Layout className='pb-app'>
      <AppHeader />
      <Content className='pb-main'>
        {children}
      </Content>
      <AppFooter />
    </Layout>
  );
}
