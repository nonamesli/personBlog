import React from 'react';
import EmptyState from 'components/Common/EmptyState';
import ErrorState from 'components/Common/ErrorState';
import ForbiddenState from 'components/Common/ForbiddenState';
import NotFoundState from 'components/Common/NotFoundState';

// 六态渲染器：loading / success / empty / error / forbidden / notFound
export default function AsyncBoundary ({
  status,
  error,
  onRetry,
  skeleton = null,
  empty = null,
  forbidden = null,
  notFound = null,
  children
}) {
  if (status === 'loading') {
    return <div aria-busy='true'>{skeleton}</div>;
  }
  if (status === 'forbidden') {
    return forbidden || <ForbiddenState />;
  }
  if (status === 'notFound') {
    return notFound || <NotFoundState />;
  }
  if (status === 'error') {
    return <ErrorState error={error} onRetry={onRetry} />;
  }
  if (status === 'empty') {
    return empty || <EmptyState title='暂时还没有内容' />;
  }
  return children;
}
