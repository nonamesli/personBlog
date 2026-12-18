import React from 'react';
import { Alert } from 'antd';
import { getResume } from 'api/resume';
import { defaultResumeData } from 'utils/resumeSchema';
import useRequest from 'hooks/useRequest';
import useScrollSpy from 'hooks/useScrollSpy';
import { useAuth } from 'context/AuthContext';
import { formatDateTime } from 'utils/format';
import PageContainer from 'components/Common/PageContainer';
import BreadCrumb from 'components/BreadCrumb';
import { ResumeSkeleton } from 'components/Common/Skeletons';
import BackTop from 'components/Common/BackTop';
import ResumeHeader from 'components/Resume/Header';
import Section from 'components/Resume/Section';
import IntentGrid from 'components/Resume/IntentGrid';
import TimelineItem from 'components/Resume/TimelineItem';
import Contributions from 'components/Resume/Contributions';
import SkillGroups from 'components/Resume/SkillGroups';
import Evaluation from 'components/Resume/Evaluation';
import SideNav, { ITEMS } from 'components/Resume/SideNav';
import StatusCard from 'components/Resume/StatusCard';
import { CORE_CAPABILITIES } from './highlights';

function mergeResume (remote = {}) {
  const base = JSON.parse(JSON.stringify(defaultResumeData));
  if (remote.profile) base.profile = { ...base.profile, ...remote.profile };
  if (Array.isArray(remote.workExperience)) base.workExperience = remote.workExperience;
  if (Array.isArray(remote.contributions)) base.contributions = remote.contributions;
  if (remote.skills && typeof remote.skills === 'object') base.skills = remote.skills;
  if (Array.isArray(remote.selfEvaluation)) base.selfEvaluation = remote.selfEvaluation;
  return base;
}

const pathList = [
  { name: '首页', path: '/' },
  { name: '个人简历', path: '/concat' }
];

export default function Concat () {
  const { isAdmin } = useAuth();
  const resumeReq = useRequest(() => getResume(), { emptyWhen: () => false });
  const activeId = useScrollSpy(ITEMS.map(item => item.id), { enabled: resumeReq.status !== 'loading' });

  const payload = resumeReq.data?.data;
  const resume = mergeResume(payload?.data || {});
  const updatedAt = formatDateTime(payload?.updatedAt);
  const failed = resumeReq.status === 'error';

  return (
    <div className='pb-page'>
      <PageContainer>
        <BreadCrumb pathList={pathList} />

        {failed && (
          <Alert
            className='pb-resume-alert'
            type='warning'
            showIcon
            message='当前展示的是默认简历内容'
            description={`接口暂时不可用：${resumeReq.error?.message || '请稍后刷新重试'}。接口恢复后点击刷新即可加载最新内容。`}
            action={<button type='button' className='pb-btn pb-btn--sm' onClick={resumeReq.refresh}>刷新</button>}
          />
        )}

        {resumeReq.status === 'loading' ? (
          <ResumeSkeleton />
        ) : (
          <div className='pb-resume'>
            <main className='pb-resume__main'>
              <ResumeHeader
                profile={resume.profile}
                isAdmin={isAdmin}
                numbers={{
                  companies: resume.workExperience.length,
                  contributions: resume.contributions.length
                }}
              />

              <Section id='resume-intent' index='01' title='求职意向' desc='希望的方向与节奏'>
                <IntentGrid profile={resume.profile} />
              </Section>

              <Section id='resume-capability' index='02' title='核心能力' desc='由过往经历归纳'>
                <div className='pb-capability-grid'>
                  {CORE_CAPABILITIES.map(item => (
                    <div key={item.title} className='pb-capability-grid__card'>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </Section>

              <Section id='resume-work' index='03' title='工作经历' desc='公司 / 职位 / 产品与技术栈'>
                <div className='pb-timeline'>
                  {resume.workExperience.map(item => (
                    <TimelineItem key={item.id || `${item.company}-${item.period}`} item={item} />
                  ))}
                  {resume.workExperience.length === 0 && (
                    <p className='pb-muted' style={{ fontSize: 13 }}>暂无工作经历。</p>
                  )}
                </div>
              </Section>

              <Section id='resume-contributions' index='04' title='项目贡献' desc='做过的事与带来的变化'>
                <Contributions items={resume.contributions} />
              </Section>

              <Section id='resume-skills' index='05' title='专业技能' desc='按分组整理，主色为核心技能'>
                <SkillGroups skills={resume.skills} />
              </Section>

              <Section id='resume-evaluation' index='06' title='自我评价' desc='工作方式与性格'>
                <Evaluation items={resume.selfEvaluation} />
              </Section>
            </main>

            <aside className='pb-resume-aside'>
              <SideNav activeId={activeId} />
              <StatusCard profile={resume.profile} updatedAt={updatedAt} />
            </aside>
          </div>
        )}
      </PageContainer>
      <BackTop />
    </div>
  );
}
