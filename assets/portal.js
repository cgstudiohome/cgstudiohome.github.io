(function () {
    'use strict';

    function applyTextReplacements(lang) {
        var attr = lang === 'en' ? 'data-en' : 'data-tr';
        document.querySelectorAll('[' + attr + ']').forEach(function (el) {
            var val = el.getAttribute(attr);
            if (val !== null) {
                el.textContent = val;
            }
        });
        var titleEl = document.querySelector('title[' + attr + ']');
        if (titleEl) {
            var tv = titleEl.getAttribute(attr);
            if (tv) document.title = tv;
        }
        var metaDesc = document.getElementById('meta-description');
        if (metaDesc) {
            var mv = metaDesc.getAttribute(attr);
            if (mv) metaDesc.setAttribute('content', mv);
        }
    }

    function updateThemeButtons(theme) {
        var isLight = theme === 'light';
        var lang = document.documentElement.lang === 'en' ? 'en' : 'tr';
        var label = isLight
            ? (lang === 'en' ? 'Switch to dark theme' : 'Koyu temaya geç')
            : (lang === 'en' ? 'Switch to light theme' : 'Açık temaya geç');

        document.querySelectorAll('.theme-toggle-btn').forEach(function (btn) {
            btn.textContent = isLight ? '🌙' : '☀️';
            btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
            btn.setAttribute('aria-label', label);
            btn.setAttribute('title', label);
        });
    }

    window.setPortalTheme = function (theme, persist) {
        var target = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', target);
        updateThemeButtons(target);

        if (persist) {
            try {
                localStorage.setItem('cg_theme', target);
            } catch (e) {}
            if (typeof window.gtag === 'function') {
                window.gtag('event', 'select_theme', { theme: target });
            }
        }
    };

    window.togglePortalTheme = function () {
        var current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        window.setPortalTheme(current === 'light' ? 'dark' : 'light', true);
    };

    window.toggleMobileNav = function (forceClose) {
        var nav = document.querySelector('.navbar');
        if (!nav) return;
        var shouldOpen = forceClose === false ? false : !nav.classList.contains('nav-open');
        nav.classList.toggle('nav-open', shouldOpen);
        var btn = nav.querySelector('.nav-menu-toggle');
        if (btn) {
            btn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
            btn.textContent = shouldOpen ? '✕' : '☰';
        }
    };

    window.setPortalLang = function (lang, persist) {
        var target = lang === 'en' ? 'en' : 'tr';
        document.documentElement.lang = target;
        document.documentElement.setAttribute('data-portal-lang', target);

        var btnTr = document.getElementById('lang-tr');
        var btnEn = document.getElementById('lang-en');
        if (btnTr) btnTr.classList.toggle('active', target === 'tr');
        if (btnEn) btnEn.classList.toggle('active', target === 'en');

        applyTextReplacements(target);
        updateThemeButtons(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

        if (persist) {
            try {
                localStorage.setItem('cg_lang', target);
            } catch (e) {}
            if (typeof window.gtag === 'function') {
                window.gtag('event', 'select_language', { language: target });
            }
        }
    };

    function initPortalTheme() {
        var saved = null;
        try {
            saved = localStorage.getItem('cg_theme');
        } catch (e) {}
        var initial = saved === 'light' ? 'light' : (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
        window.setPortalTheme(initial, false);
    }

    function initPortalLanguage() {
        if (typeof window.switchLang === 'function') {
            return;
        }
        var urlParams = new URLSearchParams(window.location.search);
        var qLang = (urlParams.get('lang') || '').toLowerCase();
        if (qLang === 'tr' || qLang === 'en') {
            window.setPortalLang(qLang, false);
            return;
        }

        var saved = null;
        try {
            saved = localStorage.getItem('cg_lang');
        } catch (e) {}

        if (saved === 'tr' || saved === 'en') {
            window.setPortalLang(saved, false);
            return;
        }

        var navLangs = navigator.languages || [navigator.language || ''];
        var isTurkish = false;
        for (var i = 0; i < navLangs.length; i++) {
            var l = (navLangs[i] || '').toLowerCase();
            if (l.startsWith('tr')) {
                isTurkish = true;
                break;
            }
        }
        window.setPortalLang(isTurkish ? 'tr' : 'en', false);
    }

    function initMobileNavAutoClose() {
        var nav = document.querySelector('.navbar');
        if (!nav) return;
        nav.querySelectorAll('.nav-links a').forEach(function (link) {
            link.addEventListener('click', function () {
                if (nav.classList.contains('nav-open')) {
                    window.toggleMobileNav(false);
                }
            });
        });
    }

    function initAll() {
        initPortalLanguage();
        initPortalTheme();
        initMobileNavAutoClose();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAll);
    } else {
        initAll();
    }
})();
