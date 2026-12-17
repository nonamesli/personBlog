let express = require('express');
let router = express.Router();
let connection = require('../mysql/connect');
let { authMiddleware, optionalAuth, requireAdmin } = require('../middleware/auth');
let axios = require('axios');
const sql = require('../mysql/sql');
let { ok, fail } = require('../utils/respond');
let { normalizeType, isValidType } = require('../constants/article');
let {
  normalizeTags,
  calcWordCount,
  mapArticleRow,
  shouldCountView,
  buildTypeStats
} = require('../services/article');
let { getConfig, setConfig, maskSecret } = require('../utils/configStore');
let { resumeSchema: defaultResumeSchema, defaultResumeData } = require('../config/resumeDefault');

function query (sqlText, params = []) {
  return new Promise((resolve, reject) => {
    connection.query(sqlText, params, (err, results) => {
      if (err) reject(err);
      else resolve(results);
    });
  });
}

function toDateString (date = new Date()) {
  const pad = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function toDateTimeString (value) {
  if (!value) return null;
  if (typeof value === 'string') return value;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function currentUserId (req) {
  return req.user ? req.user.userId : null;
}

function viewerIsAdmin (req) {
  return !!(req.user && req.user.role === 'admin');
}

// 路由
router.get('/api/getRouterConfig', async function (req, res) {
  try {
    const results = await query(sql.getRouterConfig);
    ok(res, results);
  } catch (err) {
    fail(res, 500, '获取导航配置失败');
  }
});

// 最新文章（可选登录：普通用户还能看到自己的非公开文章）
router.get('/api/getLatestArticles', optionalAuth, async function (req, res) {
  const rawType = req.query.type;
  const type = rawType ? (rawType === 'all' ? 'all' : normalizeType(rawType)) : 'all';
  if (!type) return fail(res, 400, '文章类型不合法');
  const limit = Math.min(Math.max(Number(req.query.limit) || 5, 1), 50);

  try {
    const built = sql.buildLatestArticles({
      type,
      userId: currentUserId(req),
      isAdmin: viewerIsAdmin(req)
    });
    const rows = await query(built.sql, [...built.params, limit]);
    ok(res, rows.map(row => mapArticleRow(row)));
  } catch (err) {
    fail(res, 500, '获取最新文章失败');
  }
});

/**
 * 获取表格接口（保留，现有前端已无调用）
 */
router.get('/api/users', async function (req, res) {
  let { pageNum = '1', pageSize = '10' } = req.query;
  const current = Math.max(Number(pageNum) - 1, 0);
  const size = Math.max(Number(pageSize) || 10, 1);
  try {
    const results = await query(sql.searchTableSql, [current * size, size]);
    const totalList = await query(sql.searchTableTotalSql);
    ok(res, {
      total: totalList[0]['count(*)'],
      pageSize: size,
      pageNum: Number(pageNum),
      list: results
    });
  } catch (err) {
    fail(res, 500, '获取列表失败');
  }
});

/**
 * 文章列表（支持 type/tag/keyword/sort/分页）
 */
router.get('/api/getArticleList', optionalAuth, async function (req, res) {
  const rawType = req.query.type;
  const type = rawType ? (rawType === 'all' ? 'all' : normalizeType(rawType)) : 'all';
  if (!type) return fail(res, 400, '文章类型不合法');

  const page = Math.max(Number(req.query.pageNum) || 1, 1);
  const size = Math.min(Math.max(Number(req.query.pageSize) || 10, 1), 50);
  const offset = (page - 1) * size;
  const sort = ['new', 'old', 'views'].includes(req.query.sort) ? req.query.sort : 'new';
  const tag = req.query.tag ? String(req.query.tag).trim() : '';
  const keyword = req.query.keyword ? String(req.query.keyword).trim() : '';

  try {
    const built = sql.buildArticleList({
      type,
      tag,
      keyword,
      sort,
      userId: currentUserId(req),
      isAdmin: viewerIsAdmin(req)
    });
    const rows = await query(built.listSql, [...built.filterParams, offset, size]);
    const countRows = await query(built.countSql, built.filterParams);
    ok(res, rows.map(row => mapArticleRow(row)), { total: countRows[0]?.total || 0 });
  } catch (err) {
    fail(res, 500, '获取文章列表失败');
  }
});

/**
 * 栏目统计 + 标签云
 */
router.get('/api/getArticleStats', async function (req, res) {
  const rawType = req.query.type;
  const tagType = rawType ? normalizeType(rawType) : 'all';
  if (rawType && !tagType) return fail(res, 400, '文章类型不合法');

  try {
    const keys = ['all', 'tech', 'live'];
    const statsRows = [];
    const latestMap = {};
    for (const key of keys) {
      const stats = sql.getArticleStats(key);
      const rows = await query(stats.sql, stats.params);
      const row = rows[0] || {};
      statsRows.push({ ...row, type: key });
      const latest = await query(sql.getLatestArticleOfType(key).sql, sql.getLatestArticleOfType(key).params);
      latestMap[key] = latest[0] ? { id: latest[0].id, title: latest[0].title } : null;
    }
    const types = buildTypeStats(statsRows);
    Object.keys(types).forEach(key => {
      types[key].latestArticle = latestMap[key];
    });

    const tagRows = await query(sql.getArticleTags(tagType).sql, sql.getArticleTags(tagType).params);
    const counter = new Map();
    tagRows.forEach(row => {
      String(row.tags || '')
        .split(',')
        .map(tag => tag.trim())
        .filter(Boolean)
        .forEach(tag => {
          counter.set(tag, (counter.get(tag) || 0) + 1);
        });
    });
    const tags = Array.from(counter.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

    ok(res, { types, tags });
  } catch (err) {
    fail(res, 500, '获取栏目统计失败');
  }
});

/**
 * 根据 id 获取文章详情
 */
router.get('/api/getArticleDetailById', optionalAuth, async function (req, res) {
  const id = Number(req.query.id);
  if (!id || Number.isNaN(id)) return fail(res, 400, '缺少文章 ID');

  try {
    const results = await query(sql.searchArticleDetailById, [id]);
    if (!results.length) return fail(res, 404, '文章不存在或已删除');

    const row = results[0];
    const userId = currentUserId(req);
    const isAdmin = viewerIsAdmin(req);
    if (row.is_public === 0) {
      const isOwner = userId && Number(userId) === Number(row.user_id);
      if (!isOwner && !isAdmin) {
        return fail(res, 403, '该文章为非公开状态');
      }
    }

    const article = mapArticleRow(row, { withContent: true });

    // 阅读量自增（同 IP 24h 去重）
    if (shouldCountView(article.id, req.ip)) {
      try {
        await query(sql.incrementArticleViews, [article.id]);
        article.views += 1;
      } catch (e) {
        // 阅读量失败不影响正文返回，但保留原值
      }
    }

    const articleType = article.type;
    const prev = sql.getPrevArticle(articleType, id, userId, isAdmin);
    const next = sql.getNextArticle(articleType, id, userId, isAdmin);
    const relatedBuilt = sql.getRelatedArticles(articleType, id, userId, isAdmin);

    const prevRows = await query(prev.sql, [articleType, id, ...prev.params]);
    const nextRows = await query(next.sql, [articleType, id, ...next.params]);
    const relatedRows = await query(relatedBuilt.sql, [articleType, id, ...relatedBuilt.params]);

    article.prevArticle = prevRows[0] || null;
    article.nextArticle = nextRows[0] || null;
    article.related = relatedRows.map(item => ({
      id: item.id,
      title: item.title,
      type: normalizeType(item.type) || item.type,
      submitTime: item.submitTime,
      views: Number(item.views) || 0
    }));

    ok(res, [article]);
  } catch (err) {
    fail(res, 500, '获取文章详情失败');
  }
});

// 新增文章（需要登录）
router.post('/api/addArticle', authMiddleware, async function (req, res) {
  let { title, type, desc: description, content, is_public = 1, tags } = req.body;
  if (!title || !String(title).trim()) return fail(res, 400, '标题不能为空');
  if (String(title).trim().length > 200) return fail(res, 400, '标题不能超过 200 字');
  if (!isValidType(type)) return fail(res, 400, '文章类型只能是 tech 或 live');
  if (!content || !String(content).trim()) return fail(res, 400, '正文不能为空');
  if (String(content).length > 200000) return fail(res, 400, '正文不能超过 20 万字符');
  if (description && String(description).length > 500) return fail(res, 400, '摘要不能超过 500 字');

  const userId = req.user.userId;
  const submiter = req.user.nickname || req.user.username;
  const publicFlag = is_public === 0 || is_public === false || is_public === '0' ? 0 : 1;
  const normalizedTags = normalizeTags(tags);
  const wordCount = calcWordCount(content);
  const submitTime = toDateString();

  try {
    const results = await query(sql.addArticle, [
      String(title).trim(),
      type,
      description || null,
      content,
      submiter,
      submitTime,
      null,
      null,
      userId,
      publicFlag,
      normalizedTags,
      wordCount
    ]);
    ok(res, { id: results.insertId });
  } catch (err) {
    fail(res, 500, '发布文章失败');
  }
});

// 更新文章（作者本人或管理员）
router.post('/api/updateArticle', authMiddleware, async function (req, res) {
  let { id, title, type, desc: description, content, is_public = 1, tags } = req.body;
  if (!id) return fail(res, 400, '缺少文章 ID');
  if (!title || !String(title).trim()) return fail(res, 400, '标题不能为空');
  if (String(title).trim().length > 200) return fail(res, 400, '标题不能超过 200 字');
  if (!isValidType(type)) return fail(res, 400, '文章类型只能是 tech 或 live');
  if (!content || !String(content).trim()) return fail(res, 400, '正文不能为空');
  if (String(content).length > 200000) return fail(res, 400, '正文不能超过 20 万字符');
  if (description && String(description).length > 500) return fail(res, 400, '摘要不能超过 500 字');

  const isAdminUser = req.user.role === 'admin';
  try {
    const results = await query(sql.searchArticleDetailById, [id]);
    if (!results.length) return fail(res, 404, '文章不存在');
    const article = results[0];
    if (!isAdminUser && Number(article.user_id) !== Number(req.user.userId)) {
      return fail(res, 403, '没有权限修改该文章');
    }

    const publicFlag = is_public === 0 || is_public === false || is_public === '0' ? 0 : 1;
    const modifier = req.user.nickname || req.user.username;
    const updateTime = toDateString();
    const normalizedTags = normalizeTags(tags);
    const wordCount = calcWordCount(content);

    const updateRes = await query(sql.updateArticle, [
      String(title).trim(),
      type,
      description || null,
      content,
      publicFlag,
      modifier,
      updateTime,
      normalizedTags,
      wordCount,
      id
    ]);
    ok(res, { affectedRows: updateRes.affectedRows }, { msg: '更新成功' });
  } catch (err) {
    fail(res, 500, '更新文章失败');
  }
});

// 删除文章（作者本人或管理员）
router.post('/api/deleteArticle', authMiddleware, async function (req, res) {
  const { id } = req.body;
  if (!id) return fail(res, 400, '缺少文章 ID');
  const isAdminUser = req.user.role === 'admin';

  try {
    const results = await query(sql.searchArticleDetailById, [id]);
    if (!results.length) return fail(res, 404, '文章不存在');
    const article = results[0];
    if (!isAdminUser && Number(article.user_id) !== Number(req.user.userId)) {
      return fail(res, 403, '没有权限删除该文章');
    }
    const delRes = await query(sql.deleteArticle, [id]);
    ok(res, { affectedRows: delRes.affectedRows }, { msg: '删除成功' });
  } catch (err) {
    fail(res, 500, '删除文章失败');
  }
});

// 安全解析 JSON 字段（兼容 MySQL 已解析对象或字符串）
function safeJsonParse (value, fallback = {}) {
  if (!value) return fallback;
  if (typeof value === 'object') return value;
  try {
    return JSON.parse(value);
  } catch (e) {
    return fallback;
  }
}

// 获取简历（公开接口）：返回 schema + data，首次访问自动写入默认数据
router.get('/api/getResume', async function (req, res) {
  try {
    const results = await query(sql.getResume);

    if (!results || results.length === 0) {
      const schemaStr = JSON.stringify(defaultResumeSchema);
      const contentStr = JSON.stringify(defaultResumeData);
      await query(sql.initResume, [schemaStr, contentStr]);
      return ok(res, {
        schema: defaultResumeSchema,
        data: defaultResumeData,
        updatedAt: new Date().toISOString().slice(0, 19).replace('T', ' ')
      });
    }

    const row = results[0];

    // 兼容旧表结构（只有 data 字段）：自动迁移到新结构
    if (row.data !== undefined && !row.content_json) {
      const migratedSchema = defaultResumeSchema;
      const migratedContent = safeJsonParse(row.data, defaultResumeData);
      await query(
        'update resume set schema_json = ?, content_json = ?, version = 1 where id = 1',
        [JSON.stringify(migratedSchema), JSON.stringify(migratedContent)]
      );
      return ok(res, {
        schema: migratedSchema,
        data: migratedContent,
        updatedAt: toDateTimeString(row.updated_at)
      });
    }

    ok(res, {
      schema: safeJsonParse(row.schema_json, defaultResumeSchema),
      data: safeJsonParse(row.content_json, defaultResumeData),
      updatedAt: toDateTimeString(row.updated_at)
    });
  } catch (err) {
    fail(res, 500, '查询简历失败');
  }
});

// 更新简历内容（仅管理员）
router.post('/api/updateResume', authMiddleware, requireAdmin, async function (req, res) {
  const { data } = req.body;
  if (!data || typeof data !== 'object') {
    return fail(res, 400, '简历数据不能为空');
  }
  try {
    const contentStr = JSON.stringify(data);
    await query(sql.updateResumeContent, [contentStr]);
    ok(res, null, { msg: '保存成功' });
  } catch (err) {
    fail(res, 500, '更新简历失败');
  }
});

// 更新简历 JSON Schema（仅管理员）
router.post('/api/updateResumeSchema', authMiddleware, requireAdmin, async function (req, res) {
  const { schema } = req.body;
  if (!schema || typeof schema !== 'object') {
    return fail(res, 400, 'Schema 不能为空');
  }
  try {
    const schemaStr = JSON.stringify(schema);
    await query(sql.updateResumeSchema, [schemaStr]);
    ok(res, null, { msg: 'Schema 保存成功' });
  } catch (err) {
    fail(res, 500, '更新 Schema 失败');
  }
});

// AI 对话（后端代理，保护 API Key）
router.post('/api/ai/chat', async function (req, res) {
  const { message, history = [] } = req.body;
  const text = typeof message === 'string' ? message.trim() : '';
  if (!text) {
    return fail(res, 400, '消息不能为空');
  }
  if (text.length > 2000) {
    return fail(res, 400, '单条消息不能超过 2000 字');
  }

  const apiKey = getConfig('AI_API_KEY');
  const baseURL = getConfig('AI_BASE_URL') || 'https://api.deepseek.com/v1';
  const model = getConfig('AI_MODEL') || 'deepseek-chat';
  const systemPrompt = getConfig('AI_SYSTEM_PROMPT') || '你是一个有帮助的博客 AI 助手，可以回答技术问题、总结文章、提供建议。回答要简洁清晰。';

  if (!apiKey) {
    return fail(res, 500, '未配置 AI API Key');
  }

  try {
    // 只保留最近 10 轮，限制单条长度与角色，避免上游 400 或超长请求
    const safeHistory = (Array.isArray(history) ? history : [])
      .filter(item => item && ['user', 'assistant'].includes(item.role) && typeof item.content === 'string')
      .slice(-10)
      .map(item => ({ role: item.role, content: item.content.slice(0, 2000) }));

    const messages = [
      { role: 'system', content: systemPrompt },
      ...safeHistory,
      { role: 'user', content: text }
    ];

    const response = await axios.post(
      `${baseURL}/chat/completions`,
      { model, messages },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000
      }
    );

    const reply = response.data.choices?.[0]?.message?.content || 'AI 没有返回内容';
    ok(res, reply);
  } catch (err) {
    // 上游错误详情只记录在服务端，避免把供应商报文/密钥线索透传给前端
    console.error('AI 调用失败:', err.response?.status, err.response?.data || err.message);
    fail(res, 502, 'AI 服务暂时不可用，请稍后重试');
  }
});

// 获取 AI 配置（仅管理员，API Key 脱敏）
router.get('/api/admin/aiConfig', authMiddleware, requireAdmin, function (req, res) {
  ok(res, {
    AI_BASE_URL: getConfig('AI_BASE_URL'),
    AI_MODEL: getConfig('AI_MODEL'),
    AI_API_KEY: maskSecret(getConfig('AI_API_KEY')),
    AI_SYSTEM_PROMPT: getConfig('AI_SYSTEM_PROMPT')
  });
});

// 更新 AI 配置（仅管理员）
router.post('/api/admin/aiConfig', authMiddleware, requireAdmin, async function (req, res) {
  let { AI_API_KEY, AI_BASE_URL, AI_MODEL, AI_SYSTEM_PROMPT } = req.body;
  if (!AI_BASE_URL || !AI_MODEL) {
    return fail(res, 400, 'Base URL 和 Model 不能为空');
  }
  const nextKey = typeof AI_API_KEY === 'string' ? AI_API_KEY.trim() : '';
  try {
    // 留空或回传脱敏值（含 ****）时保持原 Key，避免保存配置把已存 Key 清空
    if (nextKey && !nextKey.includes('****')) {
      await setConfig('AI_API_KEY', nextKey, 1, 'AI API Key');
    }
    await setConfig('AI_BASE_URL', AI_BASE_URL, 0, 'AI API Base URL');
    await setConfig('AI_MODEL', AI_MODEL, 0, 'AI 模型名称');
    await setConfig('AI_SYSTEM_PROMPT', AI_SYSTEM_PROMPT || '', 0, 'AI 系统提示词');
    ok(res, null, { msg: '保存成功' });
  } catch (err) {
    console.error('保存 AI 配置失败:', err.message);
    fail(res, 500, '保存失败');
  }
});

module.exports = router;
