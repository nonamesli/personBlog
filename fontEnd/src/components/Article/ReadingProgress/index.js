import React, { useEffect, useState } from 'react';

export default function ReadingProgress ({ targetRef }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = null;
    const compute = () => {
      frame = null;
      const el = targetRef?.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const height = el.offsetHeight;
      const viewport = window.innerHeight;
      const value = ((window.scrollY - top + 80) / Math.max(height - viewport + 160, 1)) * 100;
      setProgress(Math.min(Math.max(value, 0), 100));
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(compute);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    compute();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [targetRef]);

  return <div className='pb-progress' style={{ width: `${progress}%` }} aria-hidden='true' />;
}
