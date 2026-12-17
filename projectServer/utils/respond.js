// 统一响应信封：{ data, meta: { code, msg }, total? }
function ok (res, data, extra = {}) {
  const body = { data, meta: { code: 0 } };
  if (extra && extra.total !== undefined) body.total = extra.total;
  if (extra && extra.msg) body.meta.msg = extra.msg;
  return res.send(body);
}

function fail (res, status, msg, data = null) {
  const code = status >= 400 ? status : 500;
  return res.status(code).send({ data, meta: { code, msg } });
}

module.exports = { ok, fail };
