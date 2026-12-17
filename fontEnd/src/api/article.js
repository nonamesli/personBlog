import http from 'utils/http';

// 公开接口：token 过期时清理登录态即可，不强制把访客跳去登录页
const PUBLIC = { skipAuthRedirect: true };

export const getArticleList = (params) => http({
  url: '/api/getArticleList',
  method: 'get',
  params,
  ...PUBLIC
});

export const getLatestArticles = (params) => http({
  url: '/api/getLatestArticles',
  method: 'get',
  params,
  ...PUBLIC
});

export const getArticleDetail = (id) => http({
  url: '/api/getArticleDetailById',
  method: 'get',
  params: { id },
  ...PUBLIC
});

export const getArticleStats = (params = {}) => http({
  url: '/api/getArticleStats',
  method: 'get',
  params,
  ...PUBLIC
});

export const addArticle = (data) => http({
  url: '/api/addArticle',
  method: 'post',
  data
});

export const updateArticle = (data) => http({
  url: '/api/updateArticle',
  method: 'post',
  data
});

export const deleteArticle = (id) => http({
  url: '/api/deleteArticle',
  method: 'post',
  data: { id }
});
