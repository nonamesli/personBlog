import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import AiChat from 'components/AiChat';

const AiAssistantContext = createContext(null);

export function AiAssistantProvider ({ children }) {
  const [visible, setVisible] = useState(false);
  const [question, setQuestion] = useState('');

  const open = useCallback((initialQuestion = '') => {
    setQuestion(initialQuestion);
    setVisible(true);
  }, []);

  const close = useCallback(() => {
    setVisible(false);
    setQuestion('');
  }, []);

  const value = useMemo(() => ({ open, close, visible }), [open, close, visible]);

  return (
    <AiAssistantContext.Provider value={value}>
      {children}
      <AiChat visible={visible} onClose={close} initialQuestion={question} />
    </AiAssistantContext.Provider>
  );
}

export function useAiAssistant () {
  const ctx = useContext(AiAssistantContext);
  if (!ctx) {
    throw new Error('useAiAssistant 必须在 AiAssistantProvider 内使用');
  }
  return ctx;
}
