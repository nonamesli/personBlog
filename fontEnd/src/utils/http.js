import axios from 'axios';
import { clearAuth, getToken } from 'utils/auth';

export class ApiError extends Error {
  constructor (message, { code, status, url, field } = {}) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.url = url;
    this.field = field;
  }

  get isForbidden () { return this.status === 403 || this.code === 403; }

  get isNotFound () { return this.status === 404 || this.code === 404; }

  get isAuthError () { return this.status === 401 || this.code === 401; }

  get isRateLimited () { return this.status === 429 || this.code === 429; }
}

const http = axios.create({
  baseURL: '/',
  timeout: 15000,
  withCredentials: true
});

http.interceptors.request.use(function (config) {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, function (error) {
  return Promise.reject(new ApiError('请求发送失败', { code: 'UNKNOWN' }));
});

function redirectToLogin () {
  if (typeof window === 'undefined') return;
  if (window.location.pathname === '/login') return;
  const redirect = encodeURIComponent(window.location.pathname + window.location.search);
  window.location.href = `/login?redirect=${redirect}`;
}

function handleUnauthorized (config) {
  clearAuth();
  if (config && config.skipAuthRedirect) return;
  redirectToLogin();
}

http.interceptors.response.use(function (response) {
  const data = response?.data;
  const meta = data?.meta;

  if (!meta) return data;

  if (meta.code === 0) return data;

  if (meta.code === 401) {
    handleUnauthorized(response.config);
  }

  return Promise.reject(new ApiError(meta.msg || '请求失败', {
    code: meta.code,
    status: response.status,
    url: response.config?.url,
    field: data?.data?.field
  }));
}, function (error) {
  const response = error.response;
  const url = error.config?.url;

  if (!response) {
    const isTimeout = error.code === 'ECONNABORTED' || /timeout/i.test(error.message || '');
    return Promise.reject(new ApiError(
      isTimeout ? '请求超时，请稍后重试' : '网络连接失败，请检查网络后重试',
      { code: isTimeout ? 'TIMEOUT' : 'NETWORK', status: 0, url }
    ));
  }

  const meta = response.data?.meta;
  const status = response.status;

  if (status === 401) {
    handleUnauthorized(error.config);
  }

  let message = meta?.msg;
  if (!message) {
    if (status === 403) message = '没有权限访问该内容';
    else if (status === 404) message = '内容不存在或已删除';
    else if (status === 429) message = '操作过于频繁，请稍后再试';
    else if (status >= 500) message = '服务暂时不可用，请稍后重试';
    else message = '请求失败，请稍后重试';
  }

  return Promise.reject(new ApiError(message, {
    code: meta?.code || status,
    status,
    url,
    field: response.data?.data?.field
  }));
});

export default http;
