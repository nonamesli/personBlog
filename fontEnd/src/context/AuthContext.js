import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getUserInfo, setToken, setUserInfo, clearAuth, isLogin } from 'utils/auth';
import { getUserInfo as fetchUserInfo } from 'api/auth';

const AuthContext = createContext(null);

export function AuthProvider ({ children }) {
  const [user, setUser] = useState(getUserInfo());
  const [loginState, setLoginState] = useState(isLogin());

  const syncFromStorage = useCallback(() => {
    setUser(getUserInfo());
    setLoginState(isLogin());
  }, []);

  useEffect(() => {
    window.addEventListener('storage', syncFromStorage);
    return () => window.removeEventListener('storage', syncFromStorage);
  }, [syncFromStorage]);

  const refresh = useCallback(async () => {
    if (!isLogin()) {
      setUser(null);
      setLoginState(false);
      return null;
    }
    try {
      const res = await fetchUserInfo();
      const nextUser = { ...(getUserInfo() || {}), ...(res.data || {}) };
      setUserInfo(nextUser);
      setUser(nextUser);
      setLoginState(true);
      return nextUser;
    } catch (err) {
      // getUserInfo 使用 skipAuthRedirect：token 失效只清理本地状态，不打断公开页浏览；其余错误保留本地缓存
      if (err?.isAuthError) {
        setUser(null);
        setLoginState(false);
      }
      return null;
    }
  }, []);

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = useCallback((payload) => {
    setToken(payload.token);
    setUserInfo(payload);
    setUser(payload);
    setLoginState(true);
  }, []);

  const logout = useCallback(() => {
    clearAuth();
    setUser(null);
    setLoginState(false);
  }, []);

  const value = useMemo(() => ({
    user,
    isLogin: loginState,
    isAdmin: user?.role === 'admin',
    login,
    logout,
    refresh
  }), [user, loginState, login, logout, refresh]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth () {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth 必须在 AuthProvider 内使用');
  }
  return ctx;
}
