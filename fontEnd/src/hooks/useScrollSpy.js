import { useEffect, useState } from 'react';

// 目录/简历锚点滚动高亮；enabled=false 时不观察（用于内容尚未渲染）
export default function useScrollSpy (ids, options = {}) {
  const { rootMargin = '-88px 0px -60% 0px', enabled = true } = options;
  const [activeId, setActiveId] = useState(ids[0] || '');

  useEffect(() => {
    if (!enabled || !ids.length || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return undefined;
    }
    const elements = ids
      .map(id => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActiveId(visible[0].target.id);
    }, { rootMargin, threshold: [0, 1] });

    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [ids.join('|'), rootMargin, enabled]);

  return activeId;
}
