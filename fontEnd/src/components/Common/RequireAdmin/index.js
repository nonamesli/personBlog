import React from 'react';
import { Redirect, useLocation } from 'react-router-dom';
import { useAuth } from 'context/AuthContext';
import ForbiddenState from 'components/Common/ForbiddenState';

export default function RequireAdmin ({ children }) {
  const { isLogin, isAdmin } = useAuth();
  const location = useLocation();

  if (!isLogin) {
    const redirect = encodeURIComponent(location.pathname + location.search);
    return <Redirect to={`/login?redirect=${redirect}`} />;
  }
  if (!isAdmin) {
    return <ForbiddenState title='仅管理员可访问' desc='该页面需要管理员权限。' loginTo={false} backTo='/' backText='回到首页' />;
  }
  return children;
}
