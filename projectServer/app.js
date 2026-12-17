require('dotenv').config();

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var app = express();
var { loadConfig } = require('./utils/configStore');

// Nginx 反代时需要显式信任一层代理，否则 req.ip 全是 127.0.0.1
if (process.env.TRUST_PROXY === '1') {
  app.set('trust proxy', 1);
}

// 启动时从数据库加载系统配置
loadConfig().then(() => {
  console.log('系统配置已从数据库加载');
}).catch(err => {
  console.error('系统配置加载失败:', err.message);
});

var indexRouter = require('./routes/index');
var userRouter = require('./routes/user');
var messageRouter = require('./routes/message');

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// API 接口禁用浏览器/代理缓存，确保每次获取最新数据
app.use('/api', function (req, res, next) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});

app.use('/', indexRouter);
app.use('/', userRouter);
app.use('/', messageRouter);

// API 404 返回 JSON，避免前端拿到 HTML 错误页
app.use('/api', function (req, res) {
  res.status(404).send({ data: null, meta: { code: 404, msg: '接口不存在' } });
});

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler：API 统一 JSON，页面仍渲染错误页
app.use(function (err, req, res, next) {
  const status = err.status || 500;
  if (req.path.indexOf('/api') === 0) {
    return res.status(status).send({
      data: null,
      meta: { code: status, msg: status === 500 ? '服务暂时不可用' : err.message }
    });
  }

  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(status);
  res.render('error');
});

module.exports = app;
