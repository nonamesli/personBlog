import React, { useEffect, useState } from 'react';
import { Form, Input, Button, message, Card, Typography, Space, Tag, Switch, Select, Alert, Spin } from 'antd';
import { useHistory, useParams } from 'react-router-dom';
import { EditOutlined, SaveOutlined, RollbackOutlined, CodeOutlined, HeartOutlined } from '@ant-design/icons';
import { Editor, Toolbar } from '@wangeditor/editor-for-react';
import '@wangeditor/editor/dist/css/style.css';
import { getArticleDetail, updateArticle } from 'api/article';
import { ARTICLE_TYPE_OPTIONS, articlePath, normalizeArticleType } from 'constants/article';
import { useAuth } from 'context/AuthContext';
import BreadCrumb from 'components/BreadCrumb';
import PageContainer from 'components/Common/PageContainer';
import ForbiddenState from 'components/Common/ForbiddenState';
import NotFoundState from 'components/Common/NotFoundState';
import './index.scss';

const { TextArea } = Input;
const { Title } = Typography;

const TYPE_ICONS = { tech: <CodeOutlined />, live: <HeartOutlined /> };
const TYPE_COLORS = { tech: '#6366f1', live: '#10b981' };

const toolbarConfig = {
  toolbarKeys: [
    'headerSelect', 'bold', 'italic', 'underline', 'through', '|',
    'color', 'bgColor', '|', 'bulletedList', 'numberedList', '|',
    'justifyLeft', 'justifyCenter', 'justifyRight', '|',
    'insertTable', 'insertLink', '|', 'undo', 'redo', '|', 'fullScreen'
  ]
};

const editorConfig = { placeholder: '开始撰写你的文章...' };

export default function EditArticle () {
  const [form] = Form.useForm();
  const { id } = useParams();
  const history = useHistory();
  const { user, isAdmin } = useAuth();

  const [submitting, setSubmitting] = useState(false);
  const [selectedType, setSelectedType] = useState('tech');
  const [htmlContent, setHtmlContent] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [loading, setLoading] = useState(true);
  const [article, setArticle] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [forbidden, setForbidden] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [editor, setEditor] = useState(null);

  useEffect(() => () => {
    if (editor) {
      editor.destroy();
      setEditor(null);
    }
  }, [editor]);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    getArticleDetail(id)
      .then(res => {
        if (!mounted) return;
        const data = res.data?.[0];
        if (!data) {
          setNotFound(true);
          return;
        }
        const owner = user && Number(data.user_id) === Number(user.id);
        if (!owner && !isAdmin) {
          setForbidden(true);
          return;
        }
        setArticle(data);
        setSelectedType(normalizeArticleType(data.type) || 'tech');
        setIsPublic(data.is_public !== 0);
        setHtmlContent(data.content || '');
        form.setFieldsValue({ title: data.title, description: data.description, tags: data.tags || [] });
      })
      .catch(err => {
        if (!mounted) return;
        if (err.isForbidden) setForbidden(true);
        else if (err.isNotFound) setNotFound(true);
        else setLoadError(err);
      })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, [id, form, user, isAdmin]);

  const handleFinish = async (values) => {
    if (!htmlContent || htmlContent === '<p><br></p>') {
      message.warning('请输入正文内容');
      return;
    }
    setSubmitting(true);
    try {
      await updateArticle({
        id: Number(id),
        title: values.title,
        desc: values.description,
        content: htmlContent,
        type: selectedType,
        tags: values.tags || [],
        is_public: isPublic ? 1 : 0
      });
      message.success('文章更新成功');
      history.push(articlePath({ id, type: selectedType }));
    } catch (err) {
      message.error(err.message || '更新失败');
    } finally {
      setSubmitting(false);
    }
  };

  if (forbidden) {
    return (
      <div className='pb-page'>
        <PageContainer>
          <ForbiddenState title='没有权限编辑该文章' desc='只有文章作者或管理员可以编辑。' loginTo={false} backTo='/tech' />
        </PageContainer>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className='pb-page'>
        <PageContainer>
          <NotFoundState title='文章不存在或已删除' backTo='/tech' backText='返回文章列表' />
        </PageContainer>
      </div>
    );
  }

  if (loading) {
    return <div className='pb-page'><PageContainer><Spin tip='加载中...' /></PageContainer></div>;
  }

  if (loadError) {
    return (
      <div className='pb-page'>
        <PageContainer>
          <Alert type='error' showIcon message='文章加载失败' description={loadError.message} action={<Button onClick={() => window.location.reload()}>重试</Button>} />
        </PageContainer>
      </div>
    );
  }

  const typeOption = ARTICLE_TYPE_OPTIONS.find(item => item.value === selectedType);
  const pathList = [
    { name: '首页', path: '/' },
    { name: typeOption?.label || '文章', path: `/${selectedType}` },
    { name: '编辑文章' }
  ];

  return (
    <div className='pb-page'>
      <PageContainer>
        <BreadCrumb pathList={pathList} />

        <div className='edit-header'>
          <EditOutlined className='header-icon' />
          <Title level={3} className='header-title'>编辑文章</Title>
          <p className='header-sub'>修改文章内容后保存</p>
          {isAdmin && article && Number(article.user_id) !== Number(user?.id) && (
            <Alert
              style={{ marginTop: 16, textAlign: 'left' }}
              message='管理员正在编辑他人文章'
              description={`原作者：${article.submiter || '未知'}。保存后原作者信息保持不变。`}
              type='info'
              showIcon
            />
          )}
        </div>

        <Form form={form} layout='vertical' className='edit-form' onFinish={handleFinish} requiredMark={false}>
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
              <Select mode='tags' placeholder='输入后回车添加' maxTagCount={5} tokenSeparators={[',', '，']} />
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
                <Switch checked={isPublic} onChange={setIsPublic} checkedChildren='公开' unCheckedChildren='非公开' />
                <span className='public-switch-tip'>
                  {isPublic ? '所有人都可以看到这篇文章' : '仅自己可以看到这篇文章'}
                </span>
              </div>
            </Form.Item>

            <div className='form-actions'>
              <Space size={16}>
                <Button
                  type='primary'
                  icon={<SaveOutlined />}
                  htmlType='submit'
                  loading={submitting}
                  className='btn-submit'
                  size='large'
                >
                  保存修改
                </Button>
                <Button icon={<RollbackOutlined />} onClick={() => history.goBack()} size='large' className='btn-reset'>
                  返回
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
