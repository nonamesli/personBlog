// 文章类型唯一来源：数据库、接口、前端常量都只认 tech / live
const ARTICLE_TYPES = ['tech', 'live'];

// 旧值兼容：历史数据与旧客户端写入过 1/2、中文与 daily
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

function normalizeType (value) {
  if (value === undefined || value === null) return null;
  const key = String(value).trim();
  if (ARTICLE_TYPES.includes(key)) return key;
  return LEGACY_TYPE_MAP[key] || null;
}

function isValidType (value) {
  return ARTICLE_TYPES.includes(value);
}

module.exports = {
  ARTICLE_TYPES,
  LEGACY_TYPE_MAP,
  normalizeType,
  isValidType
};
