import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { message as antMessage } from 'antd';
import { MailOutlined, GithubOutlined } from '@ant-design/icons';
import {
  getMessages,
  postMessage,
  likeMessage,
  replyMessage,
  updateMessageStatus,
  deleteMessage
} from 'api/message';
import { MESSAGE_PAGE_SIZE, MESSAGE_RULES, MESSAGE_FAQ } from 'constants/messages';
import { SITE } from 'constants/site';
import { useAuth } from 'context/AuthContext';
import PageContainer from 'components/Common/PageContainer';
import Widget from 'components/Sidebar/Widget';
import MessageHero from 'components/Message/Hero';
import MessageForm from 'components/Message/Form';
import MessageWall from 'components/Message/Wall';

export default function GuestBook () {
  const { user, isAdmin } = useAuth();
  const [sort, setSort] = useState('new');
  const [list, setList] = useState([]);
  const [total, setTotal] = useState(0);
  const [stats, setStats] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [focusSignal, setFocusSignal] = useState(0);
  const [adminStatus, setAdminStatus] = useState('1');
  const requestIdRef = useRef(0);

  const fetchPage = useCallback((targetPage, append, sortValue, statusValue) => {
    const id = ++requestIdRef.current;
    if (append) setLoadingMore(true);
    else {
      setStatus('loading');
      setError(null);
    }
    return getMessages({
      pageNum: targetPage,
      pageSize: MESSAGE_PAGE_SIZE,
      sort: sortValue,
      status: statusValue
    })
      .then(res => {
        if (id !== requestIdRef.current) return;
        const data = res.data || {};
        const nextList = data.list || [];
        setList(prev => (append ? [...prev, ...nextList] : nextList));
        setTotal(data.total || 0);
        setStats(data.stats || null);
        setPage(targetPage);
        if (!append) setStatus(nextList.length ? 'success' : 'empty');
      })
      .catch(err => {
        if (id !== requestIdRef.current) return;
        if (!append) {
          setError(err);
          setStatus('error');
        } else {
          antMessage.error(err.message || '加载更多失败');
        }
      })
      .finally(() => {
        if (append) setLoadingMore(false);
      });
  }, []);

  useEffect(() => {
    fetchPage(1, false, sort, adminStatus);
  }, [sort, adminStatus, fetchPage]);

  // 退出管理员或切换账号后回到公开列表，避免本地残留非公开数据
  useEffect(() => {
    if (!isAdmin && adminStatus !== '1') setAdminStatus('1');
  }, [isAdmin, adminStatus]);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await postMessage(values);
      const created = res.data || {};
      const optimistic = {
        id: created.id,
        nickname: values.nickname,
        website: values.website || null,
        content: values.content,
        like_count: 0,
        is_top: 0,
        is_author: false,
        liked: false,
        reply: null,
        created_at: created.created_at,
        status: created.status
      };
      const visible = created.status === 1
        || (isAdmin && (adminStatus === 'all' || String(created.status) === adminStatus));
      if (visible) {
        setList(prev => [optimistic, ...prev]);
        setTotal(t => t + 1);
      }
      if (created.status === 1) {
        setStatus('success');
        setStats(prev => prev ? { ...prev, total: prev.total + 1 } : prev);
        antMessage.success('留言已发布');
      } else {
        antMessage.success('留言已提交，等待审核');
      }
      return true;
    } catch (err) {
      setSubmitError(err.isRateLimited ? '提交过于频繁，请稍后再试' : (err.message || '发布失败'));
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = async (item) => {
    if (item.liked) return;
    try {
      const res = await likeMessage(item.id);
      const data = res.data || {};
      setList(prev => prev.map(row => (
        row.id === item.id ? { ...row, like_count: data.like_count, liked: true } : row
      )));
    } catch (err) {
      antMessage.error(err.message || '点赞失败');
    }
  };

  const handleReply = async (id, content) => {
    try {
      const res = await replyMessage(id, content);
      const updated = res.data;
      setList(prev => prev.map(row => (row.id === id ? { ...row, reply: updated.reply } : row)));
      antMessage.success('回复已保存');
    } catch (err) {
      antMessage.error(err.message || '回复失败');
      throw err;
    }
  };

  const handleStatus = async (id, patch) => {
    try {
      const res = await updateMessageStatus(id, patch);
      const updated = res.data;
      const keep = adminStatus === 'all' || String(updated.status) === String(adminStatus);
      if (keep) {
        setList(prev => prev.map(row => (
          row.id === id ? { ...row, status: updated.status, is_top: updated.is_top } : row
        )));
      } else {
        setList(prev => prev.filter(row => row.id !== id));
        setTotal(t => Math.max(t - 1, 0));
      }
      const tips = { 0: '留言已转为待审核', 1: '留言已通过 / 恢复', 2: '留言已隐藏' };
      antMessage.success(tips[updated.status] || '操作成功');
    } catch (err) {
      antMessage.error(err.message || '操作失败');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteMessage(id);
      setList(prev => prev.filter(row => row.id !== id));
      setTotal(t => Math.max(t - 1, 0));
      antMessage.success('留言已删除');
    } catch (err) {
      antMessage.error(err.message || '删除失败');
    }
  };

  return (
    <div className='pb-page'>
      <PageContainer columns='two'>
        <div>
          <MessageHero stats={stats} />
          <MessageForm
            onSubmit={handleSubmit}
            submitting={submitting}
            submitError={submitError}
            defaultNickname={user?.nickname || ''}
            focusSignal={focusSignal}
          />
          <MessageWall
            list={list}
            status={status}
            error={error}
            total={total}
            sort={sort}
            onSortChange={setSort}
            onRetry={() => fetchPage(1, false, sort, adminStatus)}
            admin={isAdmin}
            adminStatus={adminStatus}
            onAdminStatusChange={setAdminStatus}
            onLike={handleLike}
            onReply={handleReply}
            onStatus={handleStatus}
            onDelete={handleDelete}
            hasMore={list.length < total}
            loadingMore={loadingMore}
            onLoadMore={() => fetchPage(page + 1, true, sort, adminStatus)}
            onFocusForm={() => setFocusSignal(v => v + 1)}
          />
        </div>

        <aside className='pb-sidebar'>
          <Widget title='留言须知'>
            <ul className='pb-message-rules'>
              {MESSAGE_RULES.map(rule => <li key={rule}>{rule}</li>)}
            </ul>
          </Widget>

          <Widget title='常见问题'>
            <div className='pb-faq'>
              {MESSAGE_FAQ.map(faq => (
                <div key={faq.q} className='pb-faq__item'>
                  <div className='pb-faq__q'>{faq.q}</div>
                  <div className='pb-faq__a'>{faq.a}</div>
                </div>
              ))}
            </div>
          </Widget>

          <Widget title='直接联系'>
            <div style={{ display: 'grid', gap: 10, fontSize: 13 }}>
              <a href={`mailto:${SITE.email}`} className='pb-article-meta__item'><MailOutlined /> {SITE.email}</a>
              <a href={SITE.github} target='_blank' rel='noreferrer' className='pb-article-meta__item'><GithubOutlined /> GitHub</a>
              <span className='pb-muted'>城市：{SITE.city}</span>
              <Link className='pb-btn pb-btn--sm' to='/concat'>查看简历</Link>
            </div>
          </Widget>
        </aside>
      </PageContainer>
    </div>
  );
}
