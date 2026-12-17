import React from 'react';
import { getArticleStats, getArticleList, getLatestArticles } from 'api/article';
import { getMessages } from 'api/message';
import { getResume } from 'api/resume';
import useRequest from 'hooks/useRequest';
import { useAuth } from 'context/AuthContext';
import PageContainer from 'components/Common/PageContainer';
import HeroSection from 'components/Home/HeroSection';
import ProfileCard from 'components/Home/ProfileCard';
import FeaturedSection from 'components/Home/FeaturedSection';
import CategoryGrid from 'components/Home/CategoryGrid';
import LatestList from 'components/Home/LatestList';
import AiBand from 'components/Home/AiBand';
import WidgetProfile from 'components/Sidebar/WidgetProfile';
import WidgetRank from 'components/Sidebar/WidgetRank';
import WidgetTags from 'components/Sidebar/WidgetTags';

export default function Index () {
  const { isAdmin } = useAuth();

  const statsReq = useRequest(() => getArticleStats(), { emptyWhen: () => false });
  const latestReq = useRequest(() => getLatestArticles({ limit: 5, type: 'all' }));
  const rankReq = useRequest(
    () => getArticleList({ type: 'all', pageNum: 1, pageSize: 5, sort: 'views' }),
    { emptyWhen: () => false }
  );
  const messagesReq = useRequest(() => getMessages({ pageNum: 1, pageSize: 1 }), { emptyWhen: () => false });
  const resumeReq = useRequest(() => getResume(), { emptyWhen: () => false });

  const stats = statsReq.data?.data;
  const messagesTotal = messagesReq.data?.data?.stats?.total;
  const profile = resumeReq.data?.data?.data?.profile || {};
  const tags = stats?.tags || [];
  const articles = latestReq.data?.data || [];

  return (
    <div>
      <HeroSection stats={stats} messagesTotal={messagesTotal} status={statsReq.status}>
        <ProfileCard profile={profile} stats={stats} messagesTotal={messagesTotal} />
      </HeroSection>

      <PageContainer>
        <FeaturedSection
          articles={articles}
          status={latestReq.status === 'loading' ? 'loading' : latestReq.status}
          error={latestReq.error}
          onRetry={latestReq.refresh}
          isAdmin={isAdmin}
        />

        <CategoryGrid stats={stats} messagesTotal={messagesTotal} />

        <div className='pb-layout-2col'>
          <LatestList
            articles={articles}
            status={latestReq.status}
            error={latestReq.error}
            onRetry={latestReq.refresh}
            isAdmin={isAdmin}
          />
          <aside className='pb-sidebar'>
            <WidgetProfile profile={profile} />
            <WidgetRank articles={rankReq.data?.data || []} moreTo='/tech?cat=all&sort=views' />
            <WidgetTags tags={tags} type='all' />
          </aside>
        </div>

        <AiBand />
      </PageContainer>
    </div>
  );
}
