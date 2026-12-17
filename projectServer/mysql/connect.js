const mysql = require('mysql2');

// 数据库连接全部从环境变量读取，禁止在仓库中保存明文口令。
// 本地开发把配置写到 projectServer/.env（参考 .env.example），由 dotenv 加载。
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'myproject',
  waitForConnections: true,
  connectionLimit: Number(process.env.DB_POOL_SIZE) || 10,
  queueLimit: 0,
  allowPublicKeyRetrieval: true
});

module.exports = pool;
