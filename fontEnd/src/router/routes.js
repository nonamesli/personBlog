import React from 'react';
import { Redirect } from 'react-router-dom';

const LazyIndex = React.lazy(() => import('pages/Index'));
const LazyTech = React.lazy(() => import('pages/Tech'));
const LazyLive = React.lazy(() => import('pages/Live'));
const LazyGuestBook = React.lazy(() => import('pages/GuestBook'));
const LazyConcat = React.lazy(() => import('pages/Concat'));
const LazyResumeEdit = React.lazy(() => import('pages/ResumeEdit'));
const LazyArticleAdd = React.lazy(() => import('pages/Article/Add'));
const LazyArticleEdit = React.lazy(() => import('pages/Article/Edit'));
const LazyArticleDetail = React.lazy(() => import('components/Article/Detail'));
const LazyLogin = React.lazy(() => import('pages/Login'));
const LazyNotFound = React.lazy(() => import('pages/NotFound'));

const routes = [
  { path: '/', exact: true, component: LazyIndex },
  { path: '/tech', exact: true, component: LazyTech },
  { path: '/live', exact: true, component: LazyLive },
  { path: '/guestbook', exact: true, component: LazyGuestBook },
  { path: '/concat', exact: true, component: LazyConcat },
  { path: '/resume', exact: true, render: () => <Redirect to='/concat' /> },
  { path: '/write', exact: true, component: LazyArticleAdd, auth: true },
  { path: '/article/edit/:id', exact: true, component: LazyArticleEdit, auth: true },
  { path: '/resume/edit', exact: true, component: LazyResumeEdit, admin: true },
  { path: '/login', exact: true, component: LazyLogin },
  { path: '/:pageType/article/:id', exact: true, component: LazyArticleDetail },
  { component: LazyNotFound }
];

export default routes;
