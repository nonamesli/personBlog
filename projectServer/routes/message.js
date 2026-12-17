const express = require('express');
const router = express.Router();
const connection = require('../mysql/connect');
const sql = require('../mysql/sql');
const { optionalAuth, authMiddleware, requireAdmin } = require('../middleware/auth');
const { ok, fail } = require('../utils/respond');
const {
  hashIp,
  validateMessage,
  mapMessageRow,
  statusFromEnv,
  RATE_LIMIT_PER_HOUR
} = require('../services/message');

function query (sqlText, params = []) {
  return new Promise((resolve, reject) => {
    connection.query(sqlText, params, (err, results) => {
      if (err) reject(err);
      else resolve(results);
    });
  });
}

function likeCookieName (id) {
  return `ml_${id}`;
}

function isLiked (req, id) {
  return !!(req.cookies && req.cookies[likeCookieName(id)]);
}

// 留言列表：访客只看 status=1；管理员可按 0/1/2/all 筛选（审核/恢复）
router.get('/api/messages', optionalAuth, async function (req, res) {
  const pageNum = Math.max(Number(req.query.pageNum) || 1, 1);
  const pageSize = Math.min(Math.max(Number(req.query.pageSize) || 10, 1), 50);
  const offset = (pageNum - 1) * pageSize;
  const sort = req.query.sort === 'hot' ? 'hot' : 'new';
  const isAdmin = req.user && req.user.role === 'admin';

  let statusFilter = 1;
  if (isAdmin && req.query.status !== undefined) {
    const raw = String(req.query.status);
    if (raw === 'all') statusFilter = 'all';
    else if (['0', '1', '2'].includes(raw)) statusFilter = Number(raw);
  }

  try {
    const built = sql.buildMessageList({ sort, status: statusFilter });
    const rows = await query(built.sql, [...built.filterParams, offset, pageSize]);
    const countRows = await query(built.countSql, built.filterParams);
    const statsRows = await query(sql.getMessageStats);

    ok(res, {
      list: rows.map(row => mapMessageRow(row, { liked: isLiked(req, row.id), viewer: req.user })),
      total: countRows[0]?.total || 0,
      pageNum,
      pageSize,
      stats: {
        total: statsRows[0]?.total || 0,
        visitors: statsRows[0]?.visitors || 0,
        lastAt: statsRows[0]?.lastAt || null
      }
    });
  } catch (err) {
    fail(res, 500, '获取留言失败');
  }
});

// 发布留言（允许匿名；登录后自动带 user_id）
router.post('/api/messages', optionalAuth, async function (req, res) {
  const checked = validateMessage(req.body);
  if (!checked.value) {
    return res.status(400).send({
      data: { field: checked.field },
      meta: { code: 400, msg: checked.msg }
    });
  }

  const ipHash = hashIp(req.ip);
  try {
    const recent = await query(sql.countRecentMessagesByIp, [ipHash]);
    if ((recent[0]?.c || 0) >= RATE_LIMIT_PER_HOUR) {
      return fail(res, 429, '提交过于频繁，请稍后再试');
    }

    const status = statusFromEnv();
    const value = checked.value;
    const results = await query(sql.addMessage, [
      value.nickname,
      value.email,
      value.website,
      value.content,
      status,
      req.user ? req.user.userId : null,
      ipHash,
      String(req.headers['user-agent'] || '').slice(0, 255)
    ]);

    ok(res, {
      id: results.insertId,
      status,
      created_at: new Date().toISOString().slice(0, 19).replace('T', ' ')
    });
  } catch (err) {
    fail(res, 500, '发布留言失败');
  }
});

// 点赞（Cookie 1 天去重）
router.post('/api/messages/:id/like', async function (req, res) {
  const id = Number(req.params.id);
  if (!id) return fail(res, 400, '留言 ID 不合法');

  if (isLiked(req, id)) {
    try {
      const rows = await query(sql.findMessageById, [id]);
      if (!rows.length) return fail(res, 404, '留言不存在');
      return ok(res, { like_count: Number(rows[0].like_count) || 0, liked: true });
    } catch (err) {
      return fail(res, 500, '点赞失败');
    }
  }

  try {
    const rows = await query(sql.findMessageById, [id]);
    if (!rows.length) return fail(res, 404, '留言不存在');
    await query(sql.incrementMessageLike, [id]);
    res.cookie(likeCookieName(id), '1', {
      maxAge: 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: 'lax'
    });
    ok(res, { like_count: (Number(rows[0].like_count) || 0) + 1, liked: true });
  } catch (err) {
    fail(res, 500, '点赞失败');
  }
});

// 博主回复（管理员）
router.post('/api/messages/:id/reply', authMiddleware, requireAdmin, async function (req, res) {
  const id = Number(req.params.id);
  const content = String(req.body.content || '').trim();
  if (!id) return fail(res, 400, '留言 ID 不合法');
  if (!content) return fail(res, 400, '回复内容不能为空');
  if (content.length > 300) return fail(res, 400, '回复不能超过 300 字');

  try {
    const rows = await query(sql.findMessageById, [id]);
    if (!rows.length) return fail(res, 404, '留言不存在');
    await query(sql.replyMessage, [content, id]);
    const updated = await query(sql.findMessageById, [id]);
    ok(res, mapMessageRow(updated[0], { viewer: req.user }));
  } catch (err) {
    fail(res, 500, '回复失败');
  }
});

// 置顶 / 隐藏 / 审核状态（管理员）
router.post('/api/messages/:id/status', authMiddleware, requireAdmin, async function (req, res) {
  const id = Number(req.params.id);
  if (!id) return fail(res, 400, '留言 ID 不合法');

  try {
    const rows = await query(sql.findMessageById, [id]);
    if (!rows.length) return fail(res, 404, '留言不存在');
    const current = rows[0];

    const nextStatus = req.body.status === undefined ? current.status : Number(req.body.status);
    const nextTop = req.body.is_top === undefined ? current.is_top : Number(req.body.is_top);
    if (![0, 1, 2].includes(nextStatus)) return fail(res, 400, '状态值不合法');
    if (![0, 1].includes(nextTop)) return fail(res, 400, '置顶值不合法');

    await query(sql.updateMessageStatus, [nextStatus, nextTop, id]);
    const updated = await query(sql.findMessageById, [id]);
    ok(res, mapMessageRow(updated[0], { viewer: req.user }));
  } catch (err) {
    fail(res, 500, '更新留言状态失败');
  }
});

// 删除留言（管理员）
router.delete('/api/messages/:id', authMiddleware, requireAdmin, async function (req, res) {
  const id = Number(req.params.id);
  if (!id) return fail(res, 400, '留言 ID 不合法');
  try {
    const rows = await query(sql.findMessageById, [id]);
    if (!rows.length) return fail(res, 404, '留言不存在');
    const result = await query(sql.deleteMessage, [id]);
    ok(res, { affectedRows: result.affectedRows });
  } catch (err) {
    fail(res, 500, '删除留言失败');
  }
});

module.exports = router;
