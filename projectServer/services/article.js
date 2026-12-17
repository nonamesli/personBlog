const crypto = require('crypto');
const { normalizeType } = require('../constants/article');

const MAX_TAGS = 5;
const MAX_TAG_LENGTH = 20;

// 标签统一存储为英文逗号分隔：去空、去重、限长限数量，保证 FIND_IN_SET 可命中
function normalizeTags (input) {
  let list = [];
  if (Array.isArray(input)) {
    list = input;
  } else if (typeof input === 'string') {
    list = input.split(/[,，]/);
  } else if (input === undefined || input === null) {
    return '';
  }
  const seen = new Set();
  const result = [];
  list.forEach(item => {
    const tag = String(item === undefined || item === null ? '' : item).trim().slice(0, MAX_TAG_LENGTH);
    if (!tag) return;
    const key = tag.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    if (result.length < MAX_TAGS) result.push(tag);
  });
  return result.join(',');
}

function parseTags (value) {
  if (!value) return [];
  return String(value)
    .split(',')
    .map(tag => tag.trim())
    .filter(Boolean);
}

// 去 HTML 标签后按“中文字符 + 英文单词”计字数，用于阅读时长
function calcWordCount (html) {
  if (!html) return 0;
  const text = String(html)
    .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<code[\s\S]*?<\/code>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text) return 0;
  const chinese = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
  const words = (text.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[A-Za-z0-9_'-]+/g) || []).length;
  return chinese + words;
}

function calcReadingTime (wordCount) {
  const total = Number(wordCount) || 0;
  return Math.max(1, Math.ceil(total / 300));
}

// 行映射：类型归一 + 标签数组 + 阅读时长，接口层不再各自处理
function mapArticleRow (row, { withContent = false } = {}) {
  if (!row) return null;
  const wordCount = Number(row.word_count) || 0;
  const mapped = {
    id: row.id,
    title: row.title,
    type: normalizeType(row.type) || row.type,
    description: row.description,
    tags: parseTags(row.tags),
    views: Number(row.views) || 0,
    word_count: wordCount,
    readingTime: calcReadingTime(wordCount),
    submiter: row.submiter,
    submitTime: row.submitTime,
    modifier: row.modifier,
    updateTime: row.updateTime,
    user_id: row.user_id,
    is_public: row.is_public === 0 ? 0 : 1
  };
  if (withContent) mapped.content = row.content;
  return mapped;
}

// 单实例进程内阅读量去重：同文章同 IP 24h 只计一次，重启丢失可接受
const VIEW_TTL = 24 * 60 * 60 * 1000;
const viewCache = new Map();

function hashIp (ip) {
  const salt = process.env.IP_SALT || 'personblog_ip_salt';
  return crypto.createHash('sha256').update(`${ip || 'unknown'}|${salt}`).digest('hex');
}

function shouldCountView (articleId, ip) {
  const key = `${articleId}:${hashIp(ip)}`;
  const now = Date.now();
  const last = viewCache.get(key);
  if (last && now - last < VIEW_TTL) return false;
  viewCache.set(key, now);
  if (viewCache.size > 5000) {
    for (const [k, ts] of viewCache) {
      if (now - ts > VIEW_TTL) viewCache.delete(k);
    }
  }
  return true;
}

// 把 SQL 聚合行整理成接口契约里的 types 结构
function buildTypeStats (rows) {
  const empty = () => ({
    total: 0,
    latestTime: null,
    weekCount: 0,
    totalViews: 0,
    wordCount: 0,
    latestArticle: null
  });
  const result = { all: empty(), tech: empty(), live: empty() };
  (rows || []).forEach(row => {
    const key = row.type === 'all' ? 'all' : normalizeType(row.type);
    if (!key || !result[key]) return;
    result[key] = {
      total: Number(row.total) || 0,
      latestTime: row.latestTime || null,
      weekCount: Number(row.weekCount) || 0,
      totalViews: Number(row.totalViews) || 0,
      wordCount: Number(row.wordCount) || 0,
      latestArticle: null
    };
  });
  return result;
}

module.exports = {
  MAX_TAGS,
  normalizeTags,
  parseTags,
  calcWordCount,
  calcReadingTime,
  mapArticleRow,
  hashIp,
  shouldCountView,
  buildTypeStats
};
