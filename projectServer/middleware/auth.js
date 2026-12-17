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

// 必需登录：无 token/失效统一 401，并回查数据库拿最新昵称与角色
function authMiddleware (req, res, next) {
  const decoded = parseToken(req);
  if (!decoded) {
    return res.status(401).send({ data: null, meta: { code: 401, msg: '请先登录' } });
  }
  connection.query(findUserByUsername, [decoded.username], function (err, results) {
    if (err || results.length === 0) {
      req.user = decoded;
    } else {
      const user = results[0];
      req.user = {
        userId: user.id,
        username: user.username,
        nickname: user.nickname,
        role: user.role
      };
    }
    next();
  });
}

// 可选登录：解析成功挂 req.user，失败/无 token 不报错
function optionalAuth (req, res, next) {
  const decoded = parseToken(req);
  if (!decoded) {
    req.user = null;
    return next();
  }
  connection.query(findUserByUsername, [decoded.username], function (err, results) {
    if (err || results.length === 0) {
      req.user = decoded;
    } else {
      const user = results[0];
      req.user = {
        userId: user.id,
        username: user.username,
        nickname: user.nickname,
        role: user.role
      };
    }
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
