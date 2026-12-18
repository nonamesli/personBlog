import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Tag, Space } from 'antd';
import {
  EditOutlined,
  DeleteOutlined,
  LinkOutlined,
  EyeOutlined,
  ClockCircleOutlined,
  FileTextOutlined
} from '@ant-design/icons';
import { articlePath, normalizeArticleType, TYPE_LABEL } from 'constants/article';
import { formatDate, formatNumber } from 'utils/format';
import BreadCrumb from 'components/BreadCrumb';
import TagList from 'components/Common/TagList';

export default function DetailHeader ({ article, canEdit, isOwner, isAdmin, onDelete, onCopy }) {
  const type = normalizeArticleType(article.type) || 'tech';
  const pathList = [
    { name: '首页', path: '/' },
    { name: TYPE_LABEL[type] || '文章', path: `/${type}` },
    { name: '文章详情' }
  ];

  return (
    <>
      <BreadCrumb pathList={pathList} />
      <header className='pb-detail-header'>
        <div className='pb-detail-header__meta'>
          <span className={`pb-article-card__badge ${type === 'live' ? 'pb-article-card__badge--live' : ''}`}>
            {TYPE_LABEL[type]}
          </span>
          <TagList tags={article.tags} max={5} type={type} clickable />
          <Tag color={article.is_public === 0 ? 'warning' : 'success'}>
            {article.is_public === 0 ? '非公开' : '公开'}
          </Tag>
          <span><ClockCircleOutlined /> 约 {article.readingTime || 1} 分钟</span>
          <span><FileTextOutlined /> {formatNumber(article.word_count)} 字</span>
        </div>

        <h1>{article.title}</h1>
        {article.description && <p className='pb-detail-header__desc'>{article.description}</p>}

        <div className='pb-detail-header__foot'>
          <div className='pb-detail-header__author'>
            <span className='pb-detail-header__avatar' aria-hidden='true'>
              {(article.submiter || '青').slice(0, 1)}
            </span>
            <div>
              <div style={{ color: 'var(--text-1)', fontWeight: 600 }}>
                {article.submiter || '青春的脚步'}
                {isAdmin && !isOwner && <Tag color='blue' style={{ marginLeft: 8 }}>他人文章</Tag>}
                {isOwner && <Tag color='purple' style={{ marginLeft: 8 }}>我的文章</Tag>}
              </div>
              <div>
                发布于 {formatDate(article.submitTime)}
                {article.updateTime ? ` · 更新于 ${formatDate(article.updateTime)}` : ''}
                {' · '}<EyeOutlined /> {formatNumber(article.views)} 阅读
              </div>
            </div>
          </div>

          <div className='pb-detail-header__actions'>
            <Button icon={<LinkOutlined />} onClick={onCopy}>复制链接</Button>
            {canEdit && (
              <Space>
                <Link to={`/article/edit/${article.id}`}>
                  <Button type='primary' icon={<EditOutlined />}>编辑</Button>
                </Link>
                <Button danger icon={<DeleteOutlined />} onClick={onDelete}>删除</Button>
              </Space>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
