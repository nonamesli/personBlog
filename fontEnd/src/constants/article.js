// 文章类型唯一枚举：与后端 constants/article.js 保持一致
export const ARTICLE_TYPE = {
  TECH: 'tech',
  LIVE: 'live',
  ALL: 'all'
};

export const TYPE_LABEL = {
  tech: '技术',
  live: '生活',
  all: '全部文章'
};

export const TYPE_FULL_LABEL = {
  tech: '技术札记',
  live: '生活随笔',
  all: '全部文章'
};

export const TYPE_ROUTE = {
  tech: '/tech',
  live: '/live'
};

export const TYPE_COLOR = {
  tech: '#6366f1',
  live: '#10b981',
  all: '#6b7280'
};

export const ARTICLE_TYPE_OPTIONS = [
  { value: ARTICLE_TYPE.TECH, label: '技术', slug: 'tech', color: '#6366f1' },
  { value: ARTICLE_TYPE.LIVE, label: '生活', slug: 'live', color: '#10b981' }
];

export const SORT_OPTIONS = [
  { value: 'new', label: '最新发布' },
  { value: 'old', label: '最早发布' },
  { value: 'views', label: '阅读最多' }
];

export const ARTICLE_PAGE_SIZE = 8;

const LEGACY_TYPE_MAP = {
  '1': 'tech',
  '技术': 'tech',
  'tech': 'tech',
  '2': 'live',
  '生活': 'live',
  'live': 'live',
  'daily': 'live',
  '每日一剂': 'live'
};

export function normalizeArticleType (value) {
  if (value === undefined || value === null) return null;
  const key = String(value).trim();
  if (key === 'all') return 'all';
  return LEGACY_TYPE_MAP[key] || null;
}

export function articlePath (article) {
  const type = normalizeArticleType(article?.type) || 'tech';
  return `/${type}/article/${article?.id}`;
}

export function typeLabel (value) {
  return TYPE_LABEL[normalizeArticleType(value)] || value || '';
}

// 列表 URL 状态解析：非法值回落默认，cat 优先于路由默认栏目
export function parseListQuery (search, defaultCat = 'tech') {
  const params = new URLSearchParams(search || '');
  const cat = normalizeArticleType(params.get('cat')) || defaultCat;
  const sort = ['new', 'old', 'views'].includes(params.get('sort')) ? params.get('sort') : 'new';
  const page = Math.max(Number(params.get('page')) || 1, 1);
  return {
    cat,
    tag: params.get('tag') || '',
    keyword: params.get('keyword') || '',
    sort,
    page
  };
}

export function toListSearch ({ cat, tag, keyword, sort, page }) {
  const params = new URLSearchParams();
  if (cat) params.set('cat', cat);
  if (tag) params.set('tag', tag);
  if (keyword) params.set('keyword', keyword);
  if (sort && sort !== 'new') params.set('sort', sort);
  if (page && Number(page) > 1) params.set('page', String(page));
  const search = params.toString();
  return search ? `?${search}` : '';
}
