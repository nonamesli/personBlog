/* 原型公共脚本：图标 sprite、导航抽屉、标注模式、AI 面板、目录、表单与状态演示 */
(function () {
    'use strict';

    var SPRITE = [
        '<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">',
        '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></symbol>',
        '<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 1.8"/></symbol>',
        '<symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/></symbol>',
        '<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6"/><path d="M4.8 20c.8-3.6 3.6-5.6 7.2-5.6s6.4 2 7.2 5.6"/></symbol>',
        '<symbol id="i-eye" viewBox="0 0 24 24"><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></symbol>',
        '<symbol id="i-tag" viewBox="0 0 24 24"><path d="M20 12.6l-7.4 7.4a2 2 0 0 1-2.8 0L4 14.2V4.5h9.7l6.3 6.3a1.3 1.3 0 0 1 0 1.8z"/><circle cx="8.2" cy="8.2" r="1.2"/></symbol>',
        '<symbol id="i-message" viewBox="0 0 24 24"><path d="M20.5 12.4c0 4-3.8 7.2-8.5 7.2-1 0-2-.15-2.9-.42L4.5 20.5l1.3-3.7c-1-1.25-1.6-2.75-1.6-4.4 0-4 3.8-7.2 8.5-7.2s7.8 3.2 7.8 7.2z"/></symbol>',
        '<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2.4"/><path d="M3.6 7l8.4 6 8.4-6"/></symbol>',
        '<symbol id="i-phone" viewBox="0 0 24 24"><path d="M6.5 3.8h3l1.4 3.6-2 1.4a11.5 11.5 0 0 0 5.5 5.5l1.4-2 3.6 1.4v3c0 1.5-1.2 2.6-2.7 2.4C10.3 18.4 5.6 13.7 4.1 6.5 3.9 5 5 3.8 6.5 3.8z"/></symbol>',
        '<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s6.5-6 6.5-10.4A6.5 6.5 0 0 0 5.5 10.6C5.5 15 12 21 12 21z"/><circle cx="12" cy="10.4" r="2.4"/></symbol>',
        '<symbol id="i-edit" viewBox="0 0 24 24"><path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0 0-3L17 5a2.1 2.1 0 0 0-3 0L3.5 15.5V20z"/><path d="M13.5 6.5l4 4"/></symbol>',
        '<symbol id="i-trash" viewBox="0 0 24 24"><path d="M4.5 6.5h15M9.5 6.5V4.8h5v1.7M6.5 6.5l.9 13.2h9.2l.9-13.2"/><path d="M10 10v6M14 10v6"/></symbol>',
        '<symbol id="i-download" viewBox="0 0 24 24"><path d="M12 3.5v11M7.5 10.5L12 15l4.5-4.5"/><path d="M4.5 18.5v1.2h15v-1.2"/></symbol>',
        '<symbol id="i-share" viewBox="0 0 24 24"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4M8.2 13.2l7.6 4"/></symbol>',
        '<symbol id="i-link" viewBox="0 0 24 24"><path d="M10 13.8a4 4 0 0 0 5.7 0l2.5-2.5a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M14 10.2a4 4 0 0 0-5.7 0L5.8 12.7a4 4 0 0 0 5.7 5.7l1.2-1.2"/></symbol>',
        '<symbol id="i-arrow-right" viewBox="0 0 24 24"><path d="M4.5 12h14M13 6.5l5.5 5.5L13 17.5"/></symbol>',
        '<symbol id="i-arrow-left" viewBox="0 0 24 24"><path d="M19.5 12h-14M11 6.5L5.5 12 11 17.5"/></symbol>',
        '<symbol id="i-arrow-up" viewBox="0 0 24 24"><path d="M12 19.5v-14M6.5 11L12 5.5 17.5 11"/></symbol>',
        '<symbol id="i-chevron-down" viewBox="0 0 24 24"><path d="M6.5 9.5L12 15l5.5-5.5"/></symbol>',
        '<symbol id="i-chevron-right" viewBox="0 0 24 24"><path d="M9.5 6l6 6-6 6"/></symbol>',
        '<symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 6.5"/></symbol>',
        '<symbol id="i-code" viewBox="0 0 24 24"><path d="M8.5 8L4 12l4.5 4M15.5 8L20 12l-4.5 4M13.5 5l-3 14"/></symbol>',
        '<symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-9.6A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 7.5 3c0 5-7.5 9.6-7.5 9.6z"/></symbol>',
        '<symbol id="i-sparkles" viewBox="0 0 24 24"><path d="M12 3.5l1.7 4.5 4.5 1.7-4.5 1.7L12 15.9l-1.7-4.5L5.8 9.7l4.5-1.7L12 3.5z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z"/></symbol>',
        '<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>',
        '<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>',
        '<symbol id="i-book" viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15.5H6.5A2.5 2.5 0 0 0 4 21V5.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H19"/></symbol>',
        '<symbol id="i-folder" viewBox="0 0 24 24"><path d="M3.5 7.5A2 2 0 0 1 5.5 5.5h3.7l2 2.3h7.3a2 2 0 0 1 2 2v7.7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-10z"/></symbol>',
        '<symbol id="i-external" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-8.5 8.5"/><path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/></symbol>',
        '<symbol id="i-github" viewBox="0 0 24 24"><path d="M9 19.5c-4 1.2-4-2.1-5.6-2.6m11.2 5v-3.4c0-1 .1-1.4-.5-2 2.2-.24 4.4-1.1 4.4-4.9a3.8 3.8 0 0 0-1-2.6 3.5 3.5 0 0 0-.1-2.6s-.9-.3-2.9 1.1a10 10 0 0 0-5 0C7.6 5.1 6.7 5.4 6.7 5.4a3.5 3.5 0 0 0-.1 2.6 3.8 3.8 0 0 0-1 2.6c0 3.8 2.2 4.6 4.4 4.9-.6.6-.6 1.2-.5 2v3.4"/></symbol>',
        '<symbol id="i-rss" viewBox="0 0 24 24"><path d="M5 5a14 14 0 0 1 14 14M5 10.5a8.5 8.5 0 0 1 8.5 8.5"/><circle cx="6" cy="18" r="1.4"/></symbol>',
        '<symbol id="i-send" viewBox="0 0 24 24"><path d="M21 3.5L10.5 14M21 3.5l-6.6 17-3.9-6.5L3.5 10 21 3.5z"/></symbol>',
        '<symbol id="i-thumb" viewBox="0 0 24 24"><path d="M7.5 20.5v-9l3.4-6.2a1.6 1.6 0 0 1 2.9 1.1l-.7 4.1h4.6a2 2 0 0 1 2 2.4l-1.1 5.6a2 2 0 0 1-2 1.6H7.5z"/><path d="M7.5 11.5h-3v9h3"/></symbol>',
        '<symbol id="i-pin-fill" viewBox="0 0 24 24"><path d="M9 3.5h6l-.8 5.2 3 3.3H6.8l3-3.3L9 3.5z"/><path d="M12 12v8.5"/></symbol>',
        '<symbol id="i-alert" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.4v.1"/></symbol>',
        '<symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.7v.1"/></symbol>',
        '<symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v4.5h-4.5"/></symbol>',
        '<symbol id="i-lock" viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="9.5" rx="2.2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></symbol>',
        '<symbol id="i-file" viewBox="0 0 24 24"><path d="M13.5 3.5H6.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V9.5l-6-6z"/><path d="M13.5 3.5v6h6M8.5 13h7M8.5 16.5h4.5"/></symbol>',
        '<symbol id="i-copy" viewBox="0 0 24 24"><rect x="8.5" y="8.5" width="11" height="11" rx="1.8"/><path d="M15.5 5.5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2V14"/></symbol>',
        '</svg>'
    ].join('');

    function icon(name, cls) {
        return '<svg class="icon ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
    }

    document.body.insertAdjacentHTML('afterbegin', SPRITE);

    /* ---------- 移动端抽屉 ---------- */
    var mask = document.querySelector('.drawer-mask');
    var drawer = document.querySelector('.drawer');
    var menuBtn = document.querySelector('.mobile-menu-btn');
    var closeBtn = document.querySelector('.drawer__close');

    function toggleDrawer(open) {
        if (!drawer) return;
        drawer.classList.toggle('is-open', open);
        mask.classList.toggle('is-open', open);
        document.body.style.overflow = open ? 'hidden' : '';
    }

    if (menuBtn) menuBtn.addEventListener('click', function () { toggleDrawer(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { toggleDrawer(false); });
    if (mask) mask.addEventListener('click', function () { toggleDrawer(false); });

    /* ---------- 回到顶部 ---------- */
    var backtop = document.querySelector('.backtop');
    if (backtop) {
        backtop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
        window.addEventListener('scroll', function () {
            backtop.classList.toggle('is-visible', window.scrollY > 420);
        }, { passive: true });
    }

    /* ---------- Toast ---------- */
    var toastWrap = document.createElement('div');
    toastWrap.className = 'toast-wrap';
    document.body.appendChild(toastWrap);

    window.toast = function (msg) {
        var el = document.createElement('div');
        el.className = 'toast';
        el.innerHTML = icon('check') + '<span>' + msg + '</span>';
        toastWrap.appendChild(el);
        setTimeout(function () {
            el.style.opacity = '0';
            el.style.transition = 'opacity .2s';
            setTimeout(function () { el.remove(); }, 220);
        }, 2000);
    };

    /* ---------- 原型标注模式 ---------- */
    var annoBtn = document.querySelector('.anno-toggle');
    if (annoBtn) {
        annoBtn.addEventListener('click', function () {
            var on = document.body.classList.toggle('anno-on');
            annoBtn.classList.toggle('is-on', on);
            annoBtn.querySelector('span').textContent = on ? '关闭标注' : '原型标注';
            if (on) window.toast('标注已开启：把鼠标移到虚线框上查看说明');
        });
    }

    /* ---------- AI 助手面板 ---------- */
    var aiFab = document.querySelector('.ai-fab');
    var aiPanel = document.querySelector('.ai-panel');
    if (aiFab && aiPanel) {
        aiFab.addEventListener('click', function () {
            aiPanel.classList.toggle('is-open');
            aiFab.setAttribute('aria-expanded', aiPanel.classList.contains('is-open'));
        });
        var closeAi = aiPanel.querySelector('.ai-panel__close');
        if (closeAi) closeAi.addEventListener('click', function () { aiPanel.classList.remove('is-open'); });

        var aiBody = aiPanel.querySelector('.ai-panel__body');
        var answers = {
            '博客主要写什么？': '这里主要分两个栏目：技术笔记记录 React、Webpack、Node.js 与服务端实践；生活随笔记录读书、骑行和日常思考。目前已更新 48 篇。',
            '推荐几篇入门文章？': '可以从《React 18 并发渲染实战笔记》开始，再读《Webpack 5 构建提效：从 92s 到 19s》，最后看《Ant Design 表单在复杂业务里的组织方式》，三篇覆盖了组件、工程化与业务建模。',
            '作者现在可以约面试吗？': '作者是 9 年前端，目前在看武汉 / 远程的机会。可以在「个人简历」页查看完整经历，或直接发邮件到 18372620459@163.com。'
        };

        aiPanel.querySelectorAll('.ai-suggest button').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var q = btn.textContent.trim();
                var userMsg = document.createElement('div');
                userMsg.className = 'ai-msg ai-msg--user';
                userMsg.textContent = q;
                aiBody.appendChild(userMsg);
                var typing = document.createElement('div');
                typing.className = 'ai-msg ai-msg--bot';
                typing.textContent = '正在思考…';
                aiBody.appendChild(typing);
                aiBody.scrollTop = aiBody.scrollHeight;
                setTimeout(function () {
                    typing.textContent = answers[q] || '这个问题我还在学习中，可以到留言板留下问题，作者会尽快回复。';
                    aiBody.scrollTop = aiBody.scrollHeight;
                }, 700);
            });
        });

        var aiSend = aiPanel.querySelector('.ai-panel__foot .btn');
        var aiInput = aiPanel.querySelector('.ai-panel__foot .input');
        if (aiSend && aiInput) {
            aiSend.addEventListener('click', function () {
                if (!aiInput.value.trim()) return;
                var msg = document.createElement('div');
                msg.className = 'ai-msg ai-msg--user';
                msg.textContent = aiInput.value.trim();
                aiBody.appendChild(msg);
                var reply = document.createElement('div');
                reply.className = 'ai-msg ai-msg--bot';
                reply.textContent = '这是原型演示，接入 /api/ai/chat 后会返回真实回答。当前可直接体验右侧预置问题的交互。';
                aiBody.appendChild(reply);
                aiBody.scrollTop = aiBody.scrollHeight;
                aiInput.value = '';
            });
        }
    }

    /* ---------- 代码复制 ---------- */
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var block = btn.closest('.code-block');
            var text = block ? block.querySelector('code').innerText : '';
            if (navigator.clipboard) navigator.clipboard.writeText(text).catch(function () { });
            var label = btn.querySelector('span');
            if (label) {
                var old = label.textContent;
                label.textContent = '已复制';
                setTimeout(function () { label.textContent = old; }, 1600);
            }
        });
    });

    /* ---------- 详情页：阅读进度 + 目录高亮 ---------- */
    var progress = document.querySelector('.reading-progress span');
    var article = document.querySelector('.article-body');
    if (progress && article) {
        window.addEventListener('scroll', function () {
            var rect = article.getBoundingClientRect();
            var total = rect.height - window.innerHeight * 0.4;
            var passed = -rect.top + window.innerHeight * 0.3;
            var pct = Math.min(100, Math.max(0, (passed / total) * 100));
            progress.style.width = pct + '%';
        }, { passive: true });
    }

    var tocLinks = document.querySelectorAll('.toc a');
    if (tocLinks.length) {
        var targets = [];
        tocLinks.forEach(function (a) {
            var el = document.querySelector(a.getAttribute('href'));
            if (el) targets.push({ el: el, link: a });
        });
        window.addEventListener('scroll', function () {
            var current = targets[0];
            targets.forEach(function (t) {
                if (t.el.getBoundingClientRect().top <= 140) current = t;
            });
            tocLinks.forEach(function (a) { a.classList.remove('active'); });
            if (current) current.link.classList.add('active');
        }, { passive: true });
    }

    /* ---------- 列表页：状态演示 / 筛选 / 排序 ---------- */
    var stateButtons = document.querySelectorAll('[data-state-btn]');
    stateButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            stateButtons.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            document.body.setAttribute('data-list-state', btn.getAttribute('data-state-btn'));
            window.scrollTo({ top: 220, behavior: 'smooth' });
        });
    });

    var list = document.querySelector('[data-article-list]');
    var filterChips = document.querySelectorAll('[data-filter]');
    var sortSelect = document.querySelector('[data-sort]');
    var countEl = document.querySelector('[data-visible-count]');

    function applyList() {
        if (!list) return;
        var activeChip = document.querySelector('[data-filter].active');
        var filter = activeChip ? activeChip.getAttribute('data-filter') : 'all';
        var tab = document.querySelector('.tab.active');
        var cat = tab ? tab.getAttribute('data-cat') : 'all';
        var cards = Array.prototype.slice.call(list.querySelectorAll('.article-card'));
        var visible = 0;

        cards.forEach(function (card) {
            var tags = (card.getAttribute('data-tags') || '').split(',');
            var cardCat = card.getAttribute('data-cat');
            var okTag = filter === 'all' || tags.indexOf(filter) > -1;
            var okCat = cat === 'all' || cardCat === cat;
            var show = okTag && okCat;
            card.style.display = show ? '' : 'none';
            if (show) visible++;
        });

        if (countEl) countEl.textContent = visible;

        var sort = sortSelect ? sortSelect.value : 'new';
        if (sort !== 'default') {
            var sorted = cards.slice().sort(function (a, b) {
                if (sort === 'views') return Number(b.dataset.views) - Number(a.dataset.views);
                if (sort === 'old') return a.dataset.date.localeCompare(b.dataset.date);
                return b.dataset.date.localeCompare(a.dataset.date);
            });
            sorted.forEach(function (c) { list.appendChild(c); });
        }
    }

    filterChips.forEach(function (chip) {
        chip.addEventListener('click', function () {
            filterChips.forEach(function (c) { c.classList.remove('active'); });
            chip.classList.add('active');
            applyList();
        });
    });

    if (sortSelect) sortSelect.addEventListener('change', applyList);

    document.querySelectorAll('.tab[data-cat]').forEach(function (tab) {
        tab.addEventListener('click', function () {
            document.querySelectorAll('.tab[data-cat]').forEach(function (t) { t.classList.remove('active'); });
            tab.classList.add('active');
            applyList();
        });
    });

    if (list) applyList();

    /* ---------- 留言板 ---------- */
    var msgForm = document.querySelector('[data-message-form]');
    if (msgForm) {
        var textarea = msgForm.querySelector('textarea');
        var counter = msgForm.querySelector('[data-counter]');
        var nickname = msgForm.querySelector('[name="nickname"]');
        var submitBtn = msgForm.querySelector('button[type="submit"]');
        var msgList = document.querySelector('[data-message-list]');

        if (textarea && counter) {
            textarea.addEventListener('input', function () {
                counter.textContent = textarea.value.length + ' / 300';
                counter.classList.toggle('is-over', textarea.value.length > 300);
            });
        }

        msgForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var ok = true;

            [nickname, textarea].forEach(function (field) {
                var wrap = field.closest('.field');
                var invalid = !field.value.trim();
                if (field === textarea && textarea.value.length > 300) invalid = true;
                wrap.classList.toggle('has-error', invalid);
                if (invalid) ok = false;
            });

            if (!ok) return;

            var empty = msgList.querySelector('.empty');
            if (empty) empty.remove();

            var item = document.createElement('article');
            item.className = 'msg-card';
            item.innerHTML =
                '<div class="msg-card__side"><span class="avatar">' + nickname.value.trim().slice(0, 1).toUpperCase() + '</span></div>' +
                '<div class="msg-card__body">' +
                '<div class="msg-card__head"><strong>' + nickname.value.trim() + '</strong>' +
                '<span class="tag tag--success">刚刚</span>' +
                '<span class="msg-card__time">刚刚 · 来自本站</span></div>' +
                '<p class="msg-card__text">' + textarea.value.trim().replace(/</g, '&lt;') + '</p>' +
                '<div class="msg-card__actions"><button class="btn btn--text btn--sm"><svg class="icon icon--sm"><use href="#i-thumb"></use></svg> 0</button>' +
                '<button class="btn btn--text btn--sm">回复</button></div></div>';
            msgList.insertBefore(item, msgList.firstChild);

            msgForm.reset();
            if (counter) counter.textContent = '0 / 300';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '已提交，等待审核 <svg class="icon icon--sm"><use href="#i-check"></use></svg>';
                setTimeout(function () {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '提交留言 <svg class="icon icon--sm"><use href="#i-send"></use></svg>';
                }, 2400);
            }
            window.toast('留言已提交，审核通过后会展示在留言墙');
        });

        /* 点赞 */
        document.addEventListener('click', function (e) {
            var likeBtn = e.target.closest('[data-like]');
            if (!likeBtn) return;
            var liked = likeBtn.classList.toggle('is-liked');
            var num = Number(likeBtn.getAttribute('data-like'));
            likeBtn.setAttribute('data-like', liked ? num + 1 : num - 1);
            likeBtn.querySelector('span').textContent = liked ? num + 1 : num;
            if (liked) likeBtn.style.color = 'var(--pink)';
            else likeBtn.style.color = '';
        });

        /* 排序 */
        document.querySelectorAll('[data-msg-sort]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                document.querySelectorAll('[data-msg-sort]').forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');
                window.toast(btn.getAttribute('data-msg-sort') === 'hot' ? '已按热度排序（原型演示）' : '已按最新排序');
            });
        });
    }

    /* ---------- 简历页打印 ---------- */
    var printBtn = document.querySelector('[data-print]');
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

    /* ---------- 通用占位行为 ---------- */
    document.querySelectorAll('[data-demo]').forEach(function (el) {
        el.addEventListener('click', function (e) {
            if (el.tagName === 'A' || el.tagName === 'FORM') e.preventDefault();
            window.toast(el.getAttribute('data-demo'));
        });
    });

    document.querySelectorAll('form[data-demo]').forEach(function (form) {
        form.addEventListener('submit', function (e) { e.preventDefault(); });
    });
})();
