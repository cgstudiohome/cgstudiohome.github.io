// ============================================================================
// Marinext 2100 - Android TV D-Pad Focus Engine, Native Bridge & Gamepad API
// Google Play TV App Quality & Mi Box Android 9 (API 28+) Compatible
// ============================================================================
(function (window, document) {
    "use strict";

    const GAMEPAD_BUTTON_IDS = ["BUTTON_A", "BUTTON_B", "BUTTON_X", "BUTTON_Y", "BUTTON_L1", "BUTTON_R1", "BUTTON_L2", "BUTTON_R2"];
    const GAMEPAD_HTML5_INDEX = { BUTTON_A: 0, BUTTON_B: 1, BUTTON_X: 2, BUTTON_Y: 3, BUTTON_L1: 4, BUTTON_R1: 5, BUTTON_L2: 6, BUTTON_R2: 7 };
    const GAMEPAD_BUTTON_LABELS = { BUTTON_A: "A", BUTTON_B: "B", BUTTON_X: "X", BUTTON_Y: "Y", BUTTON_L1: "L1", BUTTON_R1: "R1", BUTTON_L2: "L2", BUTTON_R2: "R2" };
    const GAMEPAD_ACTION_KEYS = ["jump", "fire", "dash", "slam", "slow"];
    const DEFAULT_GAMEPAD_MAP = { jump: "BUTTON_A", fire: "BUTTON_X", dash: "BUTTON_B", slam: "BUTTON_L1", slow: "BUTTON_Y" };
    const GAMEPAD_CUSTOM_STORAGE_KEY = "marinext_gamepad_custom_map_v1";
    const TV_REMOTE_TYPE_STORAGE_KEY = "marinext_tv_remote_type_v1";
    const TV_REMOTE_TUNING = {
        irMaxMs: 210,
        btHoldMs: 380,
        irPulseChainGapMs: 360,
        irRunChainGapMs: 320,
        irBridgeMaxMs: 140,
        irBridgeSlipperyMs: 65,
        dirHoldRunMs: 160,
        jumpWinIdleMs: 240,
        jumpWinRunMs: 520,
        jumpRunVxMin: 1.25,
        jumpThumbTransferMs: 280,
        groundArcMaxMs: 560,
        airDoubleJumpVxMin: 0.90,
        airExtendMs: 520,
        landingVy: 3.8,
        landingDistPx: 110,
        descentAirFriction: 0.80,
        crumbleGraceFrames: 22
    };

    function checkSolidList(arr, pCenterX, pyBot, distPx) {
        if (!Array.isArray(arr)) return false;
        const limit = distPx || TV_REMOTE_TUNING.landingDistPx;
        for (let i = 0; i < arr.length; i++) {
            const s = arr[i];
            if (!s || s.broken || s.state === "gone") continue;
            const margin = Math.min(14, s.w * 0.25);
            if (pCenterX >= (s.x + margin) && pCenterX <= (s.x + s.w - margin) && s.y >= pyBot - 2 && s.y <= pyBot + limit) {
                return true;
            }
        }
        return false;
    }

    const FOCUS_SELECTOR = [
        "button:not([disabled]):not(.hidden)",
        "a[href]:not(.hidden)",
        'input:not([type="hidden"]):not([type="file"]):not([disabled])',
        "textarea:not([disabled])",
        "select:not([disabled])",
        ".map-node",
        ".lang-option-card",
        ".avatar-option-card",
        "#map-goldcoin-pill",
        "#map-emerald-pill",
        "#map-crystal-pill",
        ".rate-star-icon"
    ].join(", ");

    const MarinextTV = {
        isTvMode: false,
        inputMode: "touch", // "touch" | "keyboard" | "tv_remote" | "gamepad" | "phone_pad" | "app_pad"
        tvRemoteAssistMode: "smart_arc", // "smart_arc" | "auto_run" | "classic"
        tvRemoteTypeOverride: "auto", // "auto" | "bt" | "ir"
        gamepadAbSwapMode: "auto", // "auto" | "on" | "off"
        focusedEl: null,
        _initialized: false,
        _activeContainerId: "",
        _exitArmTime: 0,
        _lastGamepadConnLogged: "",
        activeGamepadName: "",
        _lastNativeGamepadName: "",
        _nativeGamepadConnected: false,
        _padTransport: "",
        _lastNativeGamepadAt: 0,
        _pendingPassiveGamepadName: "",
        _remoteLastDir: 0,
        _remoteLastDirAt: 0,
        _remoteLastDirHoldMs: 0,
        _remoteDirDownAt: Object.create(null),
        _remotePulseSamples: [],
        _remoteConsecShortPulses: 0,
        _remoteSustainedHoldSeen: false,
        _detectedRemoteTransport: "",
        _detectedBtLocked: false,
        _detectedIrLocked: false,
        _btHardwareLocked: false,
        _irHardwareLocked: false,
        _remoteLastPulseDir: 0,
        _remoteLastPulseUpAt: 0,
        _remoteTransport: "",
        _remoteTransportLogged: false,
        _rawRemoteLeft: false,
        _rawRemoteRight: false,
        _irRunChainDir: 0,
        _irRunChainCount: 0,
        _irRunChainAt: 0,
        _irBridgeDir: 0,
        _irBridgeUntil: 0,
        _irPrevOnGround: true,
        _dpadUpDownAt: 0,
        _lastJumpPressDurMs: 0,
        _remoteAirAssistDir: 0,
        _remoteAirAssistUntil: 0,
        _remoteAirAssistStartedAt: 0,
        _remoteAirAssistLaunched: false,
        _autoRunDir: 0,
        _phonePadActive: false,
        _phonePadState: { left: false, right: false, jump: false },
        _inputIgnoreUntil: 0,
        _menuInputIgnoreUntil: 0,
        _lastReportedGameplay: null,

        // Native Android Key/Axis state (for Mi Box remotes & Android gamepads)
        _nativeKeys: Object.create(null),
        _rawNativeKeys: Object.create(null),
        _rawToLogicalKey: Object.create(null),
        _customGamepadMap: null,
        _remapCaptureAction: "",
        _remapCaptureCb: null,
        _remapCaptureTimer: 0,
        _gpRawPrev: [false, false, false, false, false, false, false, false],
        _activeHtml5PadIndex: -1,
        _okHoldTimer: 0,
        _okHoldArmedAt: 0,
        _okHoldConsumed: false,
        _nativeAxisX: 0,
        _nativeAxisY: 0,
        _nativeHatY: 0,
        _lastNativeEpoch: 0,
        _lastDpadJumpEdgeAt: 0,
        _lastDpadSlamEdgeAt: 0,
        _lastMenuStepDir: "",
        _lastMenuStepAt: 0,
        _lastMenuStepSource: "",
        _pollTicks: 0,
        _lastOkHintAt: 0,
        _overlayScreensCache: null,

        // HTML5 Gamepad previous edge state
        _gpPrev: {
            jump: false,
            fire: false,
            dash: false,
            slam: false,
            slow: false,
            pause: false,
            menuDir: "",
            menuDirNextAt: 0,
            menuConfirm: false,
            menuBack: false
        },
        _nativeRepeatTimer: Object.create(null),
        _rafId: 0,
        _probeTimer: 0,
        _hasHtml5Gamepad: false,
        _focusSyncTimer: 0,

        detectTvEnvironment() {
            try {
                if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.isAndroidTv === "function") {
                    if (window.MarinextCloudBridge.isAndroidTv()) return true;
                }
            } catch (e) {}

            try {
                if (window.location && window.location.search) {
                    const params = new URLSearchParams(window.location.search);
                    if (params.get("tv") === "1" || params.get("tv") === "true") return true;
                }
            } catch (e) {}

            try {
                if (localStorage.getItem("marinext_force_tv_mode") === "1") return true;
            } catch (e) {}

            try {
                const ua = (navigator && navigator.userAgent) || "";
                // Match genuine Android TV / Fire TV / Shield / MiBox devices without matching phones or tablets
                if (/Android/i.test(ua) && !/\bMobile\b/i.test(ua)) {
                    if (/(\bAndroid TV\b|\bGoogleTV\b|\bMiBOX\w*|\bBRAVIA\b|\bSHIELD\b|\bSMART-TV\b|\bChromecast\b|\bADT-[A-Z0-9]+\b|\bAFT[A-Z0-9]+\b)/i.test(ua)) {
                        return true;
                    }
                }
            } catch (e) {}

            return false;
        },

        init() {
            if (this._initialized) return;
            this._initialized = true;

            try {
                const savedAssist = localStorage.getItem("marinext_tv_remote_assist");
                if (savedAssist === "smart_arc" || savedAssist === "auto_run" || savedAssist === "classic") {
                    this.tvRemoteAssistMode = savedAssist;
                }
            } catch (e) {}
            try {
                const savedRemoteType = localStorage.getItem(TV_REMOTE_TYPE_STORAGE_KEY);
                if (savedRemoteType === "auto" || savedRemoteType === "bt" || savedRemoteType === "ir") {
                    this.tvRemoteTypeOverride = savedRemoteType;
                }
            } catch (e) {}
            try {
                const savedAb = localStorage.getItem("marinext_gamepad_ab_swap");
                if (savedAb === "auto" || savedAb === "on" || savedAb === "off") {
                    this.gamepadAbSwapMode = savedAb;
                }
            } catch (e) {}
            this.loadCustomGamepadMap();

            this.isTvMode = this.detectTvEnvironment();
            if (this.isTvMode) {
                this.inputMode = "tv_remote";
                if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.isBtRemoteConfirmed === "function") {
                    try {
                        if (window.MarinextCloudBridge.isBtRemoteConfirmed()) {
                            this._detectedBtLocked = true;
                            this._detectedIrLocked = false;
                            this._detectedRemoteTransport = "tv_bt_dpad";
                        }
                    } catch (e) {}
                }
                this.applyEffectiveRemoteTransport(false);
                const applyTvBodyClass = () => {
                    if (document.body) {
                        document.body.classList.add("tv-mode");
                        document.body.classList.add("marinext-hw-input-active");
                    }
                };
                applyTvBodyClass();
                if (!document.body) {
                    document.addEventListener("DOMContentLoaded", applyTvBodyClass);
                }
            } else {
                this.inputMode = this.getFallbackInputMode();
            }
            if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.hasConnectedGamepad === "function") {
                try {
                    this._nativeGamepadConnected = Boolean(window.MarinextCloudBridge.hasConnectedGamepad());
                } catch (e) {}
            }

            this.setupInputListeners();
            this.setupFocusObserver();
            this.startPollLoop();

            if (document.readyState === "loading") {
                document.addEventListener("DOMContentLoaded", () => this.scheduleFocusSync(120));
            } else {
                this.scheduleFocusSync(120);
            }
        },

        getFormFactor() {
            if (this.isTvMode) return "android_tv";
            if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getDeviceFormFactor === "function") {
                try {
                    const nativeFf = window.MarinextCloudBridge.getDeviceFormFactor();
                    if (nativeFf) return nativeFf;
                } catch (e) {}
            }
            if (window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform()) {
                return "mobile";
            }
            return "web";
        },

        getFallbackInputMode() {
            if (this.isTvMode) {
                if (window.MarinextTvPad && window.MarinextTvPad.hostState === "connected") {
                    return window.MarinextTvPad.hostClientKind === "app" ? "app_pad" : "phone_pad";
                }
                return "tv_remote";
            }
            const hasTouch = ("ontouchstart" in window) || ((navigator && navigator.maxTouchPoints) > 0);
            return hasTouch ? "touch" : "keyboard";
        },

        setInputMode(mode) {
            if (!mode || this.inputMode === mode) return;
            const prevMode = this.inputMode;
            if (prevMode === "tv_remote" && mode !== "tv_remote") {
                if (this._okHoldTimer) {
                    clearTimeout(this._okHoldTimer);
                    this._okHoldTimer = 0;
                }
                this._okHoldArmedAt = 0;
                this._okHoldConsumed = false;
                this._irRunChainDir = 0;
                this._irRunChainCount = 0;
                this._irRunChainAt = 0;
                this._irBridgeDir = 0;
                this._irBridgeUntil = 0;
                this._remoteAirAssistDir = 0;
                this._remoteAirAssistUntil = 0;
                this._remoteAirAssistLaunched = false;
                this._autoRunDir = 0;
                this._rawRemoteLeft = false;
                this._rawRemoteRight = false;
                this._remoteDirDownAt = Object.create(null);
            } else if (prevMode === "gamepad" && mode !== "gamepad") {
                this._nativeKeys = Object.create(null);
                this._rawNativeKeys = Object.create(null);
                this._rawToLogicalKey = Object.create(null);
                this._nativeAxisX = 0;
                this._nativeAxisY = 0;
                this._nativeHatY = 0;
            }
            this.inputMode = mode;
            if (mode === "gamepad" || mode === "tv_remote" || mode === "phone_pad" || mode === "app_pad" || mode === "keyboard") {
                if (typeof this.ensureFocusObserverAttached === "function") {
                    this.ensureFocusObserverAttached();
                }
            }
            if (document.body) {
                document.body.classList.toggle("tv-gamepad-active", mode === "gamepad");
                const hwActive = (mode === "gamepad" || mode === "tv_remote" || mode === "phone_pad" || mode === "app_pad" || mode === "keyboard");
                document.body.classList.toggle("marinext-hw-input-active", hwActive);
            }
            if (window.game && typeof window.game.syncInputModeHUD === "function") {
                window.game.syncInputModeHUD(mode);
            }
            if (window.game && typeof window.game.syncModalTvPadCtaUI === "function") {
                window.game.syncModalTvPadCtaUI();
            }
            if (window.game && typeof window.game.syncAnalyticsUserProperties === "function") {
                window.game.syncAnalyticsUserProperties();
            }
            if (window.MarinextAnalytics && typeof window.MarinextAnalytics.logEvent === "function") {
                window.MarinextAnalytics.logEvent("tv_input_mode_changed", {
                    tv_input_mode: mode,
                    device_form_factor: this.getFormFactor()
                });
            }
        },

        playNavTick() {
            try {
                if (!window.sfx || window.sfx.sfxMuted || !window.sfx.ctx) return;
                const ctx = window.sfx.ctx;
                if (ctx.state === "suspended") return;
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(560, ctx.currentTime);
                gain.gain.setValueAtTime(0.035, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start();
                osc.stop(ctx.currentTime + 0.045);
            } catch (e) {}
        },

        isVisibleElement(el) {
            if (!el || !el.isConnected) return false;
            if (el.disabled || el.getAttribute("aria-hidden") === "true") return false;
            if (el.classList && (el.classList.contains("hidden") || el.classList.contains("tv-hide-ad-btn") || el.classList.contains("scroll-more-hint") || el.classList.contains("scroll-status-pill"))) return false;
            let cur = el;
            while (cur && cur !== document.body) {
                if (cur.classList && cur.classList.contains("hidden")) return false;
                const st = window.getComputedStyle(cur);
                if (!st || st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) return false;
                cur = cur.parentElement;
            }
            const rect = el.getBoundingClientRect();
            return rect.width >= 4 && rect.height >= 4;
        },

        getOverlayScreens() {
            if (
                Array.isArray(this._overlayScreensCache) &&
                this._overlayScreensCache.length > 0 &&
                this._overlayScreensCache[0] &&
                this._overlayScreensCache[0].isConnected
            ) {
                return this._overlayScreensCache;
            }
            this._overlayScreensCache = Array.from(document.querySelectorAll(".overlay-screen"));
            return this._overlayScreensCache;
        },

        isRemoteAssistActive() {
            return Boolean(
                this.isTvMode &&
                (this.inputMode || "tv_remote") === "tv_remote" &&
                this.tvRemoteAssistMode !== "classic" &&
                !this._hasHtml5Gamepad
            );
        },

        hasLandingSurfaceBelow(player, solidsList, distPx) {
            if (!player) return false;
            return checkSolidList(solidsList, player.x + player.w * 0.5, player.y + player.h, distPx || TV_REMOTE_TUNING.landingDistPx);
        },

        logRemoteTransportOnce(transport, source) {
            if (this._remoteTransportLogged || !transport) return;
            this._remoteTransportLogged = true;
            try {
                if (window.MarinextAnalytics && typeof window.MarinextAnalytics.logEvent === "function") {
                    window.MarinextAnalytics.logEvent("tv_remote_transport_detected", {
                        pad_transport: transport,
                        source: source || "js_pulse",
                        tv_assist_mode: this.tvRemoteAssistMode || "smart_arc"
                    });
                }
            } catch (e) {}
        },

        shouldPromotePhonePad() {
            let nativePadConnected = false;
            try {
                if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.hasConnectedGamepad === "function") {
                    nativePadConnected = Boolean(window.MarinextCloudBridge.hasConnectedGamepad());
                }
            } catch (e) {}
            return Boolean(
                this.isTvMode &&
                (this.inputMode || "tv_remote") === "tv_remote" &&
                !nativePadConnected &&
                !this.hasConnectedHtml5Gamepad() &&
                !this._pendingPassiveGamepadName &&
                (!window.MarinextTvPad || window.MarinextTvPad.hostState !== "connected")
            );
        },

        isLikelyNonGamepadName(name) {
            const lower = String(name || "").toLowerCase().trim();
            if (!lower) return false;
            const unconditional = [
                "virtual-search", "virtual-remote", "consumer control", "ir receiver",
                "touchpad", "motion sensors", "headset", "audio", "avrcp", "hdmi",
                "cec", "gpio", "sensor", "accel", "gyro",
                "mstar", "smart ble", "onn-", "semico", "sim-mouse",
                "philips", "mediatek", "mtkbt", "mtk_rc", "ble_rc", "hid_rc",
                "mi rc", "xiaomi rc", "rcu", "android tv remote", "smart tv remote",
                "google tv remote", "voice remote", "tv remote", "airmouse", "air mouse",
                "qwerty", "bravia", "mi remote", "xmrm", "meson", "amlogic", "gpio-keys"
            ];
            for (let i = 0; i < unconditional.length; i++) {
                if (lower.includes(unconditional[i])) return true;
            }
            if (/\b(power|fpc)\b/i.test(lower)) return true;

            const allowlist = [
                "xbox", "x-box", "playstation", "dualsense", "dualshock", "sony interactive",
                "wireless controller", "game controller", "joy-con", "8bitdo", "logitech", "razer",
                "steelseries", "gamesir", "ipega", "mocute", "moga", "nintendo",
                "pro controller", "shield controller", "nvidia controller",
                "xiaomi gamepad", "mi gamepad", "xiaomi bluetooth game",
                "asus gamepad", "rog kunai", "nexus gamepad",
                "stadia", "luna", "gamepad", "joystick", "hori", "powera", "flydigi",
                "backbone", "kishi", "gulikit", "shanwan", "dragonrise", "betop", "easysmx",
                "adt-1", "redragon", "pusat", "monster pusat", "nyko", "mad catz",
                "rampage", "hydra", "snopy", "sg-r", "trust", "fantech",
                "polosmart", "torima", "claw", "frisby", "hadron", "everest",
                "platoon", "gamepro", "mobapad", "manba", "bigbig won", "machenike", "terios", "gen game"
            ];
            for (let i = 0; i < allowlist.length; i++) {
                if (lower.includes(allowlist[i])) return false;
            }
            const broad = [
                "virtual", "search", "remote", "pointer",
                "uinput", "keyboard", "kbd", "mouse", "touch", "trackpad"
            ];
            for (let i = 0; i < broad.length; i++) {
                if (lower.includes(broad[i])) return true;
            }
            return /\b(ir|mtk|tpv|mic|rc)\b/i.test(lower);
        },

        isRealHtml5Gamepad(gp) {
            if (!gp || !gp.connected) return false;
            // On Native Android TV WebView, MainActivity native InputManager is single source of truth;
            // ignore WebView navigator.getGamepads() so Chromium consumer-control/IR remotes never spoof gamepads.
            if (this.isTvMode && window.MarinextCloudBridge) return false;
            // On non-TV native Android, suppress HTML5 polling dynamically when native bridge drives a gamepad
            // (cached JS state avoids 60-120Hz JNI calls while preserving HTML5 fallback for exotic USB-C/BT pads).
            if (!this.isTvMode && window.MarinextCloudBridge && (this._nativeGamepadConnected || (Date.now() - (this._lastNativeGamepadAt || 0)) < 2500)) {
                return false;
            }
            if (this.isLikelyNonGamepadName(gp.id)) return false;
            if (!Array.isArray(gp.buttons)) return false;
            return Boolean(
                gp.mapping === "standard" ||
                (Array.isArray(gp.axes) && gp.axes.length >= 2 && gp.buttons.length >= 4) ||
                gp.buttons.length >= 4
            );
        },

        getActiveScreenContainer() {
            const screens = this.getOverlayScreens();
            let bestEl = null;
            let bestZ = -Infinity;
            for (let i = 0; i < screens.length; i++) {
                const s = screens[i];
                if (s.classList.contains("hidden")) continue;
                const st = window.getComputedStyle(s);
                if (!st || st.display === "none" || st.visibility === "hidden") continue;
                const r = s.getBoundingClientRect();
                if (r.width < 10 || r.height < 10) continue;
                // Wait while startup splash is visible
                if (s.id === "screen-splash-intro" && parseFloat(st.opacity) > 0.05) {
                    return null;
                }
                const z = parseInt(st.zIndex, 10);
                const effZ = isNaN(z) ? 40 : z;
                if (effZ >= bestZ) {
                    bestZ = effZ;
                    bestEl = s;
                }
            }
            return bestEl;
        },

        getFocusableElements(container) {
            if (!container) return [];
            const raw = container.querySelectorAll(FOCUS_SELECTOR);
            const list = [];
            for (let i = 0; i < raw.length; i++) {
                const el = raw[i];
                if (this.isVisibleElement(el)) {
                    list.push(el);
                }
            }
            return list;
        },

        pickDefaultFocus(container, list) {
            if (!list || list.length === 0) return null;
            const cid = container ? container.id : "";
            const preferredSelectors = {
                "screen-map": ["#btn-play-level", ".map-node.selected", "#btn-open-shop"],
                "screen-modal": ["#btn-ad-time-ext:not(.hidden)", "#btn-ad-revive:not(.hidden)", "#btn-ad-boss-powerup:not(.hidden)", "#btn-next-level:not(.hidden)", "#btn-resume:not(.hidden)", "#btn-restart:not(.hidden)", "#btn-to-map"],
                "screen-vip-store": ["#vip-plans-grid .vip-plan-cta:not([disabled])", "#btn-vip-restore", "#btn-close-vip-x"],
                "screen-vip-expired": ["#btn-vip-expired-renew:not(.hidden)", "#btn-vip-expired-later:not(.hidden)"],
                "screen-first-consent": ["#btn-accept-first-consent"],
                "screen-whats-new": ["#btn-whats-new-ok", "#btn-close-whats-new-x"],
                "screen-tutorial": ["#btn-tutorial-next", "#btn-tutorial-start", "#btn-close-tutorial-x"],
                "screen-settings": ["#btn-toggle-sfx", "#btn-close-settings"],
                "screen-character": ["#char-items-container button:not([disabled])", "#btn-close-character"],
                "screen-customize": ["#cust-items-container button:not([disabled])", "#btn-close-customize"],
                "screen-shop": ["#shop-items-container button:not([disabled])", "#btn-close-shop"],
                "screen-troll": [".troll-node.unlocked", "#troll-nodes-container .map-node", "#btn-close-troll"],
                "screen-tournament-reward": ["#btn-tournament-inspect:not(.hidden)", "#btn-tournament-continue", "#btn-close-tournament-x"],
                "screen-leaderboard": [".lb-tab-btn.active", ".lb-tab-btn", "#btn-close-leaderboard-x"],
                "screen-insufficient-balance": ["#btn-insuff-vip:not(.hidden)", "#btn-insuff-watch-ad:not(.hidden)", "#btn-insuff-cancel"],
                "screen-rate-app": ["#btn-action-rate-now", "#btn-action-rate-feedback", "#btn-action-rate-later", "#btn-close-rate-x"],
                "screen-update": ["#btn-do-update", "#btn-later-update", "#btn-close-update-x"],
                "screen-tv-pad": ["#btn-tv-pad-disconnect:not(.hidden)", "#btn-tv-pad-newcode", "#btn-close-tv-pad-x"],
                "screen-tv-pad-intro": ["#btn-tv-intro-connect", "#btn-tv-intro-skip", "#btn-tv-intro-hide"],
                "screen-gamepad-remap": [".gp-remap-row-btn", "#btn-gp-remap-reset", "#btn-close-gp-remap", "#btn-close-gp-remap-x"],
                "screen-terms": ["#btn-close-terms", "#btn-close-terms-x"]
            };

            const prefs = preferredSelectors[cid] || [];
            for (let i = 0; i < prefs.length; i++) {
                const candidate = container.querySelector(prefs[i]);
                if (candidate && list.indexOf(candidate) !== -1) {
                    return candidate;
                }
            }
            return list[0];
        },

        clearFocus() {
            if (this.focusedEl && this.focusedEl.classList) {
                this.focusedEl.classList.remove("tv-focused");
            }
            this.focusedEl = null;
        },

        setFocus(el, shouldScroll) {
            if (!el) return;
            const hostOverlay = el.closest ? el.closest(".overlay-screen") : null;
            if (hostOverlay && hostOverlay.id) {
                this._activeContainerId = hostOverlay.id;
            }
            if (this.focusedEl && this.focusedEl !== el && this.focusedEl.classList) {
                this.focusedEl.classList.remove("tv-focused");
            }
            this.focusedEl = el;
            el.classList.add("tv-focused");

            const cardEl = (el.closest && el.closest(".shop-card, .cust-card, .char-card, .vip-plan-card")) || null;
            if (cardEl && typeof cardEl._applyPreview === "function") {
                try { cardEl._applyPreview(); } catch (e) {}
            } else if (hostOverlay && window.game && typeof window.game.resetStudioPreview === "function") {
                if (hostOverlay.id === "screen-customize" || hostOverlay.id === "screen-character" || hostOverlay.id === "screen-shop") {
                    try { window.game.resetStudioPreview(hostOverlay.id); } catch (e) {}
                }
            }

            if (el.classList && (el.classList.contains("cust-tab") || el.classList.contains("char-filter-tab"))) {
                try {
                    const bar = el.parentElement;
                    if (bar && bar.scrollWidth > bar.clientWidth + 2) {
                        const br = bar.getBoundingClientRect();
                        const tr = el.getBoundingClientRect();
                        const delta = (tr.left + tr.width / 2) - (br.left + br.width / 2);
                        bar.scrollLeft = Math.max(0, Math.min(bar.scrollWidth - bar.clientWidth, Math.round(bar.scrollLeft + delta)));
                    } else if (typeof el.scrollIntoView === "function") {
                        el.scrollIntoView({ behavior: "auto", block: "nearest", inline: "center" });
                    }
                } catch (e) {}
            }

            if (shouldScroll !== false) {
                const container = hostOverlay;
                const region = this.getScrollRegion ? this.getScrollRegion(el, container) : null;
                const targetBoxEl = cardEl || el;
                if (region && region.scrollHeight > region.clientHeight + 8) {
                    try {
                        const cardsInRegion = cardEl ? region.querySelectorAll(".shop-card, .cust-card, .char-card, .vip-plan-card") : null;
                        let minCardTop = Infinity;
                        if (cardsInRegion && cardsInRegion.length > 0) {
                            for (let ci = 0; ci < cardsInRegion.length; ci++) {
                                if (cardsInRegion[ci].offsetTop < minCardTop) minCardTop = cardsInRegion[ci].offsetTop;
                            }
                        }
                        if (cardEl && minCardTop < Infinity && cardEl.offsetTop <= minCardTop + 26) {
                            // Top row focused: reveal full card top (title, badge, description) with zero cut-off
                            region.scrollTop = 0;
                        } else if (cardEl && (cardEl.offsetTop + cardEl.offsetHeight) >= (region.scrollHeight - 40)) {
                            // Bottom row focused: snap cleanly to bottom so scroll hint clears immediately
                            region.scrollTop = region.scrollHeight;
                        } else {
                            const rr = region.getBoundingClientRect();
                            const cr = targetBoxEl.getBoundingClientRect();
                            const pad = 14;
                            if (cr.top < rr.top + pad) {
                                region.scrollTop = Math.max(0, region.scrollTop + (cr.top - rr.top) - pad);
                            } else if (cr.bottom > rr.bottom - pad) {
                                region.scrollTop += (cr.bottom - rr.bottom) + pad;
                            }
                        }
                        if (window.game && typeof window.game.syncAllStudioScrollHints === "function") {
                            window.game.syncAllStudioScrollHints();
                        }
                    } catch (e) {}
                } else if (typeof targetBoxEl.scrollIntoView === "function") {
                    try {
                        targetBoxEl.scrollIntoView({ behavior: this.isTvMode ? "auto" : "smooth", block: "nearest", inline: "nearest" });
                    } catch (e) {
                        try { targetBoxEl.scrollIntoView(false); } catch (e2) {}
                    }
                }
            }
            if (window.MarinextTvPad) {
                if (window.MarinextTvPad._remoteEditingEl && window.MarinextTvPad._remoteEditingEl !== el) {
                    window.MarinextTvPad.stopRemoteTextEdit(false);
                } else if (typeof window.MarinextTvPad.pushHostContextIfChanged === "function") {
                    window.MarinextTvPad.pushHostContextIfChanged(false);
                }
            }
        },

        syncGameplayBridgeFlag(active) {
            const flag = Boolean(active);
            if (this._lastReportedGameplay === flag) return;
            this._lastReportedGameplay = flag;
            try {
                if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.setGameplayActive === "function") {
                    window.MarinextCloudBridge.setGameplayActive(flag);
                }
            } catch (e) {}
        },

        isGameplayActive() {
            return Boolean(window.game && window.game.state === "playing" && !this.getActiveScreenContainer());
        },

        armMenuInputGuard(ms = 480) {
            const dur = Math.max(0, Number(ms) || 480);
            const until = Date.now() + dur;
            if (until > (this._menuInputIgnoreUntil || 0)) {
                this._menuInputIgnoreUntil = until;
            }
            this._gpPrev.menuConfirm = true;
            this._gpPrev.menuBack = true;
        },

        hasRecentRemoteDir(dir, windowMs = 450) {
            if (this.inputMode !== "tv_remote") return false;
            if (dir !== 1 && dir !== -1) return false;
            return this._remoteLastDir === dir && (Date.now() - (this._remoteLastDirAt || 0)) <= windowMs;
        },

        getTvRemoteTypeOverride() {
            return (this.tvRemoteTypeOverride === "bt" || this.tvRemoteTypeOverride === "ir") ? this.tvRemoteTypeOverride : "auto";
        },

        applyEffectiveRemoteTransport(notifyHud = true) {
            const prev = this._remoteTransport;
            const ov = this.getTvRemoteTypeOverride();
            if (ov === "bt") {
                this._btHardwareLocked = true;
                this._irHardwareLocked = false;
                this._remoteSustainedHoldSeen = true;
                this._remoteTransport = "tv_bt_dpad";
                this._padTransport = "tv_bt_dpad";
                this._irBridgeDir = 0;
                this._irBridgeUntil = 0;
            } else if (ov === "ir") {
                this._irHardwareLocked = true;
                this._btHardwareLocked = false;
                this._remoteSustainedHoldSeen = false;
                this._remoteTransport = "tv_ir_pulse";
                this._padTransport = "tv_ir_pulse";
            } else {
                this._btHardwareLocked = Boolean(this._detectedBtLocked);
                this._irHardwareLocked = Boolean(this._detectedIrLocked);
                this._remoteSustainedHoldSeen = Boolean(this._detectedBtLocked);
                this._remoteTransport = this._detectedRemoteTransport || "";
                this._padTransport = this._detectedRemoteTransport || "";
                if (this._btHardwareLocked) {
                    this._irBridgeDir = 0;
                    this._irBridgeUntil = 0;
                }
            }
            if (notifyHud && prev !== this._remoteTransport) {
                const game = window.game;
                if (game && typeof game.syncInputModeHUD === "function") {
                    game.syncInputModeHUD(this.inputMode);
                }
                if (game && typeof game.syncAnalyticsUserProperties === "function") {
                    game.syncAnalyticsUserProperties();
                }
            }
        },

        setTvRemoteTypeOverride(mode) {
            if (mode !== "auto" && mode !== "bt" && mode !== "ir") return this.getTvRemoteTypeOverride();
            const prevDetected = this._detectedRemoteTransport || "unknown";
            this.tvRemoteTypeOverride = mode;
            this._irBridgeDir = 0;
            this._irBridgeUntil = 0;
            this._remoteAirAssistDir = 0;
            this._remoteAirAssistUntil = 0;
            this._remoteAirAssistLaunched = false;
            try {
                localStorage.setItem(TV_REMOTE_TYPE_STORAGE_KEY, mode);
            } catch (e) {}
            this.applyEffectiveRemoteTransport(true);
            const game = window.game;
            if (game) {
                if (typeof game.syncInputModeHUD === "function") game.syncInputModeHUD(this.inputMode);
                if (typeof game.updateSettingsUI === "function") game.updateSettingsUI();
                if (typeof game.syncModalTvPadCtaUI === "function") game.syncModalTvPadCtaUI();
            }
            if (window.MarinextAnalytics && typeof window.MarinextAnalytics.logEvent === "function") {
                window.MarinextAnalytics.logEvent("tv_remote_type_override_changed", {
                    tv_assist_mode: mode,
                    pad_transport: prevDetected,
                    device_form_factor: this.getFormFactor()
                });
            }
            return mode;
        },

        cycleTvRemoteTypeOverride() {
            const order = ["auto", "bt", "ir"];
            const idx = order.indexOf(this.getTvRemoteTypeOverride());
            return this.setTvRemoteTypeOverride(order[(idx + 1) % order.length]);
        },

        confirmBtRemote(source = "native_repeat") {
            this._detectedBtLocked = true;
            this._detectedIrLocked = false;
            this._remoteConsecShortPulses = 0;
            this._remoteLastPulseDir = 0;
            this._remoteLastPulseUpAt = 0;
            this._remotePulseSamples.length = 0;
            this._detectedRemoteTransport = "tv_bt_dpad";
            if (this.getTvRemoteTypeOverride() === "auto") {
                this.logRemoteTransportOnce("tv_bt_dpad", source);
            }
            this.applyEffectiveRemoteTransport(true);
        },

        confirmIrRemote(source = "native_device") {
            this._detectedIrLocked = true;
            this._detectedBtLocked = false;
            this._detectedRemoteTransport = "tv_ir_pulse";
            if (this.getTvRemoteTypeOverride() === "auto") {
                this.logRemoteTransportOnce("tv_ir_pulse", source);
            }
            this.applyEffectiveRemoteTransport(true);
        },

        resetRemoteTransportForDevice() {
            this._detectedBtLocked = false;
            this._detectedIrLocked = false;
            this._remoteConsecShortPulses = 0;
            this._remoteLastPulseDir = 0;
            this._remoteLastPulseUpAt = 0;
            this._remotePulseSamples.length = 0;
            this._detectedRemoteTransport = "";
            this._irRunChainDir = 0;
            this._irRunChainCount = 0;
            this._irRunChainAt = 0;
            this.applyEffectiveRemoteTransport(true);
        },

        clearRuntimeInputs(graceMs) {
            if (this._okHoldTimer) {
                clearTimeout(this._okHoldTimer);
                this._okHoldTimer = 0;
            }
            this._okHoldArmedAt = 0;
            this._okHoldConsumed = false;
            if (this.isRemapCaptureActive()) {
                this.cancelGamepadCapture("cleared");
            }
            this._nativeKeys = Object.create(null);
            this._rawNativeKeys = Object.create(null);
            this._rawToLogicalKey = Object.create(null);
            this._nativeAxisX = 0;
            this._nativeAxisY = 0;
            this._nativeHatY = 0;
            this._remoteLastDir = 0;
            this._remoteLastDirAt = 0;
            this._remoteDirDownAt = Object.create(null);
            this._irRunChainDir = 0;
            this._irRunChainCount = 0;
            this._irRunChainAt = 0;
            this._irBridgeDir = 0;
            this._irBridgeUntil = 0;
            this._dpadUpDownAt = 0;
            this._lastJumpPressDurMs = 0;
            this._remoteAirAssistDir = 0;
            this._remoteAirAssistUntil = 0;
            this._remoteAirAssistStartedAt = 0;
            this._remoteAirAssistLaunched = false;
            this._autoRunDir = 0;
            this._phonePadState = { left: false, right: false, jump: false };
            this._inputIgnoreUntil = Date.now() + (Number(graceMs) || 240);
            if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.resetNativeGamepadState === "function") {
                try {
                    window.MarinextCloudBridge.resetNativeGamepadState();
                } catch (e) {}
            }
            const gpNow = this._hasHtml5Gamepad ? this.readHtml5GamepadState() : null;
            this._gpPrev.jump = Boolean(gpNow && (gpNow.jump || gpNow.dpadUp));
            this._gpPrev.fire = Boolean(gpNow && gpNow.fire);
            this._gpPrev.dash = Boolean(gpNow && gpNow.dash);
            this._gpPrev.slam = Boolean(gpNow && gpNow.slam);
            this._gpPrev.slow = Boolean(gpNow && gpNow.slow);
            this._gpPrev.pause = Boolean(gpNow && gpNow.pause);
            this._gpPrev.menuConfirm = Boolean(gpNow && gpNow.confirm);
            this._gpPrev.menuBack = Boolean(gpNow && gpNow.back);
            if (window.game && typeof window.game.setExternalControllerHeld === "function") {
                window.game.setExternalControllerHeld(false, false, false);
            }
        },

        setTvRemoteAssistMode(mode) {
            if (mode !== "smart_arc" && mode !== "auto_run" && mode !== "classic") return this.tvRemoteAssistMode;
            this.tvRemoteAssistMode = mode;
            this._autoRunDir = 0;
            this._irBridgeDir = 0;
            this._irBridgeUntil = 0;
            this._remoteAirAssistDir = 0;
            this._remoteAirAssistUntil = 0;
            this._remoteAirAssistLaunched = false;
            try {
                localStorage.setItem("marinext_tv_remote_assist", mode);
            } catch (e) {}
            if (window.game && typeof window.game.syncAnalyticsUserProperties === "function") {
                window.game.syncAnalyticsUserProperties();
            }
            if (window.MarinextAnalytics && typeof window.MarinextAnalytics.logEvent === "function") {
                window.MarinextAnalytics.logEvent("tv_assist_mode_changed", {
                    tv_assist_mode: mode,
                    device_form_factor: this.getFormFactor()
                });
            }
            return mode;
        },

        cycleTvRemoteAssistMode() {
            const order = ["smart_arc", "auto_run", "classic"];
            const idx = order.indexOf(this.tvRemoteAssistMode);
            const next = order[(idx + 1) % order.length];
            return this.setTvRemoteAssistMode(next);
        },

        isNintendoGamepadName(name) {
            return /nintendo|joy-?con|pro controller|switch|8bitdo/i.test(String(name || ""));
        },

        getGamepadAbSwapMode() {
            return this.gamepadAbSwapMode || "auto";
        },

        isAbSwapped() {
            if (this.gamepadAbSwapMode === "on") return true;
            if (this.gamepadAbSwapMode === "off") return false;
            return this.isNintendoGamepadName(this.activeGamepadName);
        },

        setGamepadAbSwapMode(mode) {
            if (mode !== "auto" && mode !== "on" && mode !== "off") return this.getGamepadAbSwapMode();
            this.gamepadAbSwapMode = mode;
            delete this._nativeKeys.BUTTON_A;
            delete this._nativeKeys.BUTTON_B;
            this._rawToLogicalKey = Object.create(null);
            const gpNow = this._hasHtml5Gamepad ? this.readHtml5GamepadState() : null;
            this._gpPrev.jump = Boolean(gpNow && gpNow.jump);
            this._gpPrev.dash = Boolean(gpNow && gpNow.dash);
            this._gpPrev.menuConfirm = Boolean(gpNow && gpNow.confirm);
            this._gpPrev.menuBack = Boolean(gpNow && gpNow.back);
            if (typeof this.armMenuInputGuard === "function") {
                this.armMenuInputGuard(280);
            } else {
                this._menuInputIgnoreUntil = Date.now() + 280;
            }
            try {
                localStorage.setItem("marinext_gamepad_ab_swap", mode);
            } catch (e) {}
            if (window.game && typeof window.game.syncInputModeHUD === "function") {
                window.game.syncInputModeHUD(this.inputMode);
            }
            if (window.MarinextAnalytics && typeof window.MarinextAnalytics.logEvent === "function") {
                window.MarinextAnalytics.logEvent("tv_gamepad_ab_mode_changed", {
                    placement: mode,
                    device_form_factor: this.getFormFactor()
                });
            }
            return mode;
        },

        cycleGamepadAbSwap() {
            const order = ["auto", "on", "off"];
            const idx = order.indexOf(this.getGamepadAbSwapMode());
            return this.setGamepadAbSwapMode(order[(idx + 1) % order.length]);
        },

        loadCustomGamepadMap() {
            this._customGamepadMap = null;
            try {
                const raw = localStorage.getItem(GAMEPAD_CUSTOM_STORAGE_KEY);
                if (!raw) return null;
                const parsed = JSON.parse(raw);
                if (!parsed || typeof parsed !== "object") return null;
                const candidate = {};
                const used = new Set();
                for (let i = 0; i < GAMEPAD_ACTION_KEYS.length; i++) {
                    const act = GAMEPAD_ACTION_KEYS[i];
                    const btnId = parsed[act];
                    if (GAMEPAD_BUTTON_IDS.indexOf(btnId) === -1 || used.has(btnId)) {
                        localStorage.removeItem(GAMEPAD_CUSTOM_STORAGE_KEY);
                        return null;
                    }
                    used.add(btnId);
                    candidate[act] = btnId;
                }
                this._customGamepadMap = candidate;
                return candidate;
            } catch (e) {
                return null;
            }
        },

        hasCustomGamepadMap() {
            return Boolean(this._customGamepadMap);
        },

        getEffectiveGamepadMap() {
            if (this._customGamepadMap) {
                return Object.assign({}, this._customGamepadMap);
            }
            const base = Object.assign({}, DEFAULT_GAMEPAD_MAP);
            if (this.isAbSwapped()) {
                base.jump = "BUTTON_B";
                base.dash = "BUTTON_A";
            }
            return base;
        },

        getActionButtonId(action) {
            const eff = this.getEffectiveGamepadMap();
            return eff[action] || DEFAULT_GAMEPAD_MAP[action] || "BUTTON_A";
        },

        getActionButtonLabel(action) {
            const btnId = this.getActionButtonId(action);
            return GAMEPAD_BUTTON_LABELS[btnId] || "A";
        },

        setCustomActionButton(action, rawBtnId) {
            if (GAMEPAD_ACTION_KEYS.indexOf(action) === -1 || GAMEPAD_BUTTON_IDS.indexOf(rawBtnId) === -1) {
                return false;
            }
            const nextMap = this.getEffectiveGamepadMap();
            const prevBtnId = nextMap[action];
            if (prevBtnId !== rawBtnId) {
                for (let i = 0; i < GAMEPAD_ACTION_KEYS.length; i++) {
                    const other = GAMEPAD_ACTION_KEYS[i];
                    if (other !== action && nextMap[other] === rawBtnId) {
                        nextMap[other] = prevBtnId;
                        break;
                    }
                }
                nextMap[action] = rawBtnId;
            }
            this._customGamepadMap = nextMap;
            try {
                localStorage.setItem(GAMEPAD_CUSTOM_STORAGE_KEY, JSON.stringify(nextMap));
            } catch (e) {}
            this._nativeKeys = Object.create(null);
            this._rawNativeKeys = Object.create(null);
            this._rawToLogicalKey = Object.create(null);
            if (window.game) {
                if (typeof window.game.syncInputModeHUD === "function") window.game.syncInputModeHUD(this.inputMode);
                if (typeof window.game.updateSettingsUI === "function") window.game.updateSettingsUI();
            }
            if (window.MarinextAnalytics && typeof window.MarinextAnalytics.logEvent === "function") {
                window.MarinextAnalytics.logEvent("gamepad_custom_remap_saved", {
                    item_id: action,
                    placement: rawBtnId,
                    device_form_factor: this.getFormFactor()
                });
            }
            return true;
        },

        resetCustomGamepadMap(opts) {
            this._customGamepadMap = null;
            try {
                localStorage.removeItem(GAMEPAD_CUSTOM_STORAGE_KEY);
            } catch (e) {}
            this._nativeKeys = Object.create(null);
            this._rawNativeKeys = Object.create(null);
            this._rawToLogicalKey = Object.create(null);
            if (!(opts && opts.silent) && window.game) {
                if (typeof window.game.syncInputModeHUD === "function") window.game.syncInputModeHUD(this.inputMode);
                if (typeof window.game.updateSettingsUI === "function") window.game.updateSettingsUI();
            }
        },

        isRemapCaptureActive() {
            return Boolean(this._remapCaptureAction);
        },

        startGamepadCapture(action, onResult) {
            if (GAMEPAD_ACTION_KEYS.indexOf(action) === -1) return false;
            if (this._remapCaptureTimer) {
                clearTimeout(this._remapCaptureTimer);
                this._remapCaptureTimer = 0;
            }
            this._remapCaptureAction = action;
            this._remapCaptureCb = typeof onResult === "function" ? onResult : null;
            this.syncRawHtml5Prev();
            this._remapCaptureTimer = setTimeout(() => {
                this.cancelGamepadCapture("timeout");
            }, 6000);
            return true;
        },

        cancelGamepadCapture(reason) {
            if (this._remapCaptureTimer) {
                clearTimeout(this._remapCaptureTimer);
                this._remapCaptureTimer = 0;
            }
            const cb = this._remapCaptureCb;
            const prevAction = this._remapCaptureAction;
            this._remapCaptureAction = "";
            this._remapCaptureCb = null;
            if (cb) {
                try {
                    cb({ status: reason || "cancelled", action: prevAction });
                } catch (e) {}
            }
        },

        syncRawHtml5Prev() {
            if (!navigator || typeof navigator.getGamepads !== "function") return;
            try {
                const pads = navigator.getGamepads();
                if (!pads) return;
                for (let i = 0; i < pads.length; i++) {
                    const gp = pads[i];
                    if (!this.isRealHtml5Gamepad(gp)) continue;
                    if (this._activeHtml5PadIndex >= 0 && i !== this._activeHtml5PadIndex && this.isRealHtml5Gamepad(pads[this._activeHtml5PadIndex])) {
                        continue;
                    }
                    for (let b = 0; b < 8; b++) {
                        this._gpRawPrev[b] = Boolean(gp.buttons && gp.buttons[b] && (gp.buttons[b].pressed || gp.buttons[b].value > 0.45));
                    }
                    break;
                }
            } catch (e) {}
        },

        syncFocusToActiveScreen(forceReset) {
            const gamePlaying = this.isGameplayActive();
            this.syncGameplayBridgeFlag(gamePlaying);
            const container = this.getActiveScreenContainer();

            if (!container || gamePlaying) {
                if (gamePlaying) this.clearFocus();
                return;
            }

            if (!this.isTvMode && this.inputMode !== "gamepad" && this.inputMode !== "tv_remote" && this.inputMode !== "phone_pad" && this.inputMode !== "app_pad") {
                return;
            }

            const cid = container.id || "";
            const list = this.getFocusableElements(container);
            if (list.length === 0) {
                this.clearFocus();
                return;
            }

            const stillValid = !forceReset && this.focusedEl && cid === this._activeContainerId && list.indexOf(this.focusedEl) !== -1;
            this._activeContainerId = cid;
            if (!stillValid) {
                const def = this.pickDefaultFocus(container, list);
                this.setFocus(def, true);
            }
        },

        scheduleFocusSync(delayMs) {
            if (this._focusSyncTimer) clearTimeout(this._focusSyncTimer);
            this._focusSyncTimer = setTimeout(() => {
                this._focusSyncTimer = 0;
                this.syncFocusToActiveScreen(false);
            }, delayMs || 50);
        },

        getScrollRegion(el, rootContainer) {
            if (!el) return null;
            let cur = el.parentElement;
            while (cur && cur !== document.body && cur !== rootContainer) {
                if (cur.matches && cur.matches("#cust-items-container, #shop-items-container, #char-items-container, #troll-nodes-container, .cust-grid, .shop-grid, .vip-plans-grid, .troll-map-grid")) {
                    if (cur.scrollHeight > cur.clientHeight + 8) return cur;
                }
                const st = window.getComputedStyle(cur);
                if (st && (st.overflowY === "auto" || st.overflowY === "scroll") && cur.scrollHeight > cur.clientHeight + 8) {
                    return cur;
                }
                cur = cur.parentElement;
            }
            return null;
        },

        pickBestFocusCandidate(pool, curRect, dir, excludeEl) {
            if (!pool || pool.length === 0) return null;
            const cx = curRect.left + curRect.width / 2;
            const cy = curRect.top + curRect.height / 2;
            let bestEl = null;
            let bestScore = Infinity;

            for (let i = 0; i < pool.length; i++) {
                const el = pool[i];
                if (el === excludeEl) continue;
                const r = el.getBoundingClientRect();
                const tx = r.left + r.width / 2;
                const ty = r.top + r.height / 2;
                const dx = tx - cx;
                const dy = ty - cy;

                let primary = 0;
                let secondary = 0;
                let aligns = false;

                if (dir === "left") {
                    if (dx >= -6) continue;
                    const edgeGap = Math.max(0, curRect.left - r.right);
                    primary = edgeGap > 0 ? edgeGap : -dx;
                    const perpDist = cy < r.top ? (r.top - cy) : (cy > r.bottom ? (cy - r.bottom) : 0);
                    secondary = perpDist + Math.abs(dy) * 0.04;
                    aligns = r.bottom > curRect.top && r.top < curRect.bottom;
                } else if (dir === "right") {
                    if (dx <= 6) continue;
                    const edgeGap = Math.max(0, r.left - curRect.right);
                    primary = edgeGap > 0 ? edgeGap : dx;
                    const perpDist = cy < r.top ? (r.top - cy) : (cy > r.bottom ? (cy - r.bottom) : 0);
                    secondary = perpDist + Math.abs(dy) * 0.04;
                    aligns = r.bottom > curRect.top && r.top < curRect.bottom;
                } else if (dir === "up") {
                    if (dy >= -6) continue;
                    const edgeGap = Math.max(0, curRect.top - r.bottom);
                    primary = edgeGap > 0 ? edgeGap : -dy;
                    const perpDist = cx < r.left ? (r.left - cx) : (cx > r.right ? (cx - r.right) : 0);
                    secondary = perpDist + Math.abs(dx) * 0.04;
                    aligns = r.right > curRect.left && r.left < curRect.right;
                } else if (dir === "down") {
                    if (dy <= 6) continue;
                    const edgeGap = Math.max(0, r.top - curRect.bottom);
                    primary = edgeGap > 0 ? edgeGap : dy;
                    const perpDist = cx < r.left ? (r.left - cx) : (cx > r.right ? (cx - r.right) : 0);
                    secondary = perpDist + Math.abs(dx) * 0.04;
                    aligns = r.right > curRect.left && r.left < curRect.right;
                } else {
                    continue;
                }

                // Favor candidates overlapping on the perpendicular band without penalizing full-width rows
                const weight = aligns ? 1.2 : 3.2;
                const score = primary + secondary * weight + (aligns ? 0 : 120);
                if (score < bestScore) {
                    bestScore = score;
                    bestEl = el;
                }
            }
            return bestEl;
        },

        findNextFocus(dir) {
            const container = this.getActiveScreenContainer();
            if (!container) return null;
            const list = this.getFocusableElements(container);
            if (list.length === 0) return null;

            if (!this.focusedEl || list.indexOf(this.focusedEl) === -1) {
                return this.pickDefaultFocus(container, list);
            }

            const curRect = this.focusedEl.getBoundingClientRect();
            const scrollRegion = this.getScrollRegion(this.focusedEl, container);
            let bestEl = null;

            if (scrollRegion) {
                const insidePool = [];
                const outsidePool = [];
                for (let i = 0; i < list.length; i++) {
                    if (scrollRegion.contains(list[i])) insidePool.push(list[i]);
                    else outsidePool.push(list[i]);
                }
                // Exhaust all items inside the scrolled list before allowing focus to escape to tabs or close buttons
                bestEl = this.pickBestFocusCandidate(insidePool, curRect, dir, this.focusedEl);
                if (bestEl) return bestEl;
                bestEl = this.pickBestFocusCandidate(outsidePool, curRect, dir, this.focusedEl);
            } else {
                bestEl = this.pickBestFocusCandidate(list, curRect, dir, this.focusedEl);
            }

            // If no element found in direction, try scrolling the modal container vertically
            if (!bestEl && (dir === "down" || dir === "up")) {
                const scroller = scrollRegion || this.focusedEl.closest(".modal-card, .vip-modal-card, .troll-modal-card, .map-container, .world-map-grid, .shop-grid") || container;
                if (scroller && scroller.scrollHeight > scroller.clientHeight + 8) {
                    scroller.scrollBy({ top: dir === "down" ? 160 : -160, behavior: this.isTvMode ? "auto" : "smooth" });
                }
            }

            return bestEl;
        },

        moveFocus(dir) {
            this.syncFocusToActiveScreen(false);
            const next = this.findNextFocus(dir);
            if (next) {
                this.setFocus(next, true);
                this.playNavTick();
            }
        },

        activateFocused() {
            if (Date.now() < (this._menuInputIgnoreUntil || 0)) return;
            this.syncFocusToActiveScreen(false);
            const el = this.focusedEl;
            if (!el || !this.isVisibleElement(el)) return;

            if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
                if (window.MarinextTvPad && window.MarinextTvPad.hostState === "connected" && typeof window.MarinextTvPad.startRemoteTextEdit === "function") {
                    window.MarinextTvPad.startRemoteTextEdit(el);
                    return;
                }
                try {
                    if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.setTextInputActive === "function") {
                        window.MarinextCloudBridge.setTextInputActive(true);
                    }
                    el.focus();
                    el.click();
                } catch (e) {}
                return;
            }

            this.playNavTick();
            try {
                el.click();
            } catch (e) {}
            this.scheduleFocusSync(80);
        },

        triggerBack() {
            if (window.MarinextTvPad && window.MarinextTvPad._remoteEditingEl) {
                window.MarinextTvPad.stopRemoteTextEdit(false);
                this.scheduleFocusSync(40);
                return true;
            }
            const active = document.activeElement;
            if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA")) {
                try {
                    active.blur();
                    if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.setTextInputActive === "function") {
                        window.MarinextCloudBridge.setTextInputActive(false);
                    }
                } catch (e) {}
                this.scheduleFocusSync(60);
                return true;
            }

            if (window.game && typeof window.game.handleBackAction === "function") {
                const handled = window.game.handleBackAction();
                if (handled) {
                    this.scheduleFocusSync(90);
                    return true;
                }
            }

            // On Android TV main map, allow double-Back exit
            if (this.isTvMode) {
                const container = this.getActiveScreenContainer();
                if (container && container.id === "screen-map") {
                    const now = Date.now();
                    if (now - this._exitArmTime < 2600) {
                        if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.requestExitApp === "function") {
                            window.MarinextCloudBridge.requestExitApp();
                            return true;
                        }
                    } else {
                        this._exitArmTime = now;
                        const bt = (window.getMarinextBillingText && window.game)
                            ? window.getMarinextBillingText(window.game.lang, "tvExitPressAgain")
                            : "";
                        if (window.game && typeof window.game.showQuickToast === "function") {
                            window.game.showQuickToast(bt || "📺 Çıkmak için Geri tuşuna tekrar basın", "#38bdf8", 2400);
                        }
                        return true;
                    }
                }
            }
            return false;
        },

        syncTextInputFlag() {
            const active = document.activeElement;
            const isEditing = Boolean(active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA") && active.type !== "file");
            try {
                if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.setTextInputActive === "function") {
                    window.MarinextCloudBridge.setTextInputActive(isEditing);
                }
            } catch (e) {}
        },

        ensureFocusObserverAttached() {
            if (this._focusObserverAttached) return;
            const attachObserver = () => {
                if (this._focusObserverAttached || !document.body || typeof MutationObserver !== "function") return;
                this._focusObserverAttached = true;
                const onDomChange = (records) => {
                    if (window.game && window.game.state === "playing" && this._lastReportedGameplay === true && Array.isArray(records)) {
                        let anyVisibleOverlay = false;
                        for (let i = 0; i < records.length; i++) {
                            const tgt = records[i] && records[i].target;
                            const overlay = (tgt && tgt.nodeType === 1 && tgt.closest) ? tgt.closest(".overlay-screen") : null;
                            if (!overlay || !overlay.classList.contains("hidden")) {
                                anyVisibleOverlay = true;
                                break;
                            }
                        }
                        if (!anyVisibleOverlay) return;
                    }
                    if (this.isGameplayActive()) {
                        this.syncGameplayBridgeFlag(true);
                        if (this.focusedEl) this.clearFocus();
                        return;
                    }
                    this.syncGameplayBridgeFlag(false);
                    this.scheduleFocusSync(35);
                };
                const obs = new MutationObserver(onDomChange);
                const screens = this.getOverlayScreens();
                if (screens.length > 0) {
                    screens.forEach((sc) => {
                        obs.observe(sc, {
                            subtree: true,
                            attributes: true,
                            attributeFilter: ["class", "disabled"]
                        });
                    });
                } else {
                    obs.observe(document.body, {
                        subtree: false,
                        childList: true,
                        attributes: true,
                        attributeFilter: ["class", "disabled"]
                    });
                }
            };
            if (document.body) {
                attachObserver();
            } else {
                document.addEventListener("DOMContentLoaded", attachObserver, { once: true });
            }
        },

        setupFocusObserver() {
            // Keep phones & tablets 100% free of MutationObserver overhead unless TV mode or a gamepad activates
            if (this.isTvMode) {
                this.ensureFocusObserverAttached();
            }

            document.addEventListener("focusin", () => this.syncTextInputFlag(), true);
            document.addEventListener("focusout", () => {
                setTimeout(() => this.syncTextInputFlag(), 30);
            }, true);
        },

        restoreActiveGamepadName() {
            if (this.activeGamepadName) return this.activeGamepadName;
            let candidate = this._pendingPassiveGamepadName || this._lastNativeGamepadName || "";
            if (!candidate && window.MarinextCloudBridge && typeof window.MarinextCloudBridge.getGamepadDiagnosticsJson === "function") {
                try {
                    const diag = JSON.parse(window.MarinextCloudBridge.getGamepadDiagnosticsJson() || "{}");
                    if (diag && Array.isArray(diag.connectedNames) && diag.connectedNames[0]) {
                        candidate = String(diag.connectedNames[0]).trim().slice(0, 64);
                    }
                } catch (e) {}
            }
            if (candidate) {
                this.activeGamepadName = candidate;
                this._lastNativeGamepadName = candidate;
            }
            return this.activeGamepadName;
        },

        syncRemainingGamepadName(deviceName) {
            const cleanName = String(deviceName || "").trim().slice(0, 64);
            if (!cleanName) return;
            this._nativeGamepadConnected = true;
            this._lastNativeGamepadName = cleanName;
            if (this.inputMode === "gamepad") {
                this.activeGamepadName = cleanName;
                this._padTransport = "bluetooth_usb";
                if (window.game && typeof window.game.syncInputModeHUD === "function") {
                    window.game.syncInputModeHUD(this.inputMode);
                }
            }
        },

        handleNativeKey(rawKeyName, isDown, isRepeat, sourceType) {
            if (!rawKeyName) return;
            const now = Date.now();
            if (sourceType === "gamepad") {
                this._lastNativeGamepadAt = now;
                this._nativeGamepadConnected = true;
                if (this._pendingPassiveGamepadName) {
                    const promotedName = this._pendingPassiveGamepadName;
                    this._pendingPassiveGamepadName = "";
                    this.handleGamepadDeviceChange(true, promotedName, false, true);
                } else {
                    this.restoreActiveGamepadName();
                    if (!this._padTransport) this._padTransport = "bluetooth_usb";
                    this.setInputMode("gamepad");
                }
            } else if (sourceType === "keyboard") {
                if (this.inputMode !== "gamepad" && this.inputMode !== "phone_pad" && this.inputMode !== "app_pad") {
                    this.setInputMode("keyboard");
                } else if (
                    this._nativeAxisX === 0 &&
                    this._nativeAxisY === 0 &&
                    this._nativeHatY === 0 &&
                    (now - (this._lastNativeGamepadAt || 0)) >= 2500
                ) {
                    this.activeGamepadName = "";
                    this._padTransport = "";
                    this.setInputMode("keyboard");
                }
            } else if (this.isTvMode && sourceType === "tv_remote" && isDown && this.inputMode !== "phone_pad" && this.inputMode !== "app_pad") {
                if (this.inputMode !== "gamepad" && this.inputMode !== "keyboard") {
                    this.setInputMode("tv_remote");
                } else if (
                    this._nativeAxisX === 0 &&
                    this._nativeAxisY === 0 &&
                    this._nativeHatY === 0 &&
                    (now - (this._lastNativeGamepadAt || 0)) >= 2500
                ) {
                    this.activeGamepadName = "";
                    this._padTransport = "";
                    this.setInputMode("tv_remote");
                }
            }

            if (this.isRemapCaptureActive()) {
                if (isDown && !isRepeat) {
                    if (sourceType === "gamepad" && GAMEPAD_BUTTON_IDS.indexOf(rawKeyName) !== -1) {
                        const targetAction = this._remapCaptureAction;
                        const cb = this._remapCaptureCb;
                        this.setCustomActionButton(targetAction, rawKeyName);
                        this.armMenuInputGuard(360);
                        if (this._remapCaptureTimer) {
                            clearTimeout(this._remapCaptureTimer);
                            this._remapCaptureTimer = 0;
                        }
                        this._remapCaptureAction = "";
                        this._remapCaptureCb = null;
                        if (cb) {
                            try {
                                cb({ status: "bound", action: targetAction, button: rawKeyName });
                            } catch (e) {}
                        }
                        return;
                    }
                    if (
                        rawKeyName === "BACK" ||
                        rawKeyName === "ESCAPE" ||
                        rawKeyName === "BUTTON_START" ||
                        (sourceType !== "gamepad" && (rawKeyName === "DPAD_CENTER" || rawKeyName === "ENTER"))
                    ) {
                        this.armMenuInputGuard(320);
                        const reason = (sourceType !== "gamepad" && rawKeyName !== "BACK" && rawKeyName !== "ESCAPE")
                            ? "need_gamepad"
                            : "cancelled";
                        this.cancelGamepadCapture(reason);
                    }
                }
                return;
            }

            let keyName = rawKeyName;
            if (isDown) {
                if (sourceType === "gamepad" && this.isAbSwapped()) {
                    if (rawKeyName === "BUTTON_A") keyName = "BUTTON_B";
                    else if (rawKeyName === "BUTTON_B") keyName = "BUTTON_A";
                }
                this._rawToLogicalKey[rawKeyName] = keyName;
            } else {
                keyName = this._rawToLogicalKey[rawKeyName] || rawKeyName;
                delete this._rawToLogicalKey[rawKeyName];
            }

            const game = window.game;
            const isPlaying = this.isGameplayActive();
            this.syncGameplayBridgeFlag(isPlaying);

            if (isPlaying && now < this._inputIgnoreUntil) {
                if (!isDown) {
                    delete this._nativeKeys[keyName];
                    delete this._rawNativeKeys[rawKeyName];
                }
                return;
            }

            if (isDown) {
                this._nativeKeys[keyName] = true;
                this._rawNativeKeys[rawKeyName] = true;
            } else {
                delete this._nativeKeys[keyName];
                delete this._rawNativeKeys[rawKeyName];
                if (keyName === "DPAD_UP") {
                    this._lastDpadJumpEdgeAt = 0;
                    if (this._dpadUpDownAt) {
                        this._lastJumpPressDurMs = Math.max(1, now - this._dpadUpDownAt);
                        this._dpadUpDownAt = 0;
                    }
                }
                if ((keyName === "DPAD_CENTER" || keyName === "ENTER") && this.inputMode === "tv_remote" && sourceType === "tv_remote") {
                    if (this._okHoldTimer) {
                        clearTimeout(this._okHoldTimer);
                        this._okHoldTimer = 0;
                    }
                    if (this._okHoldArmedAt > 0 && !this._okHoldConsumed && isPlaying && game) {
                        this._okHoldArmedAt = 0;
                        this.handleTvCenterAction(game, now);
                    } else {
                        this._okHoldArmedAt = 0;
                        this._okHoldConsumed = false;
                    }
                }
            }

            // Track TV Remote direction memory, dynamic IR vs BT transport & Auto-Run state
            if (this.inputMode === "tv_remote" && isPlaying) {
                if (keyName === "DPAD_LEFT" || keyName === "DPAD_RIGHT") {
                    const dir = keyName === "DPAD_LEFT" ? -1 : 1;
                    this._remoteLastDir = dir;
                    this._remoteLastDirAt = now;
                    if (isDown) {
                        if (!isRepeat) {
                            this._remoteDirDownAt[keyName] = now;
                            this._irBridgeDir = 0;
                            this._irBridgeUntil = 0;
                        }
                        if (this._remoteAirAssistDir === -dir) {
                            this._remoteAirAssistDir = 0;
                            this._remoteAirAssistUntil = 0;
                        }
                        if (!isRepeat && this.tvRemoteAssistMode === "auto_run") {
                            this._autoRunDir = (this._autoRunDir === -dir) ? 0 : dir;
                        }
                    } else {
                        const downAt = this._remoteDirDownAt[keyName] || 0;
                        delete this._remoteDirDownAt[keyName];
                        const dur = downAt > 0 ? Math.max(1, now - downAt) : 0;
                        if (dur > 0) this._remoteLastDirHoldMs = dur;
                        const prevTransport = this._remoteTransport;
                        if (!this._detectedBtLocked && !this._detectedIrLocked) {
                            if (dur >= TV_REMOTE_TUNING.btHoldMs) {
                                this.confirmBtRemote("js_hold");
                            } else if (dur > 0 && dur <= TV_REMOTE_TUNING.irMaxMs) {
                                const isSameDirTrain = (this._remoteLastPulseDir === dir)
                                    && (this._remoteLastPulseUpAt > 0)
                                    && ((now - this._remoteLastPulseUpAt) <= TV_REMOTE_TUNING.irPulseChainGapMs);
                                this._remoteConsecShortPulses = isSameDirTrain ? ((this._remoteConsecShortPulses || 0) + 1) : 1;
                                this._remoteLastPulseDir = dir;
                                this._remoteLastPulseUpAt = now;
                                if (this._remoteConsecShortPulses >= 3) {
                                    this._detectedRemoteTransport = "tv_ir_pulse";
                                    if (this.getTvRemoteTypeOverride() === "auto") {
                                        this.logRemoteTransportOnce("tv_ir_pulse", "js_pulse");
                                    }
                                    this.applyEffectiveRemoteTransport(true);
                                }
                            } else if (dur > TV_REMOTE_TUNING.irMaxMs) {
                                // Neutral band (211..379 ms): neither locks BT nor accumulates IR pulses
                                this._remoteConsecShortPulses = 0;
                                this._remoteLastPulseDir = 0;
                            }
                        }
                        if (this._remoteTransport && this._remoteTransport !== prevTransport) {
                            if (game && typeof game.syncInputModeHUD === "function") {
                                game.syncInputModeHUD(this.inputMode);
                            }
                            if (game && typeof game.syncAnalyticsUserProperties === "function") {
                                game.syncAnalyticsUserProperties();
                            }
                        }
                        // Deterministic IR run-chain tracking: single isolated tap NEVER bridges!
                        const isIrChainContinue = (this._irRunChainDir === dir)
                            && (this._irRunChainAt > 0)
                            && ((now - this._irRunChainAt) <= TV_REMOTE_TUNING.irRunChainGapMs)
                            && downAt > 0 && dur > 0 && dur <= TV_REMOTE_TUNING.irMaxMs;
                        if (downAt > 0 && dur > 0 && dur <= TV_REMOTE_TUNING.irMaxMs) {
                            this._irRunChainCount = isIrChainContinue ? (this._irRunChainCount + 1) : 1;
                            this._irRunChainDir = dir;
                            this._irRunChainAt = now;
                        } else {
                            this._irRunChainCount = 0;
                            this._irRunChainDir = 0;
                            this._irRunChainAt = 0;
                        }
                        // Engage adaptive horizontal hold-bridge ONLY during active IR pulse-trains (>= 2 consecutive short pulses)
                        // so single taps always move 1 crisp step and Type-B holds/orphaned ACTION_UP never slide!
                        const isIrRelease = Boolean(
                            this.tvRemoteAssistMode !== "classic" &&
                            !this._btHardwareLocked &&
                            !this._remoteSustainedHoldSeen &&
                            this._remoteTransport === "tv_ir_pulse" &&
                            downAt > 0 &&
                            dur > 0 &&
                            dur <= TV_REMOTE_TUNING.irMaxMs &&
                            this._irRunChainCount >= 2
                        );
                        if (isIrRelease) {
                            const p = game && game.player;
                            const speedMult = (p && p.speedMult) ? Math.max(1, p.speedMult) : 1;
                            const isSlippery = Boolean(p && (p.currentSurface === "ice" || p.currentSurface === "boost"));
                            let bridgeMs = Math.round(Math.max(95, Math.min(TV_REMOTE_TUNING.irBridgeMaxMs, TV_REMOTE_TUNING.irBridgeMaxMs / speedMult)));
                            if (isSlippery) bridgeMs = Math.min(bridgeMs, TV_REMOTE_TUNING.irBridgeSlipperyMs);
                            this._irBridgeDir = dir;
                            this._irBridgeUntil = now + bridgeMs;
                        }
                    }
                } else if (isDown && !isRepeat && keyName === "DPAD_DOWN") {
                    this._irRunChainDir = 0;
                    this._irRunChainCount = 0;
                    this._irRunChainAt = 0;
                    this._irBridgeDir = 0;
                    this._irBridgeUntil = 0;
                    this._remoteAirAssistDir = 0;
                    this._remoteAirAssistUntil = 0;
                    if (this.tvRemoteAssistMode === "auto_run") {
                        this._autoRunDir = 0;
                    }
                }
            }

            // Pause toggle in gameplay
            if (isDown && !isRepeat) {
                if (keyName === "BUTTON_START" || keyName === "MEDIA_PLAY_PAUSE" || keyName === "MENU") {
                    if (game) {
                        if (isPlaying) game.pauseGame();
                        else if (game.state === "paused") game.resumeGame();
                        this.scheduleFocusSync(60);
                    }
                    return;
                }
                if (keyName === "BACK" || keyName === "ESCAPE" || keyName === "BUTTON_B") {
                    if (!isPlaying) {
                        if (now >= (this._menuInputIgnoreUntil || 0)) {
                            this.triggerBack();
                        }
                        return;
                    }
                    if (keyName === "BACK" || keyName === "ESCAPE") {
                        this.triggerBack();
                        return;
                    }
                }
            }

            if (!isPlaying) {
                // Menu D-Pad navigation via Native Key
                if (!isDown) return;
                let navDir = "";
                if (keyName === "DPAD_UP") navDir = "up";
                else if (keyName === "DPAD_DOWN") navDir = "down";
                else if (keyName === "DPAD_LEFT") navDir = "left";
                else if (keyName === "DPAD_RIGHT") navDir = "right";

                if (navDir) {
                    if (sourceType === "gamepad" && navDir === this._lastMenuStepDir && this._lastMenuStepSource === "axis" && (now - (this._lastMenuStepAt || 0)) < 160) {
                        return;
                    }
                    const last = this._nativeRepeatTimer[navDir] || 0;
                    if (!isRepeat || now - last >= 110) {
                        this._nativeRepeatTimer[navDir] = now;
                        this._lastMenuStepDir = navDir;
                        this._lastMenuStepAt = now;
                        this._lastMenuStepSource = "key";
                        this.moveFocus(navDir);
                        this._gpPrev.menuDir = navDir;
                        this._gpPrev.menuDirNextAt = now + 260;
                    }
                    return;
                }
                if (!isRepeat && (keyName === "DPAD_CENTER" || keyName === "ENTER" || keyName === "BUTTON_A")) {
                    if (now >= (this._menuInputIgnoreUntil || 0)) {
                        this.activateFocused();
                    }
                }
                return;
            }

            // Gameplay instant edge-triggered actions from Native Keys
            if (isDown && !isRepeat && game) {
                this.ensurePollActive();
                if (rawKeyName === "TV_DASH") {
                    if (game.player && typeof game.isAbilityUnlocked === "function" && game.isAbilityUnlocked("dash")) {
                        game.player.tryDash(game);
                    } else if (game.player && game.player.hasFire) {
                        game.input.firePressed = true;
                    }
                } else if (rawKeyName === "TV_SLOW") {
                    if (typeof game.activateTimeSlow === "function") {
                        game.activateTimeSlow();
                    }
                } else if (keyName === "DPAD_UP") {
                    this._dpadUpDownAt = now;
                    if (this._nativeHatY !== -1 && (now - (this._lastDpadJumpEdgeAt || 0)) >= 90) {
                        this._lastDpadJumpEdgeAt = now;
                        game.input.jumpPressed = true;
                    }
                    if (this.inputMode === "tv_remote" && this.tvRemoteAssistMode !== "classic") {
                        const p = game.player;
                        const onMidairWall = Boolean(p && !p.onGround && (p.onWall !== 0 || p.wallCoyoteTimer > 0));
                        const isMidairDoubleJump = Boolean(p && !p.onGround && p.jumpsLeft > 0 && !onMidairWall);
                        const heldDir = (this._nativeKeys.DPAD_RIGHT && !this._nativeKeys.DPAD_LEFT)
                            ? 1
                            : ((this._nativeKeys.DPAD_LEFT && !this._nativeKeys.DPAD_RIGHT) ? -1 : 0);
                        const vxNow = p ? (Number(p.vx) || 0) : 0;
                        const vxAbs = Math.abs(vxNow);
                        const vxDir = vxNow > 0 ? 1 : (vxNow < 0 ? -1 : 0);
                        let arcDir = 0;
                        if (heldDir !== 0) {
                            arcDir = heldDir;
                        } else if (this.tvRemoteAssistMode === "auto_run" && this._autoRunDir !== 0) {
                            arcDir = this._autoRunDir;
                        } else if (isMidairDoubleJump) {
                            if (this._remoteAirAssistDir !== 0) {
                                arcDir = this._remoteAirAssistDir;
                            } else if (vxAbs >= TV_REMOTE_TUNING.airDoubleJumpVxMin) {
                                arcDir = vxDir;
                            } else {
                                arcDir = 0;
                            }
                        } else if (!onMidairWall) {
                            const tapElapsed = now - (this._remoteLastDirAt || 0);
                            const runningTransfer = (
                                vxAbs >= TV_REMOTE_TUNING.jumpRunVxMin &&
                                vxDir === this._remoteLastDir &&
                                tapElapsed <= TV_REMOTE_TUNING.jumpThumbTransferMs
                            );
                            const activeIrRunBridge = (
                                this._irBridgeDir !== 0 &&
                                this._irBridgeDir === vxDir &&
                                now <= this._irBridgeUntil &&
                                vxAbs >= TV_REMOTE_TUNING.jumpRunVxMin
                            );
                            if (runningTransfer || activeIrRunBridge) {
                                arcDir = vxDir;
                            } else {
                                arcDir = 0;
                                this._irBridgeDir = 0;
                                this._irBridgeUntil = 0;
                            }
                        }
                        if (arcDir !== 0 && onMidairWall && p && (p.onWall === arcDir || p.lastWallDir === arcDir)) {
                            arcDir = 0;
                        }
                        if (arcDir !== 0 && !onMidairWall) {
                            this._remoteAirAssistDir = arcDir;
                            if (isMidairDoubleJump) {
                                this._remoteAirAssistUntil = Math.max(this._remoteAirAssistUntil || 0, now + TV_REMOTE_TUNING.airExtendMs);
                            } else {
                                this._remoteAirAssistStartedAt = now;
                                this._remoteAirAssistUntil = now + TV_REMOTE_TUNING.groundArcMaxMs;
                                this._remoteAirAssistLaunched = false;
                            }
                        }
                    }
                } else if (keyName === "DPAD_DOWN") {
                    if (this._nativeHatY !== 1 && (now - (this._lastDpadSlamEdgeAt || 0)) >= 90) {
                        this._lastDpadSlamEdgeAt = now;
                        if (game.player && typeof game.player.tryGroundSlam === "function") {
                            game.player.tryGroundSlam(game);
                        }
                    }
                }
                if (this.inputMode === "tv_remote" && sourceType === "tv_remote" && (keyName === "DPAD_CENTER" || keyName === "ENTER")) {
                    const timeSlowReady = Boolean(
                        typeof game.isAbilityUnlocked === "function" &&
                        game.isAbilityUnlocked("timeSlow") &&
                        !(game.timeSlowCooldown > 0) &&
                        !(game.timeSlowTimer > 0)
                    );
                    if (!timeSlowReady) {
                        this.handleTvCenterAction(game, now);
                    } else {
                        if (this._okHoldTimer) {
                            clearTimeout(this._okHoldTimer);
                        }
                        this._okHoldArmedAt = now;
                        this._okHoldConsumed = false;
                        this._okHoldTimer = setTimeout(() => {
                            this._okHoldTimer = 0;
                            if (this._okHoldArmedAt > 0 && this.isGameplayActive() && window.game) {
                                this._okHoldConsumed = true;
                                this._okHoldArmedAt = 0;
                                if (typeof window.game.activateTimeSlow === "function") {
                                    window.game.activateTimeSlow();
                                }
                            }
                        }, 420);
                    }
                }
                if (sourceType === "gamepad" && GAMEPAD_BUTTON_IDS.indexOf(rawKeyName) !== -1) {
                    const eff = this.getEffectiveGamepadMap();
                    const hasCustom = this.hasCustomGamepadMap();
                    if (rawKeyName === eff.jump) {
                        game.input.jumpPressed = true;
                    }
                    if (rawKeyName === eff.fire) {
                        if (game.player && game.player.hasFire) game.input.firePressed = true;
                    }
                    if (rawKeyName === eff.dash || (!hasCustom && (rawKeyName === "BUTTON_R1" || rawKeyName === "BUTTON_R2"))) {
                        if (game.player && typeof game.isAbilityUnlocked === "function" && game.isAbilityUnlocked("dash")) {
                            game.player.tryDash(game);
                        } else if (game.player && game.player.hasFire) {
                            game.input.firePressed = true;
                        }
                    }
                    if (rawKeyName === eff.slam || (!hasCustom && rawKeyName === "BUTTON_L2")) {
                        if (game.player && typeof game.player.tryGroundSlam === "function") {
                            game.player.tryGroundSlam(game);
                        }
                    }
                    if (rawKeyName === eff.slow) {
                        if (typeof game.activateTimeSlow === "function") {
                            game.activateTimeSlow();
                        }
                    }
                }
            }
            if (isPlaying && !isRepeat && (
                keyName === "DPAD_LEFT" ||
                keyName === "DPAD_RIGHT" ||
                keyName === "DPAD_UP" ||
                (sourceType === "gamepad" && rawKeyName === this.getActionButtonId("jump"))
            )) {
                this.ensurePollActive();
                this.syncExternalHeldNow();
            }
        },

        handleNativeAxis(dirX, dirY, hatDirY, epoch) {
            if (typeof epoch === "number" && Number.isFinite(epoch)) {
                if (epoch < (this._lastNativeEpoch || 0)) return;
                this._lastNativeEpoch = epoch;
            }
            const now = Date.now();
            const prevHatY = this._nativeHatY || 0;
            this._nativeAxisX = dirX || 0;
            this._nativeAxisY = dirY || 0;
            this._nativeHatY = hatDirY || 0;
            if (this._nativeAxisX !== 0 || this._nativeAxisY !== 0 || this._nativeHatY !== 0) {
                this._lastNativeGamepadAt = now;
                this._nativeGamepadConnected = true;
                if (this._pendingPassiveGamepadName) {
                    const promotedName = this._pendingPassiveGamepadName;
                    this._pendingPassiveGamepadName = "";
                    this.handleGamepadDeviceChange(true, promotedName, false, true);
                } else {
                    this.restoreActiveGamepadName();
                    if (!this._padTransport) this._padTransport = "bluetooth_usb";
                    this.setInputMode("gamepad");
                    this.ensurePollActive();
                }
            }
            if (this.isGameplayActive() && now >= this._inputIgnoreUntil && window.game) {
                if (this._nativeHatY === -1 && prevHatY !== -1 && !this._nativeKeys.DPAD_UP && (now - (this._lastDpadJumpEdgeAt || 0)) >= 90) {
                    this._lastDpadJumpEdgeAt = now;
                    window.game.input.jumpPressed = true;
                }
                if (this._nativeHatY === 1 && prevHatY !== 1 && !this._nativeKeys.DPAD_DOWN && (now - (this._lastDpadSlamEdgeAt || 0)) >= 90) {
                    this._lastDpadSlamEdgeAt = now;
                    if (window.game.player && typeof window.game.player.tryGroundSlam === "function") {
                        window.game.player.tryGroundSlam(window.game);
                    }
                }
                this.syncExternalHeldNow();
            }
        },

        handleTvCenterAction(game, now = Date.now()) {
            if (!game || !game.player) return;
            if (game.player.hasFire) {
                game.input.firePressed = true;
            } else if (typeof game.isAbilityUnlocked === "function" && game.isAbilityUnlocked("dash")) {
                game.player.tryDash(game);
            } else if ((now - (this._lastOkHintAt || 0)) >= 4500 && typeof game.showQuickToast === "function") {
                this._lastOkHintAt = now;
                const hintTxt = (window.getMarinextUiText && window.getMarinextUiText(game.lang, "tvOkJumpHint"))
                    || "📺 Press ▲ Up to Jump! Hit [?] Blocks for 🔥 Fire";
                game.showQuickToast(hintTxt, "#00f2fe", 2600);
            }
        },

        getGamepadToastText(connected, name) {
            const lang = (window.game && window.game.lang) || "en";
            const bt = (k, vars) => (window.getMarinextBillingText ? window.getMarinextBillingText(lang, k, vars) : "");
            if (connected) {
                const vars = {
                    name: name || "Gamepad",
                    jump: this.getActionButtonLabel("jump"),
                    fire: this.getActionButtonLabel("fire"),
                    dash: this.getActionButtonLabel("dash"),
                    slam: this.getActionButtonLabel("slam"),
                    slow: this.getActionButtonLabel("slow")
                };
                const dyn = bt("gamepadConnectedToastDynamic", vars);
                if (dyn) return dyn;
                const swapped = this.isGamepadAbSwappedName(name);
                const key = swapped ? "gamepadConnectedToastSwapped" : "gamepadConnectedToast";
                const fallback = swapped
                    ? "🎮 Oyun Kolu Bağlandı ({name}): B Zıpla • X Ateş • A/R1 Atılma • L1 Darbe • Y Krono"
                    : "🎮 Oyun Kolu Bağlandı ({name}): A Zıpla • X Ateş • B/R1 Atılma • L1 Darbe • Y Krono";
                return bt(key, vars) || bt("gamepadConnectedToast", vars) || fallback.replace("{name}", name || "Gamepad");
            }
            return bt("gamepadDisconnectedToast") || "🎮 Oyun kolu bağlantısı kesildi — oyun duraklatıldı.";
        },

        isGamepadAbSwappedName(name) {
            if (this.gamepadAbSwapMode === "on") return true;
            if (this.gamepadAbSwapMode === "off") return false;
            return this.isNintendoGamepadName(name || this.activeGamepadName);
        },

        handleGamepadDeviceChange(connected, deviceName, isStartupProbe = false, fromNativeTrusted = false) {
            const cleanName = String(deviceName || "Gamepad").trim().slice(0, 64) || "Gamepad";
            if (connected) {
                if (!fromNativeTrusted && this.isLikelyNonGamepadName(cleanName)) return;
                if (fromNativeTrusted) {
                    this._nativeGamepadConnected = true;
                    this._lastNativeGamepadName = cleanName;
                }
                if (isStartupProbe && this.isTvMode) {
                    // Do not populate activeGamepadName/_padTransport or hijack tv_remote on passive boot probe
                    this._pendingPassiveGamepadName = cleanName;
                    return;
                }
                const alreadySamePadActive = Boolean(this.inputMode === "gamepad" && this.activeGamepadName === cleanName);
                this.activeGamepadName = cleanName;
                this._padTransport = "bluetooth_usb";
                this._pendingPassiveGamepadName = "";
                this.setInputMode("gamepad");
                if (window.MarinextTvPad && typeof window.MarinextTvPad.closeIntroShowcase === "function") {
                    window.MarinextTvPad.closeIntroShowcase(false);
                }
                this.ensurePollActive();
                this.scheduleFocusSync(50);
                if (this._lastGamepadConnLogged !== cleanName) {
                    this._lastGamepadConnLogged = cleanName;
                    if (window.MarinextAnalytics && typeof window.MarinextAnalytics.logEvent === "function") {
                        window.MarinextAnalytics.logEvent("tv_gamepad_connected", {
                            gamepad_name: cleanName,
                            pad_transport: "bluetooth_usb",
                            device_form_factor: this.getFormFactor()
                        });
                    }
                }
                if (!alreadySamePadActive && window.game && typeof window.game.showQuickToast === "function") {
                    window.game.showQuickToast(this.getGamepadToastText(true, cleanName), "#06d6a0", 4200);
                }
            } else {
                if (fromNativeTrusted) {
                    this._nativeGamepadConnected = false;
                    this._lastNativeGamepadName = "";
                }
                if (this.inputMode !== "gamepad") {
                    this._pendingPassiveGamepadName = "";
                    return;
                }
                this._pendingPassiveGamepadName = "";
                const prevName = this.activeGamepadName || cleanName;
                this.clearRuntimeInputs(220);
                if (this.isGameplayActive() && window.game && typeof window.game.pauseGame === "function") {
                    window.game.pauseGame();
                    this.scheduleFocusSync(60);
                }
                if (!this.hasConnectedHtml5Gamepad() && !this._phonePadActive) {
                    this.activeGamepadName = "";
                    this._padTransport = "";
                    this.setInputMode(this.getFallbackInputMode());
                } else if (this._phonePadActive) {
                    this.setInputMode(this.getFallbackInputMode());
                }
                if (window.MarinextAnalytics && typeof window.MarinextAnalytics.logEvent === "function") {
                    window.MarinextAnalytics.logEvent("tv_gamepad_disconnected", {
                        gamepad_name: prevName,
                        pad_transport: "bluetooth_usb",
                        device_form_factor: this.getFormFactor()
                    });
                }
                if (window.game && typeof window.game.showQuickToast === "function") {
                    window.game.showQuickToast(this.getGamepadToastText(false, prevName), "#fbbf24", 3600);
                }
            }
        },

        setPhonePadConnected(connected, padName, transport, sourceKind) {
            this._phonePadActive = Boolean(connected);
            if (connected) {
                this._inputIgnoreUntil = 0;
                this._nativeKeys = Object.create(null);
                this._phonePadState = { left: false, right: false, jump: false };
                this.activeGamepadName = String(padName || "Phone Gamepad").slice(0, 64);
                this._padTransport = transport || "webrtc_lan";
                this.setInputMode(sourceKind === "app_pad" ? "app_pad" : "phone_pad");
                this.ensureFocusObserverAttached();
                this.ensurePollActive();
                this.scheduleFocusSync(50);
            } else {
                this._phonePadState = { left: false, right: false, jump: false };
                if (window.game && typeof window.game.setExternalControllerHeld === "function") {
                    window.game.setExternalControllerHeld(false, false, false);
                }
                if (!this.hasConnectedHtml5Gamepad()) {
                    this.activeGamepadName = "";
                    this._padTransport = "";
                    this.setInputMode(this.getFallbackInputMode());
                }
            }
            if (window.MarinextTvPad && typeof window.MarinextTvPad.syncTvPadMapButtonUI === "function") {
                window.MarinextTvPad.syncTvPadMapButtonUI();
            }
        },

        setPhonePadState(buttonsObj) {
            if (!buttonsObj) return;
            this._phonePadActive = true;
            this._phonePadState.left = Boolean(buttonsObj.left);
            this._phonePadState.right = Boolean(buttonsObj.right);
            this._phonePadState.jump = Boolean(buttonsObj.jump);
            if (typeof this.syncExternalHeldNow === "function") {
                this.syncExternalHeldNow();
            }
            this.ensurePollActive();
        },

        setupInputListeners() {
            window.onMarinextNativeKey = (keyName, isDown, isRepeat, sourceType) => {
                this.handleNativeKey(keyName, Boolean(isDown), Boolean(isRepeat), sourceType || "tv_remote");
            };
            window.onMarinextNativeAxis = (ax, ay, hatY, epoch) => {
                this.handleNativeAxis(Number(ax) || 0, Number(ay) || 0, Number(hatY) || 0, epoch);
            };
            window.onMarinextGamepadDeviceChange = (connected, deviceName, isStartupProbe) => {
                this.handleGamepadDeviceChange(Boolean(connected), deviceName || "", Boolean(isStartupProbe), true);
            };

            window.addEventListener("gamepadconnected", (e) => {
                if (!this.isRealHtml5Gamepad(e && e.gamepad)) return;
                this._hasHtml5Gamepad = true;
                const gpId = (e && e.gamepad && e.gamepad.id) ? String(e.gamepad.id).slice(0, 64) : "Gamepad";
                this.handleGamepadDeviceChange(true, gpId);
            });

            window.addEventListener("gamepaddisconnected", (e) => {
                if (e && e.gamepad && this.isLikelyNonGamepadName(e.gamepad.id)) return;
                if (this.inputMode !== "gamepad") return;
                this._hasHtml5Gamepad = this.hasConnectedHtml5Gamepad();
                const gpId = (e && e.gamepad && e.gamepad.id) ? String(e.gamepad.id).slice(0, 64) : (this.activeGamepadName || "Gamepad");
                if (!this._hasHtml5Gamepad) {
                    this.handleGamepadDeviceChange(false, gpId);
                }
            });

            // Restore touch controls immediately when user taps screen on non-TV devices
            window.addEventListener("touchstart", () => {
                if (!this.isTvMode && !this._phonePadActive && this.inputMode !== "touch") {
                    this.setInputMode("touch");
                }
            }, { passive: true });

            // Browser / Desktop / Foldable Hardware Keyboard D-Pad & Gameplay support
            window.addEventListener("keydown", (e) => {
                if (this.isRemapCaptureActive()) {
                    if (e.code === "Escape" || e.code === "Backspace") {
                        e.preventDefault();
                        e.stopPropagation();
                        this.armMenuInputGuard(320);
                        this.cancelGamepadCapture("cancelled");
                    }
                    return;
                }
                const active = document.activeElement;
                if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA")) {
                    if (e.code === "Escape") {
                        e.preventDefault();
                        this.triggerBack();
                    }
                    return;
                }

                const game = window.game;
                const isPlaying = this.isGameplayActive();
                if (isPlaying) {
                    const kbGameCodes = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "KeyA", "KeyD", "KeyW", "KeyS", "Space", "KeyF", "ShiftLeft", "ShiftRight", "KeyQ", "KeyE", "KeyX", "KeyZ", "KeyK", "KeyC"]);
                    const kbOnlyCodes = new Set(["KeyA", "KeyD", "KeyW", "KeyS", "Space", "KeyF", "ShiftLeft", "ShiftRight", "KeyQ", "KeyE", "KeyX", "KeyZ", "KeyK", "KeyC"]);
                    if (
                        (this.isTvMode ? kbOnlyCodes.has(e.code) : kbGameCodes.has(e.code)) &&
                        this.inputMode !== "gamepad" &&
                        this.inputMode !== "phone_pad" &&
                        this.inputMode !== "app_pad"
                    ) {
                        this.setInputMode("keyboard");
                    }
                    if (this.isTvMode && this.inputMode === "tv_remote" && !window.MarinextCloudBridge && !e.repeat && (e.code === "Enter" || e.code === "NumpadEnter") && game) {
                        this.handleTvCenterAction(game, Date.now());
                    }
                    return;
                }

                // Menu navigation via Keyboard (TV + Foldables/Tablets/Desktop Tier 2 Compliance)
                const isNavCode = (e.code === "ArrowUp" || e.code === "ArrowDown" || e.code === "ArrowLeft" || e.code === "ArrowRight" || e.code === "Enter" || e.code === "NumpadEnter" || e.code === "Space" || e.code === "Escape" || e.code === "Backspace");
                if (!isNavCode) return;
                if (!this.isTvMode && !this.focusedEl && (e.code === "Space" || e.code === "Enter" || e.code === "NumpadEnter")) {
                    return;
                }
                if ((!this.isTvMode || e.code === "Space") && this.inputMode !== "gamepad" && this.inputMode !== "phone_pad" && this.inputMode !== "app_pad") {
                    this.setInputMode("keyboard");
                }

                if (e.code === "ArrowUp") {
                    e.preventDefault();
                    e.stopPropagation();
                    this.moveFocus("up");
                } else if (e.code === "ArrowDown") {
                    e.preventDefault();
                    e.stopPropagation();
                    this.moveFocus("down");
                } else if (e.code === "ArrowLeft") {
                    e.preventDefault();
                    e.stopPropagation();
                    this.moveFocus("left");
                } else if (e.code === "ArrowRight") {
                    e.preventDefault();
                    e.stopPropagation();
                    this.moveFocus("right");
                } else if (e.code === "Enter" || e.code === "NumpadEnter" || (this.isTvMode && e.code === "Space")) {
                    e.preventDefault();
                    e.stopPropagation();
                    if (!e.repeat) {
                        this.activateFocused();
                    }
                } else if (e.code === "Escape" || (this.isTvMode && e.code === "Backspace")) {
                    e.preventDefault();
                    e.stopPropagation();
                    if (!e.repeat && Date.now() >= (this._menuInputIgnoreUntil || 0)) {
                        this.triggerBack();
                    }
                }
            }, true);
        },

        readHtml5GamepadState() {
            if (!navigator || typeof navigator.getGamepads !== "function") return null;
            let pads;
            try {
                pads = navigator.getGamepads();
            } catch (e) {
                return null;
            }
            if (!pads) return null;

            const eff = this.getEffectiveGamepadMap();
            const hasCustom = this.hasCustomGamepadMap();
            const swapAb = this.isAbSwapped();
            const buildPadState = (gp, idx) => {
                const ax = gp.axes && gp.axes.length > 0 ? gp.axes[0] : 0;
                const ay = gp.axes && gp.axes.length > 1 ? gp.axes[1] : 0;
                const btn = (bIdx) => Boolean(gp.buttons && gp.buttons[bIdx] && (gp.buttons[bIdx].pressed || gp.buttons[bIdx].value > 0.45));

                const left = ax < -0.26 || btn(14);
                const right = ax > 0.26 || btn(15);
                const up = ay < -0.4 || btn(12);
                const down = ay > 0.65 || btn(13);
                const dpadUp = btn(12);

                const jumpIdx = GAMEPAD_HTML5_INDEX[eff.jump] !== undefined ? GAMEPAD_HTML5_INDEX[eff.jump] : 0;
                const fireIdx = GAMEPAD_HTML5_INDEX[eff.fire] !== undefined ? GAMEPAD_HTML5_INDEX[eff.fire] : 2;
                const dashIdx = GAMEPAD_HTML5_INDEX[eff.dash] !== undefined ? GAMEPAD_HTML5_INDEX[eff.dash] : 1;
                const slamIdx = GAMEPAD_HTML5_INDEX[eff.slam] !== undefined ? GAMEPAD_HTML5_INDEX[eff.slam] : 4;
                const slowIdx = GAMEPAD_HTML5_INDEX[eff.slow] !== undefined ? GAMEPAD_HTML5_INDEX[eff.slow] : 3;

                const logA = swapAb ? btn(1) : btn(0);
                const logB = swapAb ? btn(0) : btn(1);
                const gpJump = btn(jumpIdx);
                const gpFire = btn(fireIdx);
                const gpDash = btn(dashIdx) || (!hasCustom && (btn(5) || btn(7)));
                const gpSlam = btn(slamIdx) || (!hasCustom && btn(6)) || down;
                const gpSlow = btn(slowIdx);

                return {
                    padIndex: idx,
                    padId: gp.id || "",
                    left,
                    right,
                    up,
                    down,
                    dpadUp,
                    jump: gpJump,
                    fire: gpFire,
                    dash: gpDash,
                    slam: gpSlam,
                    slow: gpSlow,
                    pause: btn(9),
                    confirm: logA,
                    back: logB,
                    hasAny: left || right || up || down || btn(0) || btn(1) || btn(2) || btn(3) || btn(4) || btn(5) || btn(6) || btn(7) || btn(9),
                    gp
                };
            };

            let activeCandidate = null;
            let activeFallback = null;
            for (let i = 0; i < pads.length; i++) {
                const gp = pads[i];
                if (!this.isRealHtml5Gamepad(gp)) continue;
                const st = buildPadState(gp, i);
                if (i === this._activeHtml5PadIndex) {
                    activeCandidate = st;
                } else if (!activeFallback || (!activeFallback.hasAny && st.hasAny)) {
                    activeFallback = st;
                }
            }

            let chosen = activeCandidate || activeFallback;
            if (!chosen) {
                this._activeHtml5PadIndex = -1;
                return null;
            }
            if (activeCandidate && !activeCandidate.hasAny && activeFallback && activeFallback.hasAny) {
                chosen = activeFallback;
                this._activeHtml5PadIndex = chosen.padIndex;
                this._gpPrev.jump = false;
                this._gpPrev.fire = false;
                this._gpPrev.dash = false;
                this._gpPrev.slam = false;
                this._gpPrev.slow = false;
                this._gpPrev.pause = false;
                this._gpPrev.menuConfirm = true;
                this._gpPrev.menuBack = true;
            } else if (this._activeHtml5PadIndex !== chosen.padIndex) {
                this._activeHtml5PadIndex = chosen.padIndex;
            }

            if (!this.activeGamepadName && chosen.padId) {
                this.activeGamepadName = String(chosen.padId).slice(0, 64);
            }
            if (!this._padTransport && chosen.hasAny) {
                this._padTransport = "bluetooth_usb";
            }
            return chosen;
        },

        isMenuActive() {
            return !this.isGameplayActive();
        },

        hasAnyNativeKey() {
            for (const k in this._nativeKeys) {
                if (this._nativeKeys[k]) return true;
            }
            return false;
        },

        pollFrame() {
            const game = window.game;
            if (!game) return false;

            const gp = this._hasHtml5Gamepad ? this.readHtml5GamepadState() : null;
            if (gp && gp.gp && gp.gp.buttons) {
                let boundIdx = -1;
                for (let b = 0; b < 8; b++) {
                    const pressed = Boolean(gp.gp.buttons[b] && (gp.gp.buttons[b].pressed || gp.gp.buttons[b].value > 0.45));
                    if (this.isRemapCaptureActive() && pressed && !this._gpRawPrev[b] && boundIdx === -1) {
                        boundIdx = b;
                    }
                    this._gpRawPrev[b] = pressed;
                }
                if (this.isRemapCaptureActive()) {
                    if (boundIdx !== -1) {
                        const targetAction = this._remapCaptureAction;
                        const btnId = GAMEPAD_BUTTON_IDS[boundIdx];
                        const cb = this._remapCaptureCb;
                        this.setCustomActionButton(targetAction, btnId);
                        this.armMenuInputGuard(360);
                        this._gpPrev.menuConfirm = true;
                        this._gpPrev.menuBack = true;
                        if (this._remapCaptureTimer) {
                            clearTimeout(this._remapCaptureTimer);
                            this._remapCaptureTimer = 0;
                        }
                        this._remapCaptureAction = "";
                        this._remapCaptureCb = null;
                        if (cb) {
                            try {
                                cb({ status: "bound", action: targetAction, button: btnId });
                            } catch (e) {}
                        }
                    }
                    return false;
                }
            } else if (this.isRemapCaptureActive()) {
                return false;
            }
            if (gp && gp.hasAny) {
                this.setInputMode("gamepad");
            }

            const hasNativeHeld = this.hasAnyNativeKey();
            const hasExternalController = Boolean(this.isTvMode || gp || this._hasHtml5Gamepad || this.inputMode === "gamepad" || hasNativeHeld || this._nativeAxisX !== 0 || this._nativeAxisY !== 0 || this._nativeHatY !== 0 || this._phonePadActive);
            if (!hasExternalController) {
                return false;
            }

            const wasPlaying = this._lastReportedGameplay;
            const isPlaying = this.isGameplayActive();
            this.syncGameplayBridgeFlag(isPlaying);
            const now = Date.now();
            const suppressHtml5Dupes = (now - (this._lastNativeGamepadAt || 0)) < 1500;

            if (wasPlaying === true && !isPlaying && gp) {
                this._gpPrev.menuConfirm = Boolean(gp.confirm || gp.jump);
                this._gpPrev.menuBack = Boolean(gp.back);
            } else if (wasPlaying === false && isPlaying && gp) {
                this._gpPrev.jump = Boolean(gp.jump || gp.dpadUp);
                this._gpPrev.fire = Boolean(gp.fire);
                this._gpPrev.dash = Boolean(gp.dash);
                this._gpPrev.slam = Boolean(gp.slam);
                this._gpPrev.slow = Boolean(gp.slow);
                this._gpPrev.pause = Boolean(gp.pause);
            }

            if (!isPlaying) {
                // Menu navigation from Native Joystick Axes or (if native bridge inactive) HTML5 Gamepad
                let dir = "";
                if (this._nativeAxisY < 0) dir = "up";
                else if (this._nativeAxisY > 0) dir = "down";
                else if (this._nativeAxisX < 0) dir = "left";
                else if (this._nativeAxisX > 0) dir = "right";
                if (!dir && gp && !suppressHtml5Dupes) {
                    if (gp.up) dir = "up";
                    else if (gp.down) dir = "down";
                    else if (gp.left) dir = "left";
                    else if (gp.right) dir = "right";
                }

                if (dir) {
                    if (dir !== this._gpPrev.menuDir) {
                        this._gpPrev.menuDir = dir;
                        this._gpPrev.menuDirNextAt = now + 320;
                        if (!(dir === this._lastMenuStepDir && this._lastMenuStepSource === "key" && (now - (this._lastMenuStepAt || 0)) < 160)) {
                            this._lastMenuStepDir = dir;
                            this._lastMenuStepAt = now;
                            this._lastMenuStepSource = "axis";
                            this.moveFocus(dir);
                        }
                    } else if (now >= this._gpPrev.menuDirNextAt) {
                        this._gpPrev.menuDirNextAt = now + 135;
                        this._lastMenuStepDir = dir;
                        this._lastMenuStepAt = now;
                        this._lastMenuStepSource = "axis";
                        this.moveFocus(dir);
                    }
                } else {
                    this._gpPrev.menuDir = "";
                }

                const confirmNow = Boolean(gp && gp.confirm);
                if (!suppressHtml5Dupes && confirmNow && !this._gpPrev.menuConfirm && now >= (this._menuInputIgnoreUntil || 0)) {
                    this.activateFocused();
                }
                this._gpPrev.menuConfirm = confirmNow;

                const backNow = Boolean(gp && gp.back);
                if (!suppressHtml5Dupes && backNow && !this._gpPrev.menuBack && now >= (this._menuInputIgnoreUntil || 0)) {
                    this.triggerBack();
                }
                this._gpPrev.menuBack = backNow;

                const pauseNow = Boolean(gp && gp.pause);
                if (!suppressHtml5Dupes && pauseNow && !this._gpPrev.pause && game.state === "paused") {
                    game.resumeGame();
                    this.scheduleFocusSync(80);
                }
                this._gpPrev.pause = pauseNow;

                if (typeof game.setExternalControllerHeld === "function") {
                    game.setExternalControllerHeld(false, false, false);
                }
                return false;
            }

            // Gameplay continuous input merge (Native Keys + Native Axes + HTML5 Gamepad + Remote Momentum)
            this.applyGameplayHeldInputs(gp, now, suppressHtml5Dupes);

            if (gp) {
                if (!suppressHtml5Dupes) {
                    const gpJumpNow = Boolean(gp.jump || gp.dpadUp);
                    if (gpJumpNow && !this._gpPrev.jump) {
                        game.input.jumpPressed = true;
                    }
                    if (gp.fire && !this._gpPrev.fire && game.player && game.player.hasFire) {
                        game.input.firePressed = true;
                    }
                    if (gp.dash && !this._gpPrev.dash) {
                        if (game.player && typeof game.isAbilityUnlocked === "function" && game.isAbilityUnlocked("dash")) {
                            game.player.tryDash(game);
                        } else if (game.player && game.player.hasFire) {
                            game.input.firePressed = true;
                        }
                    }
                    if (gp.slam && !this._gpPrev.slam && game.player && typeof game.player.tryGroundSlam === "function") {
                        game.player.tryGroundSlam(game);
                    }
                    if (gp.slow && !this._gpPrev.slow && typeof game.activateTimeSlow === "function") {
                        game.activateTimeSlow();
                    }
                    if (gp.pause && !this._gpPrev.pause) {
                        game.pauseGame();
                        this.scheduleFocusSync(80);
                    }
                }

                this._gpPrev.jump = Boolean(gp.jump || gp.dpadUp);
                this._gpPrev.fire = gp.fire;
                this._gpPrev.dash = gp.dash;
                this._gpPrev.slam = gp.slam;
                this._gpPrev.slow = gp.slow;
                this._gpPrev.pause = gp.pause;
            }
            return true;
        },

        applyGameplayHeldInputs(gp, now = Date.now(), suppressHtml5Dupes = false) {
            const game = window.game;
            if (!game) return;
            if (now < this._inputIgnoreUntil) {
                this._rawRemoteLeft = false;
                this._rawRemoteRight = false;
                if (typeof game.setExternalControllerHeld === "function") {
                    game.setExternalControllerHeld(false, false, false);
                }
                return;
            }
            if (this._phonePadActive && window.MarinextTvPad && window.MarinextTvPad.hostState === "connected") {
                const lastAct = Number(window.MarinextTvPad._hostLastActivityAt) || 0;
                const pad = this._phonePadState;
                const padTimeoutMs = window.MarinextTvPad.hostTransport === "firebase_relay" ? 1800 : 1450;
                if ((pad.left || pad.right || pad.jump) && lastAct > 0 && (now - lastAct) > padTimeoutMs) {
                    this._phonePadState = { left: false, right: false, jump: false };
                }
            }
            const useGp = Boolean(gp && !suppressHtml5Dupes);
            let heldLeft = Boolean(this._nativeKeys.DPAD_LEFT || this._nativeAxisX < 0 || (useGp && gp.left) || (this._phonePadActive && this._phonePadState.left));
            let heldRight = Boolean(this._nativeKeys.DPAD_RIGHT || this._nativeAxisX > 0 || (useGp && gp.right) || (this._phonePadActive && this._phonePadState.right));
            let heldJump = Boolean(
                this._nativeKeys.DPAD_UP ||
                this._rawNativeKeys[this.getActionButtonId("jump")] ||
                this._nativeHatY < 0 ||
                (useGp && (gp.jump || gp.dpadUp)) ||
                (this._phonePadActive && this._phonePadState.jump)
            );
            this._rawRemoteLeft = heldLeft;
            this._rawRemoteRight = heldRight;

            if (this.inputMode === "tv_remote") {
                const p = game.player;
                const onGroundNow = Boolean(p && p.onGround);
                const justLanded = Boolean(onGroundNow && !this._irPrevOnGround);
                this._irPrevOnGround = onGroundNow;

                if (this._irBridgeDir !== 0) {
                    const oppHeld = (this._irBridgeDir > 0 && heldLeft) || (this._irBridgeDir < 0 && heldRight);
                    if (now > this._irBridgeUntil || oppHeld || justLanded || this._nativeKeys.DPAD_DOWN) {
                        this._irBridgeDir = 0;
                        this._irBridgeUntil = 0;
                        if (justLanded) {
                            this._irRunChainDir = 0;
                            this._irRunChainCount = 0;
                            this._irRunChainAt = 0;
                        }
                    } else if (!heldLeft && !heldRight) {
                        if (this._irBridgeDir < 0) heldLeft = true;
                        else heldRight = true;
                    }
                } else if (justLanded) {
                    this._irRunChainDir = 0;
                    this._irRunChainCount = 0;
                    this._irRunChainAt = 0;
                }

                if (this.tvRemoteAssistMode === "auto_run" && this._autoRunDir !== 0 && !heldLeft && !heldRight) {
                    if (this._autoRunDir < 0) heldLeft = true;
                    else heldRight = true;
                }
                if (this._remoteAirAssistDir !== 0) {
                    const gravDir = (p && p.inReverseGravity) ? -1 : 1;
                    const vySigned = p ? (p.vy * gravDir) : 0;
                    if (p && !p.onGround && vySigned < -6.5) {
                        this._remoteAirAssistLaunched = true;
                    }
                    const reversing = (this._remoteAirAssistDir > 0 && heldLeft) || (this._remoteAirAssistDir < 0 && heldRight);
                    const landedWithoutLaunch = Boolean(!this._remoteAirAssistLaunched && p && p.onGround && now > this._remoteAirAssistStartedAt + 200);
                    const hitWall = Boolean(p && p.onWall !== 0);
                    const specialPhysics = Boolean(p && ((p.springBoostTimer || 0) > 0 || p.inLowGravity || p.inUnderwater || p.inReverseGravity));
                    let landingOnPlatform = false;
                    if (this._remoteAirAssistLaunched && p && !p.onGround && vySigned >= TV_REMOTE_TUNING.landingVy && !p.inReverseGravity) {
                        const pCenterX = p.x + p.w * 0.5;
                        const pyBot = p.y + p.h;
                        landingOnPlatform = checkSolidList(game.solids, pCenterX, pyBot, TV_REMOTE_TUNING.landingDistPx)
                            || checkSolidList(game.movingPlatforms, pCenterX, pyBot, TV_REMOTE_TUNING.landingDistPx)
                            || checkSolidList(game.crumblePlatforms, pCenterX, pyBot, TV_REMOTE_TUNING.landingDistPx);
                    }
                    const reachedArcCutoff = Boolean(this._remoteAirAssistLaunched && p && (p.onGround || landingOnPlatform));
                    if (reachedArcCutoff || landedWithoutLaunch || hitWall || specialPhysics || this._nativeKeys.DPAD_DOWN || now > this._remoteAirAssistUntil || reversing) {
                        this._remoteAirAssistDir = 0;
                        this._remoteAirAssistUntil = 0;
                        this._remoteAirAssistLaunched = false;
                    } else if (!heldLeft && !heldRight) {
                        if (this._remoteAirAssistDir < 0) heldLeft = true;
                        else heldRight = true;
                    }
                }
            }

            if (typeof game.setExternalControllerHeld === "function") {
                game.setExternalControllerHeld(heldLeft, heldRight, heldJump);
            }
        },

        syncExternalHeldNow() {
            if (!this.isGameplayActive()) return;
            this.applyGameplayHeldInputs(null, Date.now());
        },

        hasConnectedHtml5Gamepad() {
            if (!navigator || typeof navigator.getGamepads !== "function") return false;
            try {
                const pads = navigator.getGamepads();
                if (!pads) return false;
                for (let i = 0; i < pads.length; i++) {
                    if (this.isRealHtml5Gamepad(pads[i])) return true;
                }
            } catch (e) {}
            return false;
        },

        shouldPollRaf(cachedPlaying) {
            const hasNativeHeld = this.hasAnyNativeKey();
            const hasExt = Boolean(this._hasHtml5Gamepad || this.inputMode === "gamepad" || hasNativeHeld || this._nativeAxisX !== 0 || this._nativeAxisY !== 0 || this._nativeHatY !== 0 || this._phonePadActive);
            if (!this.isTvMode) {
                return hasExt;
            }
            if (hasExt) return true;
            return typeof cachedPlaying === "boolean" ? cachedPlaying : this.isGameplayActive();
        },

        ensurePollActive() {
            if (this._rafId || !this.shouldPollRaf()) return;
            const step = () => {
                this._rafId = 0;
                this._pollTicks = (this._pollTicks || 0) + 1;
                let playingNow = false;
                try {
                    playingNow = Boolean(this.pollFrame());
                } catch (e) {}
                if (this.shouldPollRaf(playingNow)) {
                    this._rafId = window.requestAnimationFrame(step);
                }
            };
            this._rafId = window.requestAnimationFrame(step);
        },

        startPollLoop() {
            this._hasHtml5Gamepad = this.hasConnectedHtml5Gamepad();
            if (this.shouldPollRaf()) {
                this.ensurePollActive();
            }
            if (!this._probeTimer) {
                this._probeTimer = window.setInterval(() => {
                    if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.hasConnectedGamepad === "function") {
                        try {
                            this._nativeGamepadConnected = Boolean(window.MarinextCloudBridge.hasConnectedGamepad());
                        } catch (e) {}
                    }
                    this._hasHtml5Gamepad = this.hasConnectedHtml5Gamepad();
                    if (this.shouldPollRaf()) {
                        this.ensurePollActive();
                    }
                }, 1500);
            }
        }
    };

    window.MarinextTV = MarinextTV;
    MarinextTV.init();
})(window, document);
