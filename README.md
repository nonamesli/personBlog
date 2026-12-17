# 青春的脚步的博客 🌸

一个基于 **React + Node.js** 的个人博客系统，包含技术札记、生活随笔、留言墙与个人简历。

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | React 17 + Ant Design 4 + SCSS + Webpack 5 |
| 后端 | Node.js + Express 4 |
| 数据库 | MySQL 5.7 / 8.0 |
| 路由 | react-router-dom 5 |

## 项目结构

```
project/
├── fontEnd/                 # 前端项目
│   ├── src/
│   │   ├─ api/              # 按域拆分的请求模块（article/message/resume/auth/ai）
│   │   ├─ components/       # 公共组件、Layout、文章/首页/留言/简历区块
│   │   ├─ constants/        # 文章类型枚举、站点与留言常量
│   │   ├─ context/          # AuthContext / AiAssistantContext
│   │   ├─ hooks/            # useRequest / useMediaQuery / useScrollSpy
│   │   ├─ pages/            # 首页、列表、留言板、简历、写文章等
│   │   ├─ router/routes.js  # 路由配置
│   │   ├─ styles/           # token、公共区块样式、AntD 覆盖
│   │   ├─ utils/            # http（统一错误）、format、toc、resumeSchema
│   │   └─ app.js            # Provider + Router + Layout
│   └── webpack/             # Webpack 5 配置（dev 8099 / prod dist）
│
├── projectServer/           # 后端服务
│   ├─ routes/               # index（文章/简历/AI）、message、user
│   ├─ services/             # article、message 行映射与校验
│   ├─ constants/            # 文章类型唯一枚举
│   ├─ middleware/auth.js    # authMiddleware / optionalAuth / requireAdmin
│   ├─ mysql/                # connect.js、sql.js、schema.sql
│   ├─ scripts/              # initResume.js、backfillArticleMeta.js
│   └─ app.js                # 服务入口（3000）
│
├── fontEnd/test_data.sql    # 可选测试数据（只含 INSERT）
└── README.md
```

## 功能特性

- 首页 7 模块：Hero / 作者名片 / 精选 / 栏目 / 最新 + 侧栏 / AI CTA
- 文章列表：URL 保存筛选（cat/tag/sort/keyword/page）、分页与移动端滚动加载
- 文章详情：目录、阅读进度、代码高亮与复制、相关文章、上下篇、Giscus 评论
- 留言墙：自定义表单、审核态、点赞、排序、管理员回复/置顶/隐藏/删除、IP 限流
- 个人简历：01–06 分区、锚点导航、打印样式、默认数据显式提示
- 统一四态：loading / success / empty / error / forbidden / notFound

## 快速开始

### 环境要求

- Node.js >= 14
- MySQL >= 5.7
- npm

### 1. 安装依赖

```bash
cd fontEnd && npm install
cd ../projectServer && npm install
```

### 2. 配置环境变量

```bash
cd projectServer
cp .env.example .env
# 按需填写 JWT_SECRET、IP_SALT、AI_API_KEY 等
```

数据库连接从 `.env` 的 `DB_HOST / DB_PORT / DB_USER / DB_PASSWORD / DB_NAME` 读取，仓库内不保存明文口令。

### 3. 初始化数据库（顺序固定）

```bash
# 1) 建表 + 条件加列/索引 + 文章类型归一（可重复执行）
mysql -h <host> -u <user> -p <db> < projectServer/mysql/schema.sql

# 2) 可选：导入测试文章（只包含 INSERT）
mysql -h <host> -u <user> -p <db> < fontEnd/test_data.sql

# 3) 回填 word_count / 规范化 tags（幂等，可先 --dry-run）
cd projectServer && node scripts/backfillArticleMeta.js --dry-run
node scripts/backfillArticleMeta.js
```

> `schema.sql` 是唯一权威结构来源；新库执行一次即可建全 `users / article / resume / system_config / messages` 五张表。

### 4. 启动项目

```bash
# 后端（3000）
cd projectServer && npm start

# 前端（8099，/api 代理到 localhost:3000）
cd fontEnd && npm start
```

访问 http://localhost:8099

## 主要接口

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/getArticleList` | GET | 列表，支持 `type=tech\|live\|all`、`tag`、`keyword`、`sort=new\|old\|views`、分页 |
| `/api/getLatestArticles` | GET | 最新文章，可选 `type` |
| `/api/getArticleStats` | GET | 栏目统计（篇数/阅读/字数/最近更新）与标签云 |
| `/api/getArticleDetailById` | GET | 详情，含 `views/tags/readingTime/related/prevArticle/nextArticle` |
| `/api/addArticle` / `/api/updateArticle` | POST | 写入文章（类型只接受 `tech/live`） |
| `/api/messages` | GET/POST | 留言列表与发布 |
| `/api/messages/:id/like` | POST | 点赞（Cookie 去重） |
| `/api/messages/:id/reply` / `/status` | POST | 管理员回复 / 置顶隐藏 |
| `/api/getResume` | GET | 简历 schema + data + updatedAt |

## 开发说明

### 前端页面路由

| 路径 | 说明 |
|------|------|
| `/` | 首页 |
| `/tech` / `/live` | 技术札记 / 生活随笔 |
| `/:pageType/article/:id` | 文章详情 |
| `/guestbook` | 留言墙 |
| `/concat` | 个人简历（`/resume` 重定向到此） |
| `/write` | 写文章（需登录） |
| `/article/edit/:id` | 编辑文章（需登录） |
| `/resume/edit` | 编辑简历（需管理员） |
| `/login` | 登录 / 注册，支持 `?redirect=` |

### 约定

- 文章类型唯一枚举为 `tech` / `live`，旧值 `1/2`、`daily` 由数据库迁移与读时归一兼容。
- 请求层 `utils/http.js` 统一抛 `ApiError`，页面用 `useRequest` + `AsyncBoundary` 渲染六态。
- 除显式可忽略的场景外，禁止 `catch(() => {})`。

## License

MIT
