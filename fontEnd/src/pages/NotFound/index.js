import React from 'react';
import PageContainer from 'components/Common/PageContainer';
import NotFoundState from 'components/Common/NotFoundState';

export default function NotFound () {
  return (
    <div className='pb-page'>
      <PageContainer>
        <NotFoundState
          title='页面不存在'
          desc='你访问的地址可能已经失效，或者从未存在过。'
          backTo='/'
          backText='回到首页'
        />
      </PageContainer>
    </div>
  );
}
