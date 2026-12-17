/* 青春的脚步 · 原型公共脚本：图标、头部、页脚、状态演示面板、Toast */
(function () {
    'use strict';

    var ICONS = {
        home: '<path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
        code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
        heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
        message: '<path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 9 9 0 0 1-3.8-.8L3 21l1.8-5.4A8.4 8.4 0 0 1 4 11.5 8.4 8.4 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5z"/>',
        user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a8 8 0 0 1 16 0v1"/>',
        search: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
        pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
        arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
        arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
        arrowUp: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
        calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><line x1="16" y1="3" x2="16" y2="7"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="3" y1="11" x2="21" y2="11"/>',
        clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 16 14"/>',
        eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
        tag: '<path d="M20.6 13.4 12 22l-9-9V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
        mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2 6 12 13 22 6"/>',
        phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/>',
        location: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
        download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
        link: '<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5"/>',
        copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
        chevronDown: '<polyline points="6 9 12 15 18 9"/>',
        chevronRight: '<polyline points="9 18 15 12 9 6"/>',
        lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
        sparkles: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
        send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9"/>',
        thumbsUp: '<path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3z"/><path d="M7 11l4-8a2 2 0 0 1 3 2v4h5a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 17.6 22H7z"/>',
        list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
        book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
        briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
        award: '<circle cx="12" cy="8" r="6"/><polyline points="8.2 13.5 7 22 12 19 17 22 15.8 13.5"/>',
        tool: '<path d="M14.7 6.3a4 4 0 0 0 5 5l-9.4 9.4a2.8 2.8 0 0 1-4-4z"/><path d="M17.5 3.5l3 3"/>',
        quote: '<path d="M7 7h4v6a4 4 0 0 1-4 4H6v-2h1a2 2 0 0 0 2-2H7z"/><path d="M15 7h4v6a4 4 0 0 1-4 4h-1v-2h1a2 2 0 0 0 2-2h-2z"/>',
        check: '<polyline points="20 6 9 17 4 12"/>',
        external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
        menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
        close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
        filter: '<polygon points="22 3 2 3 10 12.5 10 19 14 21 14 12.5"/>',
        github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.8A5.3 5.3 0 0 0 19 4.8 4.9 4.9 0 0 0 18.9 1S17.7.6 15 2.5a13.4 13.4 0 0 0-7 0C5.3.6 4.1 1 4.1 1a4.9 4.9 0 0 0-.1 3.8A5.3 5.3 0 0 0 2.6 8.6c0 5.3 3.2 6.5 6.2 6.8A3.4 3.4 0 0 0 8 18v3.9"/>',
        rss: '<path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/>',
        print: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
        refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.5 15a9 9 0 1 1-2.1-9.4L23 10"/>',
        alert: '<circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
        folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
        zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10"/>',
        layers: '<polygon points="12 2 2 7 12 12 22 7"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
        target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
        star: '<polygon points="12 2 15.1 8.6 22 9.3 17 14.1 18.2 21 12 17.6 5.8 21 7 14.1 2 9.3 8.9 8.6"/>',
        coffee: '<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/>',
        info: '<circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
        reply: '<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>'
    };

    function icon(name, cls) {
        return '<svg class="icon ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
    }
    window.icon = icon;

    // 图标 sprite
    var sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">';
    Object.keys(ICONS).forEach(function (key) {
        sprite += '<symbol id="i-' + key + '" viewBox="0 0 24 24">' + ICONS[key] + '</symbol>';
    });
    sprite += '</svg>';
    document.body.insertAdjacentHTML('afterbegin', sprite);

    var page = document.body.getAttribute('data-page') || 'home';
    var params = new URLSearchParams(window.location.search);
    var type = params.get('type') || 'tech';
    var activeNav = document.body.getAttribute('data-nav') || (page === 'articles' ? type : page);

    var NAV = [
        { key: 'home', label: '首页', href: 'index.html' },
        { key: 'tech', label: '技术', href: 'articles.html?type=tech' },
        { key: 'life', label: '生活', href: 'articles.html?type=life' },
        { key: 'guestbook', label: '留言板', href: 'guestbook.html' },
        { key: 'resume', label: '关于我', href: 'resume.html' }
    ];

    function navHtml(mobile) {
        return NAV.map(function (item) {
            var cls = item.key === activeNav ? ' class="is-active"' : '';
            var arrow = mobile ? icon('chevronRight', 'icon-sm') : '';
            return '<a href="' + item.href + '"' + cls + '>' + item.label + arrow + '</a>';
        }).join('');
    }

    var header = document.getElementById('site-header');
    if (header) {
        header.className = 'site-header';
        header.innerHTML =
            '<div class="container header-inner">' +
                '<a class="brand" href="index.html">' +
                    '<span class="brand-mark">青</span>' +
                    '<span class="brand-text"><strong>青春的脚步</strong><em>FRONT-END NOTES</em></span>' +
                '</a>' +
                '<nav class="main-nav">' + navHtml(false) + '</nav>' +
                '<div class="header-actions">' +
                    '<a class="icon-btn" href="articles.html" aria-label="搜索文章" title="搜索文章">' + icon('search') + '</a>' +
                    '<a class="btn btn-primary btn-sm" href="article-detail.html">' + icon('pen', 'icon-sm') + '写文章</a>' +
                    '<a class="avatar avatar-sm header-avatar" href="#" title="登录 / 注册">青</a>' +
                    '<button class="icon-btn nav-toggle" type="button" aria-label="打开菜单">' + icon('menu') + '</button>' +
                '</div>' +
            '</div>';
        var mobileNav = document.createElement('nav');
        mobileNav.className = 'mobile-nav';
        mobileNav.innerHTML = navHtml(true);
        document.body.appendChild(mobileNav);

        var toggle = header.querySelector('.nav-toggle');
        var closeMobile = function () {
            mobileNav.classList.remove('open');
            toggle.innerHTML = icon('menu');
        };
        toggle.addEventListener('click', function () {
            var open = mobileNav.classList.toggle('open');
            toggle.innerHTML = open ? icon('close') : icon('menu');
        });
        mobileNav.addEventListener('click', function (e) {
            if (e.target.closest('a')) closeMobile();
        });
        window.addEventListener('scroll', function () {
            header.classList.toggle('is-scrolled', window.scrollY > 6);
        }, { passive: true });
    }

    var footer = document.getElementById('site-footer');
    if (footer) {
        footer.className = 'site-footer';
        footer.innerHTML =
            '<div class="container footer-grid">' +
                '<div class="footer-brand">' +
                    '<a class="brand" href="index.html">' +
                        '<span class="brand-mark">青</span>' +
                        '<span class="brand-text"><strong>青春的脚步</strong><em>FRONT-END NOTES</em></span>' +
                    '</a>' +
                    '<p>一个写了九年前端的普通工程师。这里记录技术实践、项目复盘，也收藏生活里值得被记住的小事。</p>' +
                    '<div class="footer-social">' +
                        '<a href="#" title="GitHub">' + icon('github', 'icon-sm') + '</a>' +
                        '<a href="#" title="RSS 订阅（建议新增）">' + icon('rss', 'icon-sm') + '</a>' +
                        '<a href="mailto:18372620459@163.com" title="邮件">' + icon('mail', 'icon-sm') + '</a>' +
                    '</div>' +
                '</div>' +
                '<div class="footer-col"><h4>快速导航</h4>' +
                    '<a href="index.html">首页</a><a href="articles.html?type=tech">技术笔记</a>' +
                    '<a href="articles.html?type=life">生活随笔</a><a href="guestbook.html">留言板</a>' +
                    '<a href="resume.html">个人简历</a>' +
                '</div>' +
                '<div class="footer-col"><h4>内容分类</h4>' +
                    '<a href="articles.html?type=tech">React / 工程化</a>' +
                    '<a href="articles.html?type=tech">Node.js / MySQL</a>' +
                    '<a href="articles.html?type=life">读书笔记</a>' +
                    '<a href="articles.html?type=life">城市漫游</a>' +
                    '<a href="guestbook.html">留言与问答</a>' +
                '</div>' +
                '<div class="footer-sub">' +
                    '<h4 style="color:#f1f5f9;font-size:14px;margin-bottom:10px;">订阅更新</h4>' +
                    '<p>每两周一封，只发新文章与值得读的链接，不打扰。</p>' +
                    '<form class="subscribe-form" data-subscribe>' +
                        '<input type="email" placeholder="you@example.com" aria-label="邮箱地址" required>' +
                        '<button class="btn btn-primary btn-sm" type="submit">订阅</button>' +
                    '</form>' +
                    '<div class="footer-note">订阅功能需新增后端接口，原型中仅演示交互</div>' +
                '</div>' +
            '</div>' +
            '<div class="container footer-bottom">' +
                '<span>© 2026 青春的脚步 · 用 React 17 + Ant Design 4 构建</span>' +
                '<span class="links"><a href="#">关于本站</a><a href="#">RSS</a><a href="#">鄂ICP备00000000号</a></span>' +
            '</div>';

    }

    // 订阅表单（页脚与侧栏共用）
    document.querySelectorAll('[data-subscribe]').forEach(function (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            window.toast('订阅为原型演示：需新增订阅接口');
        });
    });

    // 返回顶部
    var backTop = document.createElement('button');
    backTop.className = 'back-top';
    backTop.type = 'button';
    backTop.setAttribute('aria-label', '返回顶部');
    backTop.innerHTML = icon('arrowUp');
    document.body.appendChild(backTop);
    backTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    window.addEventListener('scroll', function () {
        backTop.classList.toggle('show', window.scrollY > 520);
    }, { passive: true });

    // Toast
    var toastEl = document.createElement('div');
    toastEl.className = 'toast';
    document.body.appendChild(toastEl);
    var toastTimer = null;
    window.toast = function (msg, ok) {
        toastEl.innerHTML = icon(ok === false ? 'alert' : 'check', 'icon-sm') + '<span>' + msg + '</span>';
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
    };

    window.copyText = function (text, successMsg) {
        var done = function () { window.toast(successMsg || '已复制到剪贴板'); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done).catch(fallback);
        } else {
            fallback();
        }
        function fallback() {
            var ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); done(); } catch (err) { window.toast('复制失败，请手动选择'); }
            document.body.removeChild(ta);
        }
    };

    // 滚动入场
    var fadeEls = document.querySelectorAll('.fade-up');
    if ('IntersectionObserver' in window && fadeEls.length) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        fadeEls.forEach(function (el) { io.observe(el); });
    } else {
        fadeEls.forEach(function (el) { el.classList.add('in'); });
    }

    // 原型导航面板
    var PAGES = [
        { key: 'home', label: '首页', href: 'index.html', file: 'index.html' },
        { key: 'articles', label: '文章列表', href: 'articles.html', file: 'articles.html' },
        { key: 'detail', label: '文章详情', href: 'article-detail.html', file: 'article-detail.html' },
        { key: 'guestbook', label: '留言板', href: 'guestbook.html', file: 'guestbook.html' },
        { key: 'resume', label: '个人简历', href: 'resume.html', file: 'resume.html' }
    ];
    var currentFile = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

    var fab = document.createElement('button');
    fab.className = 'proto-fab';
    fab.type = 'button';
    fab.title = '原型导航';
    fab.setAttribute('aria-label', '原型导航');
    fab.innerHTML = icon('layers', 'icon-sm') + '原型导航';
    var panel = document.createElement('aside');
    panel.className = 'proto-panel';
    panel.innerHTML =
        '<h4><span>原型导航 · 青春的脚步</span><button type="button" class="icon-btn" data-proto-close aria-label="关闭" style="width:24px;height:24px;">' + icon('close', 'icon-sm') + '</button></h4>' +
        '<div class="proto-links">' +
            PAGES.map(function (p) {
                return '<a href="' + p.href + '"' + (currentFile === p.file ? ' class="is-current"' : '') + '>' + p.label + '</a>';
            }).join('') +
            '<a href="plan.html"' + (currentFile === 'plan.html' ? ' class="is-current"' : '') + '>优化方案</a>' +
        '</div>' +
        '<h5>页面状态演示</h5>' +
        '<div class="proto-states" id="proto-states"><span style="color:#9ca3af;font-size:11px;">本页无额外状态</span></div>' +
        '<p class="proto-legend"><b>紫色虚线标签</b> = 需新增后端接口或数据结构；其余均基于现有功能演示。阅读量、留言数为示例数据。</p>';
    document.body.appendChild(fab);
    document.body.appendChild(panel);

    fab.addEventListener('click', function () { panel.classList.add('open'); });
    panel.addEventListener('click', function (e) {
        if (e.target.closest('[data-proto-close]')) panel.classList.remove('open');
    });
    document.addEventListener('click', function (e) {
        if (!panel.classList.contains('open')) return;
        if (panel.contains(e.target) || fab.contains(e.target)) return;
        panel.classList.remove('open');
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') panel.classList.remove('open');
    });

    window.addEventListener('load', function () {
        if (!window.PROTO || !window.PROTO.states || !window.PROTO.states.length) return;
        var box = document.getElementById('proto-states');
        box.innerHTML = window.PROTO.states.map(function (s) {
            return '<button type="button" data-state="' + s.key + '">' + s.label + '</button>';
        }).join('');
        var active = window.PROTO.states[0].key;
        box.addEventListener('click', function (e) {
            var btn = e.target.closest('[data-state]');
            if (!btn) return;
            active = btn.getAttribute('data-state');
            box.querySelectorAll('button').forEach(function (b) {
                b.classList.toggle('is-active', b.getAttribute('data-state') === active);
            });
            window.PROTO.set(active);
        });
        var initial = box.querySelector('[data-state="' + active + '"]');
        if (initial) initial.classList.add('is-active');
    });
})();
