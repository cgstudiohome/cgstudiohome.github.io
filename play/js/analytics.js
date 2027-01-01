// ============================================================================
// Marinext 2100 - Akıllı Oyun İçi Analitik & Uzaktan Yapılandırma (Remote Config)
// Firebase / GA4 Uyumlu Yaşam Boyu Değer (LTV), Elde Tutma (Retention) ve Reklam İzleme Motoru
// ============================================================================

(function(window) {
    'use strict';

    const STORAGE_KEY_EVENTS = 'marinext2100_analytics_events';
    const STORAGE_KEY_STATS = 'marinext2100_analytics_stats';
    const STORAGE_KEY_CLIENT_ID = 'marinext2100_ga4_client_id';
    const REMOTE_CONFIG_URL = 'https://cgstudiohome.com/marinext2100/version.json';
    const FALLBACK_CONFIG_URL = 'https://raw.githubusercontent.com/cgstudiohome/cgstudiohome.github.io/main/marinext2100/version.json';
    const DEFAULT_GA4_MEASUREMENT_ID = 'G-7ER5HLQSNZ';

    // 1. Akıllı Oyun İçi Analitik Motoru
    const MarinextAnalytics = {
        clientId: null,
        sessionId: 'sess_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
        numericSessionId: Math.floor(Date.now() / 1000),
        sessionStartTime: Date.now(),
        _segmentStartTime: Date.now(),
        _isBackgrounded: false,
        _lastSessionEndAt: 0,
        stats: null,

        getOrCreateClientId() {
            try {
                const existing = localStorage.getItem(STORAGE_KEY_CLIENT_ID);
                if (existing && typeof existing === 'string' && existing.trim().length > 0) {
                    return existing.trim();
                }
            } catch (e) {}
            const generated = 'cid_' + Date.now() + '_' + Math.random().toString(36).substring(2, 10);
            try {
                localStorage.setItem(STORAGE_KEY_CLIENT_ID, generated);
            } catch (e) {}
            return generated;
        },

        init() {
            this.clientId = this.getOrCreateClientId();
            this._segmentStartTime = Date.now();
            this._isBackgrounded = false;
            this.loadStats();
            this.trackSessionStart();
            const handleSessionHide = () => this.trackSessionEnd();
            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'hidden') {
                    handleSessionHide();
                } else if (document.visibilityState === 'visible') {
                    this.markSessionResumed();
                }
            });
            window.addEventListener('pagehide', handleSessionHide);
            window.addEventListener('beforeunload', handleSessionHide);
            console.log('[MarinextAnalytics] Başlatıldı. Oturum ID:', this.sessionId, 'Client ID:', this.clientId);
        },

        loadStats() {
            try {
                const raw = localStorage.getItem(STORAGE_KEY_STATS);
                if (raw) {
                    this.stats = JSON.parse(raw);
                }
            } catch (e) {}

            if (!this.stats) {
                this.stats = {
                    firstInstallTime: Date.now(),
                    totalSessions: 0,
                    totalPlaytimeSec: 0,
                    levelsStarted: 0,
                    levelsCompleted: 0,
                    levelsFailed: 0,
                    rewardedAdsWatched: 0,
                    interstitialAdsShown: 0,
                    daysActive: [new Date().toISOString().slice(0, 10)]
                };
            }
        },

        saveStats() {
            try {
                localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(this.stats));
            } catch (e) {}
        },

        getDeviceFormFactor() {
            const tv = window.MarinextTV;
            if (tv && tv.isTvMode) {
                return 'android_tv';
            }
            if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getDeviceFormFactor === 'function') {
                try {
                    const nativeFf = window.MarinextCloudBridge.getDeviceFormFactor();
                    if (nativeFf) return nativeFf;
                } catch (e) {}
            }
            if (tv && typeof tv.getFormFactor === 'function') {
                return tv.getFormFactor();
            }
            if (window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform()) {
                return 'mobile';
            }
            return 'web';
        },

        getInputMode() {
            if (window.MarinextTV && window.MarinextTV.inputMode) {
                return window.MarinextTV.inputMode;
            }
            const hasTouch = ('ontouchstart' in window) || ((navigator && navigator.maxTouchPoints) > 0);
            return hasTouch ? 'touch' : 'keyboard';
        },

        getControllerContext() {
            const tv = window.MarinextTV;
            const g = window.game;
            const formFactor = this.getDeviceFormFactor();
            const inputMode = this.getInputMode();
            const assistMode = (tv && tv.tvRemoteAssistMode) || 'smart_arc';
            const isTvRemoteActive = formFactor === 'android_tv' && (inputMode === 'tv_remote' || inputMode === 'dpad');
            const effectiveAssistMode = isTvRemoteActive ? String(assistMode) : 'off';
            let releaseTrack = 'production';
            if (g && typeof g.getCurrentBuildTrack === 'function') {
                releaseTrack = String(g.getCurrentBuildTrack() || 'production');
                if (releaseTrack === 'production' && g._isPreReleaseBuild) {
                    releaseTrack = 'internal';
                }
            } else {
                try {
                    let natTrack = '';
                    if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getBuildTrack === 'function') {
                        natTrack = String(window.MarinextCloudBridge.getBuildTrack() || '');
                    }
                    const locTrack = localStorage.getItem('marinext_test_track') || '';
                    releaseTrack = natTrack || locTrack || 'production';
                    if (releaseTrack === 'production') {
                        const cachedProd = Number(localStorage.getItem('marinext_last_known_prod_code') || 0);
                        const appCode = Number(window.MARINEXT_APP_VERSION_CODE || 0);
                        if (appCode > 0 && (cachedProd <= 0 || appCode > cachedProd)) {
                            releaseTrack = 'internal';
                        }
                    }
                } catch (e) {}
            }
            const perfTier = (g && g.perfConfig && g.perfConfig.tier) || (g && g.autoPerfTier) || 'balanced';
            const ctx = {
                device_form_factor: formFactor,
                tv_input_mode: inputMode,
                tv_assist_mode: effectiveAssistMode,
                release_track: releaseTrack,
                perf_tier: String(perfTier)
            };
            const isPadInput = inputMode === 'gamepad' || inputMode === 'phone_pad' || inputMode === 'app_pad';
            if (isPadInput && tv && tv.activeGamepadName) {
                ctx.gamepad_name = String(tv.activeGamepadName).slice(0, 64);
            }
            const transportVal = tv && (tv._padTransport || (inputMode === 'tv_remote' ? tv._remoteTransport : ''));
            if ((isPadInput || inputMode === 'tv_remote') && transportVal) {
                ctx.pad_transport = String(transportVal).slice(0, 36);
            }
            return ctx;
        },

        normalizeGa4Params(rawParams) {
            const out = {};
            if (!rawParams || typeof rawParams !== 'object') return out;
            const forceBoolStrings = new Set(['is_troll', 'is_act2', 'in_sub_chamber']);
            for (const [rawKey, rawVal] of Object.entries(rawParams)) {
                if (rawVal === null || rawVal === undefined) continue;
                const safeKey = String(rawKey).replace(/[^a-zA-Z0-9_]/g, '_').slice(0, 40);
                if (!safeKey || !/^[a-zA-Z]/.test(safeKey)) continue;
                const lowerKey = safeKey.toLowerCase();
                if (lowerKey.startsWith('firebase_') || lowerKey.startsWith('google_') || lowerKey.startsWith('ga_')) continue;
                if (safeKey === 'session_id') continue;

                if (forceBoolStrings.has(safeKey)) {
                    const truthy = rawVal === true || rawVal === 1 || rawVal === '1' || rawVal === 'true';
                    out[safeKey] = truthy ? '1' : '0';
                } else if (safeKey === 'level') {
                    const n = Number(rawVal);
                    out[safeKey] = Number.isFinite(n) ? String(Math.floor(n)) : String(rawVal).slice(0, 100);
                } else if (typeof rawVal === 'boolean') {
                    out[safeKey] = rawVal ? '1' : '0';
                } else if (typeof rawVal === 'number') {
                    if (!Number.isFinite(rawVal)) continue;
                    out[safeKey] = safeKey === 'progress_pct'
                        ? Math.max(0, Math.min(100, Math.round(rawVal)))
                        : rawVal;
                } else {
                    const strVal = String(rawVal).trim();
                    if (!strVal) continue;
                    out[safeKey] = strVal.slice(0, 100);
                }
            }
            return out;
        },

        trackSessionStart() {
            this.stats.totalSessions = (this.stats.totalSessions || 0) + 1;
            const todayStr = new Date().toISOString().slice(0, 10);
            if (!this.stats.daysActive.includes(todayStr)) {
                this.stats.daysActive.push(todayStr);
            }
            this.saveStats();

            const installAgeDays = Math.floor((Date.now() - (this.stats.firstInstallTime || Date.now())) / (1000 * 60 * 60 * 24));
            const formFactor = this.getDeviceFormFactor();
            const inputMode = this.getInputMode();

            this.logEvent('session_start', {
                app_session_id: this.sessionId,
                session_number: this.stats.totalSessions,
                install_age_days: installAgeDays,
                retention_day: this.stats.daysActive.length,
                screen_width: window.innerWidth,
                screen_height: window.innerHeight,
                pixel_ratio: window.devicePixelRatio || 1,
                device_form_factor: formFactor,
                tv_input_mode: inputMode
            });

            if (formFactor === 'android_tv') {
                this.logEvent('tv_session_start', {
                    device_form_factor: 'android_tv',
                    tv_input_mode: inputMode,
                    screen_width: window.innerWidth,
                    screen_height: window.innerHeight
                });
            }
        },

        markSessionResumed() {
            if (!this._isBackgrounded) return;
            this._isBackgrounded = false;
            this._segmentStartTime = Date.now();
        },

        trackSessionEnd() {
            if (window.game && (window.game._adActivityShowing || window.game._billingFlowActive || window.game._externalUiActive)) {
                return;
            }
            const now = Date.now();
            if (this._isBackgrounded || (now - (this._lastSessionEndAt || 0) < 1500)) {
                return;
            }
            this._isBackgrounded = true;
            this._lastSessionEndAt = now;
            const segStart = this._segmentStartTime || this.sessionStartTime || now;
            const sessionDurationSec = Math.max(0, Math.round((now - segStart) / 1000));
            this._segmentStartTime = now;
            this.stats.totalPlaytimeSec = (this.stats.totalPlaytimeSec || 0) + sessionDurationSec;
            this.saveStats();

            this.logEvent('session_end', {
                app_session_id: this.sessionId,
                duration_sec: sessionDurationSec,
                total_playtime_sec: this.stats.totalPlaytimeSec
            });
        },

        logEvent(eventName, params = {}) {
            const ctrlCtx = this.getControllerContext();
            const normalizedParams = this.normalizeGa4Params({
                ...ctrlCtx,
                ...params
            });

            const eventPayload = {
                event: eventName,
                timestamp: Date.now(),
                iso_time: new Date().toISOString(),
                params: {
                    ...normalizedParams,
                    app_session_id: this.sessionId
                }
            };

            // 1. Yerel Olay Günlüğüne Ekle (Son 150 olay)
            try {
                let events = [];
                const rawEvents = localStorage.getItem(STORAGE_KEY_EVENTS);
                if (rawEvents) events = JSON.parse(rawEvents);
                events.push(eventPayload);
                if (events.length > 150) events = events.slice(-150);
                localStorage.setItem(STORAGE_KEY_EVENTS, JSON.stringify(events));
            } catch (e) {}

            // 2. İstatistik Sayaçlarını Güncelle
            if (eventName === 'level_start') {
                this.stats.levelsStarted = (this.stats.levelsStarted || 0) + 1;
                this.saveStats();
            } else if (eventName === 'level_complete') {
                this.stats.levelsCompleted = (this.stats.levelsCompleted || 0) + 1;
                this.saveStats();
            } else if (eventName === 'level_fail') {
                this.stats.levelsFailed = (this.stats.levelsFailed || 0) + 1;
                this.saveStats();
            } else if (eventName === 'ad_rewarded_watched') {
                this.stats.rewardedAdsWatched = (this.stats.rewardedAdsWatched || 0) + 1;
                this.saveStats();
            } else if (eventName === 'ad_interstitial_shown') {
                this.stats.interstitialAdsShown = (this.stats.interstitialAdsShown || 0) + 1;
                this.saveStats();
            }

            // 3. Özel DOM Olayı Fırlat
            try {
                window.dispatchEvent(new CustomEvent('marinext:analytics', { detail: eventPayload }));
            } catch (e) {}

            // 4. Native Firebase Analytics (Android) veya Google Analytics 4 (GA4) / Measurement Protocol İletimi
            const hasNativeFirebase = !!(window.MarinextCloudBridge && typeof window.MarinextCloudBridge.logAnalyticsEvent === 'function');
            const ga4EventName = eventName === 'session_start' ? 'app_session_start' :
                                 (eventName === 'session_end' ? 'app_session_end' : eventName);

            if (hasNativeFirebase) {
                // Native FirebaseAnalytics SDK already tracks first_open, session_start, ga_session_id, and user_engagement automatically.
                if (eventName !== 'session_start') {
                    try {
                        window.MarinextCloudBridge.logAnalyticsEvent(
                            ga4EventName,
                            JSON.stringify(normalizedParams)
                        );
                    } catch (e) {}
                }
            } else {
                if (typeof window.gtag === 'function') {
                    try {
                        window.gtag('event', ga4EventName, { ...normalizedParams });
                    } catch (e) {}
                }
            }

            // Geliştirici konsoluna logla
            if (localStorage.getItem('marinext_dev_mode') === '1') {
                console.log(`[Analytics] 📊 ${eventName}`, params);
            }
        },

        setUserProperties(props = {}) {
            try {
                const cleanProps = {};
                Object.keys(props || {}).forEach((k) => {
                    const val = props[k];
                    if (val !== undefined && val !== null) {
                        cleanProps[k] = String(val).slice(0, 36);
                    }
                });
                if (Object.keys(cleanProps).length === 0) return;

                if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.setAnalyticsUserProperty === 'function') {
                    Object.keys(cleanProps).forEach((k) => {
                        try {
                            window.MarinextCloudBridge.setAnalyticsUserProperty(k, cleanProps[k]);
                        } catch (e) {}
                    });
                } else if (typeof window.gtag === 'function') {
                    try {
                        window.gtag('set', 'user_properties', cleanProps);
                    } catch (e) {}
                }
            } catch (e) {}
        },

        getSummary() {
            return {
                ...this.stats,
                currentSessionSec: Math.round((Date.now() - this.sessionStartTime) / 1000)
            };
        }
    };

    // 2. Akıllı Uzaktan Yapılandırma (Remote Config) Motoru
    const MarinextRemoteConfig = {
        config: {
            interstitialEveryNLevels: 2,
            minSecondsBetweenInterstitials: 120,
            skipInterstitialAfterRewardedSeconds: 90,
            doubleCrystalsEvent: false,
            bannerAnnouncement: ""
        },
        lastFetchTime: 0,
        rawVersionData: null,
        rawVersionDataFetchedAt: 0,
        readyPromise: null,

        fetchConfig(force = false) {
            if (force) this.readyPromise = null;
            if (this.readyPromise) return this.readyPromise;
            this.readyPromise = (async () => {
                const urls = [
                    `${REMOTE_CONFIG_URL}?t=${Date.now()}`,
                    `${FALLBACK_CONFIG_URL}?t=${Date.now()}`
                ];
                for (const url of urls) {
                    let timerId = null;
                    try {
                        const controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
                        if (controller) {
                            timerId = setTimeout(() => { try { controller.abort(); } catch (e) {} }, 2200);
                        }
                        const res = await fetch(url, {
                            cache: 'no-store',
                            ...(controller ? { signal: controller.signal } : {})
                        });
                        if (timerId) { clearTimeout(timerId); timerId = null; }
                        if (!res.ok) continue;
                        const data = await res.json();
                        this.rawVersionData = data;
                        this.rawVersionDataFetchedAt = Date.now();
                        try {
                            const prodCode = Number(
                                data && data.channels && data.channels.production !== undefined
                                    ? data.channels.production
                                    : (data && data.versionCode)
                            );
                            if (Number.isFinite(prodCode) && prodCode > 0) {
                                localStorage.setItem('marinext_last_known_prod_code', String(prodCode));
                            }
                        } catch (e) {}
                        if (data && data.remoteConfig) {
                            this.config = { ...this.config, ...data.remoteConfig };
                            console.log('[RemoteConfig] ✅ Canlı parametreler güncellendi:', this.config);

                            // Reklam ayarlarını canlı olarak güncelle
                            if (window.ADMOB_CONFIG) {
                                if (typeof this.config.interstitialEveryNLevels === 'number') {
                                    window.ADMOB_CONFIG.interstitialEveryNLevels = this.config.interstitialEveryNLevels;
                                }
                                if (typeof this.config.minSecondsBetweenInterstitials === 'number') {
                                    window.ADMOB_CONFIG.minSecondsBetweenInterstitials = this.config.minSecondsBetweenInterstitials;
                                }
                                if (typeof this.config.skipInterstitialAfterRewardedSeconds === 'number') {
                                    window.ADMOB_CONFIG.skipInterstitialAfterRewardedSeconds = this.config.skipInterstitialAfterRewardedSeconds;
                                }
                            }

                            // Remote Config olayını tetikle
                            window.dispatchEvent(new CustomEvent('marinext:remoteconfig_updated', { detail: this.config }));
                            this.lastFetchTime = Date.now();
                            return this.config;
                        }
                    } catch (e) {
                        if (timerId) { clearTimeout(timerId); timerId = null; }
                        // sonraki adresi dene
                    }
                }
                console.warn('[RemoteConfig] Uzaktan yapılandırma alınamadı, varsayılanlar devrede.');
                return this.config;
            })();
            return this.readyPromise;
        }
    };

    window.MarinextAnalytics = MarinextAnalytics;
    window.MarinextRemoteConfig = MarinextRemoteConfig;

    // Otomatik Başlat
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            MarinextAnalytics.init();
            MarinextRemoteConfig.fetchConfig();
        });
    } else {
        MarinextAnalytics.init();
        MarinextRemoteConfig.fetchConfig();
    }
})(window);
