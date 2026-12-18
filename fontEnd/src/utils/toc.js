// 从已渲染 DOM 提取 h2/h3，生成目录与锚点
export function buildToc (container) {
  if (!container) return [];
  const nodes = Array.from(container.querySelectorAll('h2, h3'));
  return nodes.map((node, index) => {
    const id = `h-${index + 1}`;
    node.id = id;
    return {
      id,
      level: node.tagName === 'H2' ? 2 : 3,
      text: (node.textContent || '').trim()
    };
  }).filter(item => item.text);
}

export function scrollToHeading (id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// 代码块：语言标签 + 复制按钮 + 表格横向滚动容器
export function enhanceCodeBlocks (container) {
  if (!container) return;

  container.querySelectorAll('pre').forEach(pre => {
    if (pre.dataset.enhanced === '1') return;
    pre.dataset.enhanced = '1';

    const code = pre.querySelector('code');
    const className = code?.className || '';
    const match = className.match(/language-([\w-]+)/);
    const language = match ? match[1] : 'code';

    const head = document.createElement('div');
    head.className = 'pb-code-head';
    head.innerHTML = `<span>${language}</span>`;

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'pb-code-copy';
    copyBtn.textContent = '复制';
    copyBtn.setAttribute('aria-label', '复制代码');

    copyBtn.addEventListener('click', () => {
      const text = code ? code.textContent : pre.textContent;
      const done = () => {
        copyBtn.textContent = '已复制';
        setTimeout(() => { copyBtn.textContent = '复制'; }, 1600);
      };
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => {
          fallbackCopy(text);
          done();
        });
      } else {
        fallbackCopy(text);
        done();
      }
    });

    head.appendChild(copyBtn);

    const body = document.createElement('div');
    body.className = 'pb-code-body';
    body.appendChild(code || pre.firstChild);

    pre.innerHTML = '';
    pre.appendChild(head);
    pre.appendChild(body);
  });

  container.querySelectorAll('table').forEach(table => {
    if (table.parentElement?.classList.contains('pb-table-wrap')) return;
    const wrap = document.createElement('div');
    wrap.className = 'pb-table-wrap';
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });
}

function fallbackCopy (text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try { document.execCommand('copy'); } catch (e) { /* 忽略复制失败 */ }
  document.body.removeChild(textarea);
}
