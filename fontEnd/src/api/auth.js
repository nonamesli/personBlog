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

export const getUserInfo = () => http({
  url: '/api/getUserInfo',
  method: 'get'
});

export const changePassword = (data) => http({
  url: '/api/changePassword',
  method: 'post',
  data
});
