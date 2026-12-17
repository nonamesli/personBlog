import http from 'utils/http';

export const login = (data) => http({
  url: '/api/login',
  method: 'post',
  data
});

export const register = (data) => http({
  url: '/api/register',
  method: 'post',
  data
});

// 用于恢复登录态：token 过期时只清理本地状态，不打断访客浏览公开页
export const getUserInfo = () => http({
  url: '/api/getUserInfo',
  method: 'get',
  skipAuthRedirect: true
});

export const changePassword = (data) => http({
  url: '/api/changePassword',
  method: 'post',
  data
});
