import http from 'utils/http';

export const getResume = () => http({
  url: '/api/getResume',
  method: 'get',
  skipAuthRedirect: true
});

export const updateResume = (data) => http({
  url: '/api/updateResume',
  method: 'post',
  data: { data }
});

export const updateResumeSchema = (schema) => http({
  url: '/api/updateResumeSchema',
  method: 'post',
  data: { schema }
});
