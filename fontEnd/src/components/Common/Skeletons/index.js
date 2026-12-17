import React from 'react';

const Line = ({ width = '100%', height = 14, radius = 6, style }) => (
  <div className='pb-skeleton' style={{ width, height, borderRadius: radius, ...style }} />
);

export function ArticleListSkeleton ({ rows = 3 }) {
  return (
    <div className='pb-skeleton-list'>
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className='pb-card pb-skeleton-card'>
          <Line width='32%' height={12} />
          <Line width='72%' height={22} style={{ marginTop: 14 }} />
          <Line width='100%' height={12} style={{ marginTop: 16 }} />
          <Line width='86%' height={12} style={{ marginTop: 8 }} />
          <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
            <Line width={70} height={12} />
            <Line width={90} height={12} />
            <Line width={60} height={12} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ArticleDetailSkeleton () {
  return (
    <div className='pb-skeleton-detail'>
      <Line width={140} height={12} />
      <Line width='82%' height={34} style={{ marginTop: 20 }} />
      <Line width='64%' height={34} style={{ marginTop: 10 }} />
      <Line width='100%' height={14} style={{ marginTop: 24 }} />
      <Line width='92%' height={14} style={{ marginTop: 10 }} />
      <div className='pb-card' style={{ padding: 24, marginTop: 28 }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <Line key={i} width={`${92 - i * 5}%`} height={14} style={{ marginBottom: 14 }} />
        ))}
      </div>
    </div>
  );
}

export function SidebarSkeleton ({ rows = 5 }) {
  return (
    <div className='pb-card' style={{ padding: 20 }}>
      <Line width='40%' height={14} />
      {Array.from({ length: rows }).map((_, i) => (
        <Line key={i} width={`${90 - i * 8}%`} height={12} style={{ marginTop: 14 }} />
      ))}
    </div>
  );
}

export function ResumeSkeleton () {
  return (
    <div className='pb-skeleton-resume'>
      <div className='pb-card' style={{ padding: 28, display: 'flex', gap: 24 }}>
        <div className='pb-skeleton' style={{ width: 104, height: 104, borderRadius: '50%' }} />
        <div style={{ flex: 1 }}>
          <Line width='36%' height={26} />
          <Line width='56%' height={14} style={{ marginTop: 14 }} />
          <Line width='80%' height={12} style={{ marginTop: 18 }} />
        </div>
      </div>
      {[0, 1].map(i => (
        <div key={i} className='pb-card' style={{ padding: 24, marginTop: 20 }}>
          <Line width='28%' height={18} />
          <Line width='100%' height={12} style={{ marginTop: 18 }} />
          <Line width='88%' height={12} style={{ marginTop: 10 }} />
          <Line width='72%' height={12} style={{ marginTop: 10 }} />
        </div>
      ))}
    </div>
  );
}

export function MessageSkeleton ({ rows = 3 }) {
  return (
    <div className='pb-skeleton-message'>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className='pb-card' style={{ padding: 20, marginBottom: 14 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div className='pb-skeleton' style={{ width: 38, height: 38, borderRadius: '50%' }} />
            <div style={{ flex: 1 }}>
              <Line width={120} height={13} />
              <Line width={90} height={10} style={{ marginTop: 8 }} />
            </div>
          </div>
          <Line width='100%' height={12} style={{ marginTop: 16 }} />
          <Line width='76%' height={12} style={{ marginTop: 8 }} />
        </div>
      ))}
    </div>
  );
}

export function PageSkeleton () {
  return (
    <div className='page-skeleton'>
      <div className='page-skeleton__inner'>
        <div className='pb-skeleton' style={{ height: 34, width: '40%' }} />
        <div className='pb-skeleton' style={{ height: 18, width: '70%' }} />
        <ArticleListSkeleton rows={2} />
      </div>
    </div>
  );
}

export default {
  ArticleListSkeleton,
  ArticleDetailSkeleton,
  SidebarSkeleton,
  ResumeSkeleton,
  MessageSkeleton,
  PageSkeleton
};
