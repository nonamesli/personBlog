// 日期、数字、阅读时长的统一格式化
export function formatDate (value) {
  if (!value) return '';
  const text = String(value);
  const match = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) return `${match[1]}-${match[2]}-${match[3]}`;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return text;
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// 12/12 这种列表日期块
export function formatMonthDay (value) {
  const date = formatDate(value);
  if (!date) return { month: '', day: '--' };
  const [, month, day] = date.split('-');
  return { month: `${Number(month)}月`, day };
}

export function formatNumber (value) {
  const num = Number(value) || 0;
  if (num >= 10000) return `${(num / 10000).toFixed(1).replace(/\.0$/, '')}万`;
  return String(num);
}

export function formatReadingTime (readingTime) {
  const minutes = Number(readingTime) || 0;
  return minutes > 0 ? `约 ${minutes} 分钟` : '';
}

export function formatWordCount (value) {
  const num = Number(value) || 0;
  return num > 0 ? `${formatNumber(num)} 字` : '';
}

export function formatDateTime (value) {
  if (!value) return '';
  const text = String(value).replace('T', ' ');
  return text.slice(0, 16);
}

export function timeAgo (value) {
  if (!value) return '';
  const time = new Date(String(value).replace(' ', 'T')).getTime();
  if (Number.isNaN(time)) return formatDate(value);
  const diff = Date.now() - time;
  if (diff < 60 * 1000) return '刚刚';
  if (diff < 60 * 60 * 1000) return `${Math.floor(diff / 60000)} 分钟前`;
  if (diff < 24 * 60 * 60 * 1000) return `${Math.floor(diff / 3600000)} 小时前`;
  if (diff < 30 * 24 * 60 * 60 * 1000) return `${Math.floor(diff / 86400000)} 天前`;
  return formatDate(value);
}
