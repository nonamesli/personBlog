import React, { useEffect, useRef } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-markup';
import { buildToc, enhanceCodeBlocks } from 'utils/toc';

export default function DetailBody ({ html, onTocChange, bodyRef }) {
  const localRef = useRef(null);
  const ref = bodyRef || localRef;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    enhanceCodeBlocks(node);
    try {
      Prism.highlightAllUnder(node);
    } catch (e) {
      // 高亮失败不影响正文阅读
    }
    if (onTocChange) onTocChange(buildToc(node));
  }, [html, ref, onTocChange]);

  return (
    <div
      className='pb-detail-body'
      ref={ref}
      dangerouslySetInnerHTML={{ __html: html || '' }}
    />
  );
}
