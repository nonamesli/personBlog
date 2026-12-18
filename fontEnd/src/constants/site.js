export const SITE = {
  name: '青春的脚步',
  fullName: '青春的脚步的博客',
  description: '我的小小笔记，用来随笔记录点什么～',
  email: '18372620459@163.com',
  github: 'https://github.com/nonamesli',
  author: '青春的脚步',
  role: '前端工程师',
  city: '武汉'
};

export const NAV_ITEMS = [
  { title: '首页', path: '/' },
  { title: '技术札记', path: '/tech' },
  { title: '生活随笔', path: '/live' },
  { title: '留言板', path: '/guestbook' },
  { title: '个人简历', path: '/concat' }
];

// Giscus 配置：详情页评论区复用
export const GISCUS_CONFIG = {
  repo: 'nonamesli/personBlog',
  repoId: 'R_kgDOTWAL1A',
  category: 'Q&A',
  categoryId: 'DIC_kwDOTWAL1M4DBpDz',
  mapping: 'pathname',
  strict: '0',
  reactionsEnabled: '1',
  emitMetadata: '0',
  inputPosition: 'bottom',
  theme: 'preferred_color_scheme',
  lang: 'zh-CN'
};

export const GISCUS_DISCUSSION_URL = 'https://github.com/nonamesli/personBlog/discussions';
