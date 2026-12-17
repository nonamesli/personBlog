const jwt = require('jsonwebtoken');
const connection = require('../mysql/connect');
const { findUserByUsername } = require('../mysql/sql');

const JWT_SECRET = process.env.JWT_SECRET || 'myproject_jwt_secret_key';

function parseToken (req) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return null;
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (e) {
    return null;
  }
}

// 回查数据库拿最新昵称与角色；失败时回调 error，由调用方决定 fail-open/closed
function loadUser (decoded, callback) {
  connection.query(findUserByUsername, [decoded.username], function (err, results) {
    if (err) return callback(err);
    if (!results || results.length === 0) return callback(null, null);
    const user = results[0];
    callback(null, {
      userId: user.id,
      username: user.username,
      nickname: user.nickname,
      role: user.role
    });
  });
}

// 必需登录：无 token/失效/用户不存在/查库失败统一拒绝（fail-closed）
function authMiddleware (req, res, next) {
  const decoded = parseToken(req);
  if (!decoded) {
    return res.status(401).send({ data: null, meta: { code: 401, msg: '请先登录' } });
  }
  loadUser(decoded, function (err, user) {
    if (err) {
      console.error('鉴权回查用户失败:', err.message);
      return res.status(503).send({ data: null, meta: { code: 503, msg: '鉴权服务暂时不可用，请稍后重试' } });
    }
    if (!user) {
      return res.status(401).send({ data: null, meta: { code: 401, msg: '登录状态已失效，请重新登录' } });
    }
    req.user = user;
    next();
  });
}

// 可选登录：解析成功挂 req.user；查库失败或用户不存在按匿名处理（不暴露私有内容）
function optionalAuth (req, res, next) {
  const decoded = parseToken(req);
  if (!decoded) {
    req.user = null;
    return next();
  }
  loadUser(decoded, function (err, user) {
    if (err) console.error('可选鉴权回查用户失败:', err.message);
    req.user = user || null;
    next();
  });
}

function requireAdmin (req, res, next) {
  if (!req.user) {
    return res.status(401).send({ data: null, meta: { code: 401, msg: '请先登录' } });
  }
  if (req.user.role !== 'admin') {
    return res.status(403).send({ data: null, meta: { code: 403, msg: '仅管理员可操作' } });
  }
  next();
}

function generateToken (payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

module.exports = { authMiddleware, optionalAuth, requireAdmin, generateToken, JWT_SECRET };
