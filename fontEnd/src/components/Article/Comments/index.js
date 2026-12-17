import React, { useEffect, useRef, useState } from 'react';
import Giscus from '@giscus/react';
import { Button, Skeleton } from 'antd';
import { GISCUS_CONFIG, GISCUS_DISCUSSION_URL } from 'constants/site';

export default function Comments () {  const holderRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const node = holderRef.current;
    if (!node || mounted) return undefined;
    if (!('IntersectionObserver' in window)) {
      setMounted(true);
      return undefined;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries[0]?.isIntersecting) {
        setMounted(true);
        observer.disconnect();
      }
    }, { rootMargin: '300px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return undefined;
    const timer = setTimeout(() => setLoaded(true), 8000);
    const onMessage = (event) => {
      if (event.origin !== 'https://giscus.app') return;
      if (event.data?.giscus) {
        setLoaded(true);
        clearTimeout(timer);
      }
    };
    window.addEventListener('message', onMessage);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('message', onMessage);
    };
  }, [mounted]);

  return (
    <section className='pb-comments' id='comments' ref={holderRef}>
      <h2>评论与讨论</h2>
      <p className='pb-comments__tip'>评论由 Giscus 驱动，需要使用 GitHub 账号登录。</p>
      <div className='pb-comments__box'>
        {!mounted && <Skeleton active avatar paragraph={{ rows: 4 }} />}
        {mounted && !loaded && (
          <div style={{ marginBottom: 10 }}>
            <Skeleton active avatar paragraph={{ rows: 3 }} />
            <Button type='link' href={GISCUS_DISCUSSION_URL} target='_blank'>
              加载较慢？直接在 GitHub 打开讨论
            </Button>
          </div>
        )}
        {mounted && (
          <Giscus
            id='comments'
            repo={GISCUS_CONFIG.repo}
            repoId={GISCUS_CONFIG.repoId}
            category={GISCUS_CONFIG.category}
            categoryId={GISCUS_CONFIG.categoryId}
            mapping={GISCUS_CONFIG.mapping}
            strict={GISCUS_CONFIG.strict}
            reactionsEnabled={GISCUS_CONFIG.reactionsEnabled}
            emitMetadata={GISCUS_CONFIG.emitMetadata}
            inputPosition={GISCUS_CONFIG.inputPosition}
            theme={GISCUS_CONFIG.theme}
            lang={GISCUS_CONFIG.lang}
            loading='lazy'
          />
        )}
      </div>
    </section>
  );
}
