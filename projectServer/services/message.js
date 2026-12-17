const crypto = require('crypto');

const MAX_CONTENT = 300;
const MAX_NICKNAME = 20;
const RATE_LIMIT_PER_HOUR = 5;

function hashIp (ip) {
  const salt = process.env.IP_SALT || 'personblog_ip_salt';
  return crypto.createHash('sha256').update(`${ip || 'unknown'}|${salt}`).digest('hex');
}

function isValidWebsite (value) {
  if (!value) return true;
  return /^https?:\/\/[^\s]+$/i.test(String(value).trim());
}

// 参数校验：返回第一条错误，路由层转成 400 + 字段信息
function validateMessage (body = {}) {
  const nickname = String(body.nickname || '').trim();
  const content = String(body.content || '').trim();
  const email = body.email ? String(body.email).trim() : '';
  const website = body.website ? String(body.website).trim() : '';

  if (!nickname) return { field: 'nickname', msg: '请填写昵称' };
  if (nickname.length > MAX_NICKNAME) return { field: 'nickname', msg: `昵称不能超过 ${MAX_NICKNAME} 字` };
  if (!content) return { field: 'content', msg: '请填写留言内容' };
  if (content.length > MAX_CONTENT) return { field: 'content', msg: `留言不能超过 ${MAX_CONTENT} 字` };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { field: 'email', msg: '邮箱格式不正确' };
  if (email.length > 120) return { field: 'email', msg: '邮箱过长' };
  if (!isValidWebsite(website)) return { field: 'website', msg: '网站需以 http:// 或 https:// 开头' };
  if (website.length > 200) return { field: 'website', msg: '网站地址过长' };

  return {
    value: {
      nickname,
      content,
      email: email || null,
      website: website || null
    }
  };
}

// 公开返回永远不带 email / ip_hash
// 单作者博客：user_id = 1 视为博主本人留言
function mapMessageRow (row, { liked = false } = {}) {
  if (!row) return null;
  const replyContent = row.reply_content;
  return {
    id: row.id,
    nickname: row.nickname,
    website: row.website || null,
    content: row.content,
    is_top: Number(row.is_top) || 0,
    like_count: Number(row.like_count) || 0,
    reply: replyContent
      ? { content: replyContent, createdAt: row.reply_at || null }
      : null,
    created_at: row.created_at,
    status: row.status === undefined ? 1 : Number(row.status),
    is_author: Number(row.user_id) === 1,
    liked: !!liked
  };
}

function statusFromEnv () {
  const raw = process.env.MESSAGE_DEFAULT_STATUS;
  if (raw === '0') return 0;
  return 1;
}

module.exports = {
  MAX_CONTENT,
  MAX_NICKNAME,
  RATE_LIMIT_PER_HOUR,
  hashIp,
  validateMessage,
  mapMessageRow,
  statusFromEnv
};
