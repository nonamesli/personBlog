// 所有 SQL 只放在这里或 services/*，路由层不拼 SQL 字符串
// 动态条件一律使用占位符，排序字段走白名单

/*
    用户相关
*/
exports.addUser = "insert into users(username, password, nickname, role) values(?, ?, ?, 'user')";
exports.findUserByUsername = 'select * from users where username = ?';
exports.updateUserPassword = 'update users set password = ? where username = ?';

/*
    首页查询表格数据
*/
exports.searchTableSql = 'select * from city LIMIT ?,?';
exports.searchTableTotalSql = 'select count(*) from city';

exports.getRouterConfig = 'select * from router';

// 列表显式列：不返回 content，避免列表变重
const ARTICLE_LIST_COLUMNS = `id, title, type, description, submiter, submitTime, modifier,
  updateTime, user_id, is_public, tags, views, word_count`;

const ARTICLE_DETAIL_COLUMNS = `id, title, type, description, content, submiter, submitTime,
  modifier, updateTime, user_id, is_public, tags, views, word_count`;

const SORT_MAP = {
    new: 'id DESC',
    old: 'id ASC',
    views: 'views DESC, id DESC'
};

function visibility (userId, isAdmin) {
    if (isAdmin) return { sql: '', params: [] };
    if (userId) return { sql: 'and (is_public = 1 or user_id = ?)', params: [userId] };
    return { sql: 'and is_public = 1', params: [] };
}

/**
 * 文章列表：type=all 时不加类型条件；tag/keyword 可选；sort 白名单
 */
exports.buildArticleList = function ({ type, tag, keyword, sort, userId, isAdmin }) {
    const vis = visibility(userId, isAdmin);
    const conditions = ['1 = 1'];
    const filterParams = [];

    if (type && type !== 'all') {
        conditions.push('type = ?');
        filterParams.push(type);
    }
    if (vis.sql) {
        conditions.push(vis.sql.replace(/^and\s+/, ''));
        filterParams.push(...vis.params);
    }
    if (tag) {
        conditions.push('FIND_IN_SET(?, tags)');
        filterParams.push(tag);
    }
    if (keyword) {
        conditions.push('(title LIKE ? OR description LIKE ?)');
        filterParams.push(`%${keyword}%`, `%${keyword}%`);
    }

    const where = conditions.join(' and ');
    const order = SORT_MAP[sort] || SORT_MAP.new;

    return {
        listSql: `select ${ARTICLE_LIST_COLUMNS} from article where ${where} order by ${order} limit ?, ?`,
        countSql: `select count(*) as total from article where ${where}`,
        filterParams
    };
};

/**
 * 最新文章：可选类型过滤
 */
exports.buildLatestArticles = function ({ type, userId, isAdmin }) {
    const vis = visibility(userId, isAdmin);
    const conditions = ['1 = 1'];
    const params = [];
    if (type && type !== 'all') {
        conditions.push('type = ?');
        params.push(type);
    }
    if (vis.sql) {
        conditions.push(vis.sql.replace(/^and\s+/, ''));
        params.push(...vis.params);
    }
    return {
        sql: `select ${ARTICLE_LIST_COLUMNS} from article where ${conditions.join(' and ')} order by id desc limit ?`,
        params
    };
};

exports.searchArticleDetailById = `select ${ARTICLE_DETAIL_COLUMNS} from article where id = ?`;

exports.incrementArticleViews = 'update article set views = views + 1 where id = ?';

function neighbourSql (type, userId, isAdmin, direction) {
    const vis = visibility(userId, isAdmin);
    const op = direction === 'prev' ? '>' : '<';
    const order = direction === 'prev' ? 'asc' : 'desc';
    return {
        sql: `select id, title from article where type = ? and id ${op} ? ${vis.sql} order by id ${order} limit 1`,
        params: vis.params
    };
}

exports.getPrevArticle = function (type, id, userId, isAdmin) {
    return neighbourSql(type, userId, isAdmin, 'prev');
};

exports.getNextArticle = function (type, id, userId, isAdmin) {
    return neighbourSql(type, userId, isAdmin, 'next');
};

exports.getRelatedArticles = function (type, id, userId, isAdmin) {
    const vis = visibility(userId, isAdmin);
    return {
        sql: `select id, title, type, submitTime, views from article where type = ? and id <> ? ${vis.sql} order by id desc limit 3`,
        params: vis.params
    };
};

exports.addArticle = `insert into article(title, type, description, content, submiter, submitTime,
  modifier, updateTime, user_id, is_public, tags, word_count)
  values(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

exports.updateArticle = `update article set title = ?, type = ?, description = ?, content = ?,
  is_public = ?, modifier = ?, updateTime = ?, tags = ?, word_count = ? where id = ?`;

exports.deleteArticle = 'delete from article where id = ?';

/**
 * 栏目统计（仅公开文章）
 */
exports.getArticleStats = function (type) {
    const typeSql = type && type !== 'all' ? 'and type = ?' : '';
    return {
        sql: `select count(*) as total,
                     max(submitTime) as latestTime,
                     coalesce(sum(views), 0) as totalViews,
                     coalesce(sum(word_count), 0) as wordCount,
                     coalesce(sum(submitTime >= DATE_FORMAT(DATE_SUB(CURDATE(), INTERVAL 7 DAY), '%Y-%m-%d')), 0) as weekCount
              from article where is_public = 1 ${typeSql}`,
        params: typeSql ? [type] : []
    };
};

exports.getLatestArticleOfType = function (type) {
    const typeSql = type && type !== 'all' ? 'and type = ?' : '';
    return {
        sql: `select id, title from article where is_public = 1 ${typeSql} order by id desc limit 1`,
        params: typeSql ? [type] : []
    };
};

exports.getArticleTags = function (type) {
    const typeSql = type && type !== 'all' ? 'and type = ?' : '';
    return {
        sql: `select tags from article where is_public = 1 ${typeSql} and tags is not null and tags <> ''`,
        params: typeSql ? [type] : []
    };
};

/**
 * 简历（单条记录 id=1）
 */
exports.getResume = 'select * from resume where id = 1';
exports.initResume = 'insert into resume(id, schema_json, content_json, version) values(1, ?, ?, 1)';
// upsert：内容未变化时 MySQL 的 update affectedRows 为 0，避免误判为“行不存在”
exports.updateResumeContent = `insert into resume(id, schema_json, content_json, version)
  values(1, '{}', ?, 1)
  on duplicate key update content_json = values(content_json)`;
exports.updateResumeSchema = `insert into resume(id, schema_json, content_json, version)
  values(1, ?, '{}', 1)
  on duplicate key update schema_json = values(schema_json)`;

/**
 * 系统配置
 */
exports.getSystemConfig = 'select * from system_config';
exports.getSystemConfigByKey = 'select * from system_config where config_key = ?';
// upsert：ENCRYPT_KEY 首次生成时库里可能还没有该行
exports.updateSystemConfig = `insert into system_config(config_value, is_secret, description, config_key)
  values(?, ?, ?, ?)
  on duplicate key update config_value = values(config_value),
    is_secret = values(is_secret), description = values(description)`;

/*
    留言墙
*/
exports.buildMessageList = function ({ sort, status = 1 }) {
    const order = sort === 'hot'
        ? 'is_top desc, like_count desc, id desc'
        : 'is_top desc, created_at desc, id desc';
    const where = status === 'all' ? '' : 'where status = ?';
    const filterParams = status === 'all' ? [] : [Number(status)];
    return {
        sql: `select id, nickname, website, content, status, is_top, like_count, reply_content, reply_at,
                     user_id, created_at
              from messages ${where} order by ${order} limit ?, ?`,
        countSql: `select count(*) as total from messages ${where}`,
        filterParams
    };
};

exports.getMessageStats = `select count(*) as total,
       count(distinct nickname) as visitors,
       max(created_at) as lastAt
  from messages where status = 1`;

exports.countRecentMessagesByIp = `select count(*) as c from messages
  where ip_hash = ? and created_at >= DATE_SUB(NOW(), INTERVAL 1 HOUR)`;

exports.addMessage = `insert into messages(nickname, email, website, content, status, user_id, ip_hash, user_agent)
  values(?, ?, ?, ?, ?, ?, ?, ?)`;

exports.findMessageById = 'select * from messages where id = ?';

exports.incrementMessageLike = 'update messages set like_count = like_count + 1 where id = ?';

exports.replyMessage = 'update messages set reply_content = ?, reply_at = NOW() where id = ?';

exports.updateMessageStatus = 'update messages set status = ?, is_top = ? where id = ?';

exports.deleteMessage = 'delete from messages where id = ?';
