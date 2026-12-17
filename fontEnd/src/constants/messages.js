export const MESSAGE_MAX_CONTENT = 300;
export const MESSAGE_MAX_NICKNAME = 20;
export const MESSAGE_PAGE_SIZE = 10;

export const MESSAGE_RULES = [
  '技术问题请尽量描述清楚现象与复现步骤，我会给可执行的答案。',
  '合作、内推等正式沟通请直接发邮件，避免遗漏。',
  '拒绝广告、人身攻击与与主题无关的推广内容。',
  '同一 IP 每小时最多提交 5 条，请勿重复刷屏。'
];

export const MESSAGE_FAQ = [
  { q: '留言多久会回复？', a: '工作日一般 24 小时内回复，节假日可能延后。' },
  { q: '可以转载文章吗？', a: '默认采用 CC BY-NC-SA 4.0，转载请注明作者与原文链接，禁止商用。' },
  { q: '接受内推或合作吗？', a: '欢迎邮件沟通，请附上具体岗位或合作背景。' }
];

export const MESSAGE_SORT_OPTIONS = [
  { value: 'new', label: '最新' },
  { value: 'hot', label: '最热' }
];
