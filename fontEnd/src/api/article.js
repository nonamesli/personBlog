import http from 'utils/http';

export const getArticleList = (params) => http({
  url: '/api/getArticleList',
  method: 'get',
  params
});

export const getLatestArticles = (params) => http({
  url: '/api/getLatestArticles',
  method: 'get',
  params
});

export const getArticleDetail = (id) => http({
  url: '/api/getArticleDetailById',
  method: 'get',
  params: { id }
});

export const getArticleStats = (params = {}) => http({
  url: '/api/getArticleStats',
  method: 'get',
  params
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
