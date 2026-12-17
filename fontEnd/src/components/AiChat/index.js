import React, { useEffect, useRef, useState } from 'react';
import { Drawer, Input, Button, Spin, Empty, message, Form, Collapse } from 'antd';
import { SendOutlined, RobotOutlined, UserOutlined, SettingOutlined } from '@ant-design/icons';
import { aiChat, getAiConfig, updateAiConfig } from 'api/ai';
import { useAuth } from 'context/AuthContext';
import './index.scss';

const { Panel } = Collapse;

const WELCOME = {
  role: 'assistant',
  content: '你好，我是博客 AI 助手，可以帮你总结文章、答疑解惑，有什么问题尽管问～'
};

export default function AiChat ({ visible, onClose, initialQuestion }) {
  const { isAdmin, user } = useAuth();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([WELCOME]);
  const [loading, setLoading] = useState(false);
  const [configLoading, setConfigLoading] = useState(false);
  const [configForm] = Form.useForm();
  const messagesEndRef = useRef(null);
  const lastQuestionRef = useRef('');

  useEffect(() => {
    if (visible && isAdmin) loadConfig();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, isAdmin]);

  useEffect(() => {
    if (visible && initialQuestion) {
      setInput(initialQuestion);
      if (lastQuestionRef.current !== initialQuestion) {
        lastQuestionRef.current = initialQuestion;
        send(initialQuestion);
      }
    }
    if (!visible) {
      lastQuestionRef.current = '';
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, initialQuestion]);

  const loadConfig = async () => {
    try {
      const res = await getAiConfig();
      configForm.setFieldsValue(res.data);
    } catch (err) {
      // 配置加载失败不阻塞对话
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const send = async (rawText) => {
    const text = String(rawText || '').trim();
    if (!text || loading) return;

    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setInput('');
    setLoading(true);

    try {
      const history = messages.filter(item => item.role !== 'system');
      const res = await aiChat({ message: text, history });
      setMessages(prev => [...prev, { role: 'assistant', content: res.data }]);
    } catch (err) {
      message.error(err.message || 'AI 回复失败');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  const handleSaveConfig = async (values) => {
    setConfigLoading(true);
    try {
      await updateAiConfig(values);
      message.success('配置已保存');
      loadConfig();
    } catch (err) {
      message.error(err.message || '保存失败');
    } finally {
      setConfigLoading(false);
    }
  };

  return (
    <Drawer
      title={<span className='ai-chat-title'><RobotOutlined /> AI 助手</span>}
      placement='right'
      width={520}
      onClose={onClose}
      visible={visible}
      className='ai-chat-drawer'
    >
      {isAdmin && (
        <Collapse className='ai-config-collapse' ghost>
          <Panel header={<span><SettingOutlined /> AI 配置（仅管理员）</span>} key='config'>
            <Form form={configForm} layout='vertical' onFinish={handleSaveConfig}>
              <Form.Item name='AI_BASE_URL' label='Base URL' rules={[{ required: true }]}>
                <Input placeholder='https://api.siliconflow.cn/v1' />
              </Form.Item>
              <Form.Item name='AI_MODEL' label='Model' rules={[{ required: true }]}>
                <Input placeholder='Qwen/Qwen2.5-7B-Instruct' />
              </Form.Item>
              <Form.Item name='AI_API_KEY' label='API Key'>
                <Input.Password placeholder='留空则保持原配置不变' />
              </Form.Item>
              <Form.Item name='AI_SYSTEM_PROMPT' label='System Prompt'>
                <Input.TextArea rows={4} placeholder='输入 AI 系统提示词' />
              </Form.Item>
              <Button type='primary' htmlType='submit' loading={configLoading} block>保存配置</Button>
            </Form>
          </Panel>
        </Collapse>
      )}

      <div className='ai-chat-messages'>
        {messages.length === 0 ? <Empty description='开始和 AI 对话吧' /> : messages.map((msg, index) => (
          <div key={index} className={`ai-chat-message ${msg.role === 'user' ? 'user' : 'assistant'}`}>
            <div className='ai-chat-avatar'>{msg.role === 'user' ? <UserOutlined /> : <RobotOutlined />}</div>
            <div className='ai-chat-bubble'>
              <div className='ai-chat-content'>{msg.content}</div>
            </div>
          </div>
        ))}
        {loading && (
          <div className='ai-chat-message assistant'>
            <div className='ai-chat-avatar'><RobotOutlined /></div>
            <div className='ai-chat-bubble'><Spin size='small' /></div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className='ai-chat-footer'>
        <Input.TextArea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`输入问题，按 Enter 发送${user?.nickname ? `，${user.nickname}` : ''}`}
          autoSize={{ minRows: 1, maxRows: 4 }}
          disabled={loading}
        />
        <Button
          type='primary'
          icon={<SendOutlined />}
          loading={loading}
          onClick={() => send(input)}
          disabled={!input.trim()}
          aria-label='发送'
        />
      </div>
    </Drawer>
  );
}
