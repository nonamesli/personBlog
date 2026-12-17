// 回填 article.word_count 与规范化 tags（幂等，可 dry-run）
// 用法：
//   node scripts/backfillArticleMeta.js           # 执行写库
//   node scripts/backfillArticleMeta.js --dry-run # 只打印将产生的变化
require('dotenv').config();
const connection = require('../mysql/connect');
const { calcWordCount, normalizeTags, parseTags } = require('../services/article');

const dryRun = process.argv.includes('--dry-run');

function query (sql, params = []) {
  return new Promise((resolve, reject) => {
    connection.query(sql, params, (err, results) => {
      if (err) reject(err);
      else resolve(results);
    });
  });
}

async function main () {
  const rows = await query('select id, content, tags, word_count from article');
  let updated = 0;

  for (const row of rows) {
    const wordCount = calcWordCount(row.content);
    const normalizedTags = normalizeTags(parseTags(row.tags));
    const currentTags = row.tags || '';
    if (wordCount === Number(row.word_count) && normalizedTags === currentTags) continue;

    updated += 1;
    if (dryRun) {
      console.log(`[dry-run] #${row.id} word_count ${row.word_count} -> ${wordCount}, tags "${currentTags}" -> "${normalizedTags}"`);
    } else {
      await query('update article set word_count = ?, tags = ? where id = ?', [wordCount, normalizedTags, row.id]);
      console.log(`#${row.id} 已更新：word_count=${wordCount}, tags="${normalizedTags}"`);
    }
  }

  console.log(`${dryRun ? '[dry-run] ' : ''}完成，共 ${rows.length} 篇，需更新 ${updated} 篇`);
  connection.end();
}

main().catch(err => {
  console.error('回填失败:', err.message);
  connection.end();
  process.exit(1);
});
