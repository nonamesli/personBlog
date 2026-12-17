import React from 'react';
import { Redirect, useLocation } from 'react-router-dom';
import { useAuth } from 'context/AuthContext';

export default function RequireAuth ({ children }) {
  const { isLogin } = useAuth();
  const location = useLocation();

  if (!isLogin) {
    const redirect = encodeURIComponent(location.pathname + location.search);
    return <Redirect to={`/login?redirect=${redirect}`} />;
  }
  return children;
}
