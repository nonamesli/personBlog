import http from 'utils/http';

export const aiChat = (data) => http({
  url: '/api/ai/chat',
  method: 'post',
  data,
  skipAuthRedirect: true
});

export const getAiConfig = () => http({
  url: '/api/admin/aiConfig',
  method: 'get'
});

export const updateAiConfig = (data) => http({
  url: '/api/admin/aiConfig',
  method: 'post',
  data
});
