import React, { useEffect, useState } from 'react';
import { Form, Input, Button, message, Card, Typography, Space, Tag, Switch, Select } from 'antd';
import { useHistory } from 'react-router-dom';
import { EditOutlined, SendOutlined, ClearOutlined, CodeOutlined, HeartOutlined } from '@ant-design/icons';
import { Editor, Toolbar } from '@wangeditor/editor-for-react';
import '@wangeditor/editor/dist/css/style.css';
import { addArticle } from 'api/article';
import { ARTICLE_TYPE_OPTIONS, articlePath } from 'constants/article';
import BreadCrumb from 'components/BreadCrumb';
import PageContainer from 'components/Common/PageContainer';
import './index.scss';

const { TextArea } = Input;
const { Title } = Typography;

const TYPE_ICONS = {
  tech: <CodeOutlined />,
  live: <HeartOutlined />
};

const TYPE_COLORS = {
  tech: '#6366f1',
  live: '#10b981'
};

const pathList = [
  { name: '首页', path: '/' },
  { name: '写文章', path: '/write' }
];

const toolbarConfig = {
  toolbarKeys: [
    'headerSelect', 'bold', 'italic', 'underline', 'through', '|',
    'color', 'bgColor', '|', 'bulletedList', 'numberedList', '|',
    'justifyLeft', 'justifyCenter', 'justifyRight', '|',
    'insertTable', 'insertLink', '|', 'undo', 'redo', '|', 'fullScreen'
  ]
};

const editorConfig = { placeholder: '开始撰写你的文章...' };

export default function AddArticle () {
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);
  const [selectedType, setSelectedType] = useState('tech');
  const [htmlContent, setHtmlContent] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [editor, setEditor] = useState(null);
  const history = useHistory();

  useEffect(() => () => {
    if (editor) {
      editor.destroy();
      setEditor(null);
    }
  }, [editor]);

  const handleFinish = async (values) => {
    if (!htmlContent || htmlContent === '<p><br></p>') {
      message.warning('请输入正文内容');
      return;
    }

    setSubmitting(true);
    try {
      const res = await addArticle({
        title: values.title,
        desc: values.description,
        content: htmlContent,
        type: selectedType,
        tags: values.tags || [],
        is_public: isPublic ? 1 : 0
      });
      message.success('文章发布成功');
      history.push(articlePath({ id: res.data.id, type: selectedType }));
    } catch (err) {
      message.error(err.message || '发布失败');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    form.resetFields();
    setHtmlContent('');
    setSelectedType('tech');
    setIsPublic(true);
    if (editor) editor.clear();
  };

  return (
    <div className='pb-page'>
      <PageContainer>
        <BreadCrumb pathList={pathList} />

        <div className='add-header'>
          <EditOutlined className='header-icon' />
          <Title level={3} className='header-title'>撰写新文章</Title>
          <p className='header-sub'>填写下方表单内容，发布你的新文章</p>
        </div>

        <Form form={form} layout='vertical' className='add-form' onFinish={handleFinish} requiredMark={false}>
          <Card className='form-card' bordered={false}>
            <Form.Item
              name='title'
              label='文章标题'
              rules={[
                { required: true, message: '请输入标题' },
                { max: 200, message: '标题不超过 200 字符' }
              ]}
            >
              <Input size='large' placeholder='请输入文章标题...' showCount maxLength={200} />
            </Form.Item>

            <Form.Item label='文章类型' required>
              <div className='type-select-group'>
                {ARTICLE_TYPE_OPTIONS.map(opt => (
                  <div
                    key={opt.value}
                    className={`type-option ${selectedType === opt.value ? 'type-option--active' : ''}`}
                    onClick={() => setSelectedType(opt.value)}
                    style={{ '--accent-color': TYPE_COLORS[opt.value] }}
                    role='button'
                    tabIndex={0}
                    onKeyDown={e => { if (e.key === 'Enter') setSelectedType(opt.value); }}
                  >
                    <span className='type-option-icon'>{TYPE_ICONS[opt.value]}</span>
                    <span className='type-option-label'>{opt.label}</span>
                  </div>
                ))}
              </div>
            </Form.Item>

            <Form.Item
              name='tags'
              label='标签（最多 5 个）'
              rules={[{
                validator: (_, value) => (
                  !value || value.length <= 5
                    ? Promise.resolve()
                    : Promise.reject(new Error('最多 5 个标签'))
                )
              }]}
            >
              <Select mode='tags' placeholder='输入后回车添加，例如 React、性能优化' maxTagCount={5} tokenSeparators={[',', '，']} />
            </Form.Item>

            <Form.Item name='description' label='文章描述' rules={[{ max: 500, message: '描述不超过 500 字符' }]}>
              <TextArea rows={2} placeholder='简要描述这篇文章的内容...' showCount maxLength={500} />
            </Form.Item>

            <Form.Item label='正文内容' required style={{ marginBottom: 8 }}>
              <div className='rich-editor-wrapper'>
                <Toolbar editor={editor} defaultConfig={toolbarConfig} mode='default' className='rich-toolbar' />
                <Editor
                  defaultConfig={editorConfig}
                  value={htmlContent}
                  onCreated={setEditor}
                  onChange={ed => setHtmlContent(ed.getHtml())}
                  mode='default'
                  className='rich-editor'
                />
              </div>
              <span className='content-hint'>支持富文本格式：标题、加粗、列表、表格、链接等</span>
            </Form.Item>

            <Form.Item label='公开状态' style={{ marginBottom: 16 }}>
              <div className='public-switch-row'>
                <Switch
                  checked={isPublic}
                  onChange={setIsPublic}
                  checkedChildren='公开'
                  unCheckedChildren='非公开'
                />
                <span className='public-switch-tip'>
                  {isPublic ? '所有人都可以看到这篇文章' : '仅自己可以看到这篇文章'}
                </span>
              </div>
            </Form.Item>

            <div className='form-actions'>
              <Space size={16}>
                <Button
                  type='primary'
                  icon={<SendOutlined />}
                  htmlType='submit'
                  loading={submitting}
                  className='btn-submit'
                  size='large'
                >
                  发布文章
                </Button>
                <Button icon={<ClearOutlined />} onClick={handleReset} size='large' className='btn-reset'>
                  重置清空
                </Button>
              </Space>
              <Tag color='#6366f1' className='action-tip'><EditOutlined /> 富文本编辑</Tag>
            </div>
          </Card>
        </Form>
      </PageContainer>
    </div>
  );
}
