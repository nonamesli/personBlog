import React, { useEffect, useRef, useState } from 'react';
import { Form, Input, Button, Alert } from 'antd';
import { MESSAGE_MAX_CONTENT, MESSAGE_MAX_NICKNAME } from 'constants/messages';

const { TextArea } = Input;

export default function MessageForm ({ onSubmit, submitting, submitError, defaultNickname, focusSignal }) {
  const [form] = Form.useForm();
  const [content, setContent] = useState('');
  const boxRef = useRef(null);

  useEffect(() => {
    if (defaultNickname) {
      form.setFieldsValue({ nickname: defaultNickname });
    }
  }, [defaultNickname, form]);

  useEffect(() => {
    if (focusSignal && boxRef.current) {
      boxRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [focusSignal]);

  const handleFinish = async (values) => {
    const ok = await onSubmit(values);
    if (ok) {
      form.resetFields();
      setContent('');
      if (defaultNickname) form.setFieldsValue({ nickname: defaultNickname });
    }
  };

  return (
    <section className='pb-message-form' ref={boxRef}>
      <h2>写一条留言</h2>
      <p className='pb-message-form__hint'>昵称与内容必填；邮箱不会公开，仅用于回复通知。</p>

      {submitError && (
        <Alert
          type='error'
          showIcon
          message={submitError}
          style={{ margin: '14px 0' }}
        />
      )}

      <Form form={form} layout='vertical' onFinish={handleFinish} style={{ marginTop: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
          <Form.Item
            name='nickname'
            label='昵称'
            rules={[
              { required: true, message: '请填写昵称' },
              { max: MESSAGE_MAX_NICKNAME, message: `昵称不能超过 ${MESSAGE_MAX_NICKNAME} 字` }
            ]}
          >
            <Input placeholder='怎么称呼你' maxLength={MESSAGE_MAX_NICKNAME} />
          </Form.Item>
          <Form.Item
            name='email'
            label='邮箱（可选）'
            rules={[{ type: 'email', message: '邮箱格式不正确' }]}
          >
            <Input placeholder='不会公开' maxLength={120} />
          </Form.Item>
          <Form.Item
            name='website'
            label='网站（可选）'
            rules={[{ pattern: /^https?:\/\/.+/i, message: '需以 http:// 或 https:// 开头' }]}
          >
            <Input placeholder='https://example.com' maxLength={200} />
          </Form.Item>
        </div>

        <Form.Item
          name='content'
          label={`留言内容（${content.length}/${MESSAGE_MAX_CONTENT}）`}
          rules={[
            { required: true, message: '请填写留言内容' },
            { max: MESSAGE_MAX_CONTENT, message: `留言不能超过 ${MESSAGE_MAX_CONTENT} 字` }
          ]}
        >
          <TextArea
            rows={4}
            maxLength={MESSAGE_MAX_CONTENT}
            showCount
            onChange={e => setContent(e.target.value)}
            placeholder='想说的话写在这里，技术问题请附上复现步骤～'
          />
        </Form.Item>

        <div className='pb-message-form__actions'>
          <span className='pb-message-form__count'>同一 IP 每小时最多 5 条</span>
          <Button type='primary' htmlType='submit' loading={submitting}>提交留言</Button>
        </div>
      </Form>
    </section>
  );
}
