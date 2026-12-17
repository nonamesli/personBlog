import http from 'utils/http';

export const getMessages = (params) => http({
  url: '/api/messages',
  method: 'get',
  params,
  skipAuthRedirect: true
});

export const postMessage = (data) => http({
  url: '/api/messages',
  method: 'post',
  data
});

export const likeMessage = (id) => http({
  url: `/api/messages/${id}/like`,
  method: 'post'
});

export const replyMessage = (id, content) => http({
  url: `/api/messages/${id}/reply`,
  method: 'post',
  data: { content }
});

export const updateMessageStatus = (id, data) => http({
  url: `/api/messages/${id}/status`,
  method: 'post',
  data
});

export const deleteMessage = (id) => http({
  url: `/api/messages/${id}`,
  method: 'delete'
});
