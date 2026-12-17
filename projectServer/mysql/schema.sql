-- personBlog 数据库结构（唯一权威来源）
-- 执行方式：mysql -h <host> -u <user> -p <db> < projectServer/mysql/schema.sql
-- 本脚本可重复执行：建表用 IF NOT EXISTS，加列/加索引用存储过程判断后动态执行
-- 注意：DELIMITER 是 mysql 客户端指令；若用 GUI/驱动执行，请去掉 DELIMITER 并逐段执行

-- ---------------------------------------------------------------------------
-- 1) 建表
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(50) NOT NULL COMMENT '登录账号',
  `password` VARCHAR(255) NOT NULL COMMENT '加密后的密码',
  `nickname` VARCHAR(50) DEFAULT NULL COMMENT '昵称/作者名',
  `role` VARCHAR(20) NOT NULL DEFAULT 'user' COMMENT '角色：admin 管理员，user 普通用户',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

CREATE TABLE IF NOT EXISTS `article` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(200) NOT NULL COMMENT '标题',
  `type` VARCHAR(20) NOT NULL DEFAULT 'tech' COMMENT '栏目：tech 技术 / live 生活',
  `description` VARCHAR(500) DEFAULT NULL COMMENT '摘要',
  `content` LONGTEXT COMMENT '富文本正文',
  `submiter` VARCHAR(50) DEFAULT NULL COMMENT '作者昵称快照',
  `submitTime` VARCHAR(20) DEFAULT NULL COMMENT '发布时间 YYYY-MM-DD',
  `modifier` VARCHAR(50) DEFAULT NULL COMMENT '最后修改人',
  `updateTime` VARCHAR(20) DEFAULT NULL COMMENT '最后修改时间 YYYY-MM-DD',
  `user_id` INT DEFAULT NULL COMMENT '作者用户 ID',
  `is_public` TINYINT NOT NULL DEFAULT 1 COMMENT '1 公开 / 0 非公开',
  `tags` VARCHAR(255) DEFAULT NULL COMMENT '标签，英文逗号分隔，最多 5 个',
  `word_count` INT NOT NULL DEFAULT 0 COMMENT '正文字数（去标签）',
  `views` INT NOT NULL DEFAULT 0 COMMENT '阅读量',
  `author` VARCHAR(50) DEFAULT NULL COMMENT '历史字段，保留兼容旧种子数据',
  `time` VARCHAR(20) DEFAULT NULL COMMENT '历史字段，保留兼容旧种子数据',
  PRIMARY KEY (`id`),
  KEY `idx_type_id` (`type`, `id`),
  KEY `idx_type_views` (`type`, `views`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='文章表';

CREATE TABLE IF NOT EXISTS `resume` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `schema_json` JSON NOT NULL COMMENT '简历 JSON Schema 定义',
  `content_json` JSON NOT NULL COMMENT '简历内容数据',
  `version` INT NOT NULL DEFAULT 1 COMMENT '版本号',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='简历表';

CREATE TABLE IF NOT EXISTS `system_config` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `config_key` VARCHAR(50) NOT NULL COMMENT '配置键',
  `config_value` TEXT COMMENT '配置值（敏感项加密）',
  `is_secret` TINYINT NOT NULL DEFAULT 0 COMMENT '是否敏感：1是 0否',
  `description` VARCHAR(255) DEFAULT NULL COMMENT '配置说明',
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_config_key` (`config_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='系统配置表';

CREATE TABLE IF NOT EXISTS `messages` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nickname` VARCHAR(50) NOT NULL COMMENT '昵称',
  `email` VARCHAR(120) DEFAULT NULL COMMENT '邮箱，仅站内使用，永不公开返回',
  `website` VARCHAR(200) DEFAULT NULL COMMENT '个人网站',
  `content` VARCHAR(600) NOT NULL COMMENT '留言内容（业务上限 300 字）',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '0 待审核 / 1 已展示 / 2 已隐藏',
  `is_top` TINYINT NOT NULL DEFAULT 0 COMMENT '是否置顶',
  `like_count` INT NOT NULL DEFAULT 0 COMMENT '点赞数',
  `reply_content` VARCHAR(600) DEFAULT NULL COMMENT '博主回复',
  `reply_at` DATETIME DEFAULT NULL COMMENT '回复时间',
  `user_id` INT DEFAULT NULL COMMENT '登录用户 ID（可空）',
  `ip_hash` CHAR(64) DEFAULT NULL COMMENT 'SHA-256(IP + IP_SALT)，仅用于限流',
  `user_agent` VARCHAR(255) DEFAULT NULL COMMENT '浏览器 UA（排查用）',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_status_top_created` (`status`, `is_top`, `created_at`),
  KEY `idx_status_like` (`status`, `like_count`),
  KEY `idx_ip_created` (`ip_hash`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='留言墙';

-- ---------------------------------------------------------------------------
-- 2) 条件加列（MySQL 5.7/8.0 不支持 ADD COLUMN IF NOT EXISTS）
-- ---------------------------------------------------------------------------
DROP PROCEDURE IF EXISTS `add_column_if_missing`;
DELIMITER $$
CREATE PROCEDURE `add_column_if_missing`(
  IN p_table VARCHAR(64), IN p_column VARCHAR(64), IN p_ddl TEXT
)
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = DATABASE() AND table_name = p_table AND column_name = p_column
  ) THEN
    SET @ddl = CONCAT('ALTER TABLE `', p_table, '` ADD COLUMN ', p_ddl);
    PREPARE stmt FROM @ddl; EXECUTE stmt; DEALLOCATE PREPARE stmt;
  END IF;
END$$
DELIMITER ;

CALL add_column_if_missing('users', 'role', '`role` VARCHAR(20) NOT NULL DEFAULT ''user''');
CALL add_column_if_missing('article', 'title', '`title` VARCHAR(200) NOT NULL DEFAULT ''''');
CALL add_column_if_missing('article', 'type', '`type` VARCHAR(20) NOT NULL DEFAULT ''tech''');
CALL add_column_if_missing('article', 'description', '`description` VARCHAR(500) DEFAULT NULL');
CALL add_column_if_missing('article', 'content', '`content` LONGTEXT');
CALL add_column_if_missing('article', 'submiter', '`submiter` VARCHAR(50) DEFAULT NULL');
CALL add_column_if_missing('article', 'submitTime', '`submitTime` VARCHAR(20) DEFAULT NULL');
CALL add_column_if_missing('article', 'user_id', '`user_id` INT DEFAULT NULL');
CALL add_column_if_missing('article', 'is_public', '`is_public` TINYINT NOT NULL DEFAULT 1');
CALL add_column_if_missing('article', 'modifier', '`modifier` VARCHAR(50) DEFAULT NULL');
CALL add_column_if_missing('article', 'updateTime', '`updateTime` VARCHAR(20) DEFAULT NULL');
CALL add_column_if_missing('article', 'tags', '`tags` VARCHAR(255) DEFAULT NULL');
CALL add_column_if_missing('article', 'word_count', '`word_count` INT NOT NULL DEFAULT 0');
CALL add_column_if_missing('article', 'views', '`views` INT NOT NULL DEFAULT 0');
CALL add_column_if_missing('article', 'author', '`author` VARCHAR(50) DEFAULT NULL');
CALL add_column_if_missing('article', 'time', '`time` VARCHAR(20) DEFAULT NULL');
CALL add_column_if_missing('resume', 'schema_json', '`schema_json` JSON NULL');
CALL add_column_if_missing('resume', 'content_json', '`content_json` JSON NULL');
CALL add_column_if_missing('resume', 'version', '`version` INT NOT NULL DEFAULT 1');
CALL add_column_if_missing('resume', 'created_at', '`created_at` DATETIME DEFAULT CURRENT_TIMESTAMP');
CALL add_column_if_missing('resume', 'updated_at', '`updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP');
DROP PROCEDURE IF EXISTS `add_column_if_missing`;

-- ---------------------------------------------------------------------------
-- 3) 条件加索引
-- ---------------------------------------------------------------------------
DROP PROCEDURE IF EXISTS `add_index_if_missing`;
DELIMITER $$
CREATE PROCEDURE `add_index_if_missing`(
  IN p_table VARCHAR(64), IN p_index VARCHAR(64), IN p_ddl TEXT
)
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.statistics
    WHERE table_schema = DATABASE() AND table_name = p_table AND index_name = p_index
  ) THEN
    SET @ddl = CONCAT('ALTER TABLE `', p_table, '` ADD ', p_ddl);
    PREPARE stmt FROM @ddl; EXECUTE stmt; DEALLOCATE PREPARE stmt;
  END IF;
END$$
DELIMITER ;

CALL add_index_if_missing('article', 'idx_type_id', 'KEY `idx_type_id` (`type`, `id`)');
CALL add_index_if_missing('article', 'idx_type_views', 'KEY `idx_type_views` (`type`, `views`)');
CALL add_index_if_missing('messages', 'idx_status_top_created', 'KEY `idx_status_top_created` (`status`, `is_top`, `created_at`)');
CALL add_index_if_missing('messages', 'idx_status_like', 'KEY `idx_status_like` (`status`, `like_count`)');
CALL add_index_if_missing('messages', 'idx_ip_created', 'KEY `idx_ip_created` (`ip_hash`, `created_at`)');
DROP PROCEDURE IF EXISTS `add_index_if_missing`;

-- ---------------------------------------------------------------------------
-- 4) 类型归一（幂等）
-- ---------------------------------------------------------------------------
-- 先转成可空 VARCHAR，兼容历史 INT 类型与 NULL 值；归一后再收紧为 NOT NULL
ALTER TABLE `article` MODIFY COLUMN `type` VARCHAR(20) NULL COMMENT '栏目：tech 技术 / live 生活';
UPDATE `article` SET `type` = 'tech' WHERE `type` IN ('1', '技术');
UPDATE `article` SET `type` = 'live' WHERE `type` IN ('2', '生活', 'daily', '每日一剂');
UPDATE `article` SET `type` = 'tech' WHERE `type` IS NULL OR `type` NOT IN ('tech', 'live');
ALTER TABLE `article` MODIFY COLUMN `type` VARCHAR(20) NOT NULL DEFAULT 'tech' COMMENT '栏目：tech 技术 / live 生活';

-- 旧文章没有 user_id 时归到 admin
UPDATE `article` SET `user_id` = 1 WHERE `user_id` IS NULL;

-- ---------------------------------------------------------------------------
-- 5) 种子数据
-- ---------------------------------------------------------------------------
-- 默认管理员：admin / 123456
INSERT IGNORE INTO `users` (`username`, `password`, `nickname`, `role`) VALUES
('admin', '$2b$10$E8XhcTayldtTKPI46hyqMeRUgclFLaTB9t.iDpMmTQrl8r0FnqyZ.', '管理员', 'admin');

UPDATE `users` SET `role` = 'admin' WHERE `username` = 'admin';

INSERT IGNORE INTO `system_config` (`config_key`, `config_value`, `is_secret`, `description`) VALUES
('AI_API_KEY', '', 1, 'AI API Key'),
('AI_BASE_URL', 'https://api.siliconflow.cn/v1', 0, 'AI API Base URL'),
('AI_MODEL', 'Qwen/Qwen2.5-7B-Instruct', 0, 'AI 模型名称'),
('AI_SYSTEM_PROMPT', '你是"青春的脚步"博客的 AI 助手。博客作者是一位热爱分享的前端工程师，主要记录技术笔记、生活随笔和开发经验。你可以基于博客内容回答读者关于前端开发、React、Ant Design、Webpack 等方面的问题，语气友好、简洁清晰。', 0, 'AI 系统提示词');
