// ============================================================================
// Marinext 2100 - Zero-Warning Phone & Tablet Companion Controller (TV Host + App Client)
// Pure-JS ISO QR Generator + WebRTC LAN P2P DataChannel + Firebase RTDB Fallback
// ============================================================================
(function (window, document) {
    "use strict";

    const RTDB_PAD_BASE = "https://marinext-2100-default-rtdb.europe-west1.firebasedatabase.app/tv_pad_sessions";
    const KUMANDA_BASE_URL = "https://cgstudiohome.com/kumanda/";

    // ------------------------------------------------------------------------
    // Minimal ISO-18004 Pure-JS QR Code Encoder (Byte Mode, ECC-L Versions 1..5)
    // Guaranteed single Reed-Solomon block per version -> fast, compact, offline
    // ------------------------------------------------------------------------
    const QR_SPECS = {
        1: { size: 21, total: 26, data: 19, ec: 7, maxBytes: 17, align: [], rem: 0 },
        2: { size: 25, total: 44, data: 34, ec: 10, maxBytes: 32, align: [6, 18], rem: 7 },
        3: { size: 29, total: 70, data: 55, ec: 15, maxBytes: 53, align: [6, 22], rem: 7 },
        4: { size: 33, total: 100, data: 80, ec: 20, maxBytes: 78, align: [6, 26], rem: 7 },
        5: { size: 37, total: 134, data: 108, ec: 26, maxBytes: 106, align: [6, 30], rem: 7 }
    };

    const GF_EXP = new Uint8Array(512);
    const GF_LOG = new Uint8Array(256);
    (function initGalois() {
        let x = 1;
        for (let i = 0; i < 255; i++) {
            GF_EXP[i] = x;
            GF_LOG[x] = i;
            x <<= 1;
            if (x & 0x100) x ^= 0x11d;
        }
        for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
    })();

    function gfMul(a, b) {
        if (a === 0 || b === 0) return 0;
        return GF_EXP[GF_LOG[a] + GF_LOG[b]];
    }

    function rsComputeEcc(dataBytes, ecCount) {
        let gen = [1];
        for (let i = 0; i < ecCount; i++) {
            const root = GF_EXP[i];
            const next = new Array(gen.length + 1).fill(0);
            for (let j = 0; j < gen.length; j++) {
                next[j] ^= gen[j];
                next[j + 1] ^= gfMul(gen[j], root);
            }
            gen = next;
        }
        const rem = new Array(ecCount).fill(0);
        for (let i = 0; i < dataBytes.length; i++) {
            const factor = dataBytes[i] ^ rem[0];
            rem.shift();
            rem.push(0);
            for (let j = 0; j < ecCount; j++) {
                rem[j] ^= gfMul(gen[j + 1], factor);
            }
        }
        return rem;
    }

    function computeQrFormatBits(mask) {
        // ECC Level L = 01 (binary)
        const data = (1 << 3) | (mask & 7);
        let rem = data;
        for (let i = 0; i < 10; i++) {
            rem = (rem << 1) ^ (((rem >> 9) & 1) * 0x537);
        }
        const bits = ((data << 10) | rem) ^ 0x5412;
        return bits;
    }

    function applyMaskBit(mask, r, c) {
        switch (mask) {
            case 0: return ((r + c) & 1) === 0;
            case 1: return (r & 1) === 0;
            case 2: return (c % 3) === 0;
            case 3: return ((r + c) % 3) === 0;
            case 4: return (((r >> 1) + Math.floor(c / 3)) & 1) === 0;
            case 5: return ((r * c) % 2 + (r * c) % 3) === 0;
            case 6: return ((((r * c) % 2) + ((r * c) % 3)) % 2) === 0;
            case 7: return ((((r + c) % 2) + ((r * c) % 3)) % 2) === 0;
            default: return false;
        }
    }

    function scoreQrMatrix(mat, size) {
        let penalty = 0;
        for (let r = 0; r < size; r++) {
            let run = 1;
            for (let c = 1; c < size; c++) {
                if (mat[r][c] === mat[r][c - 1]) {
                    run++;
                    if (run === 5) penalty += 3;
                    else if (run > 5) penalty++;
                } else {
                    run = 1;
                }
            }
        }
        for (let c = 0; c < size; c++) {
            let run = 1;
            for (let r = 1; r < size; r++) {
                if (mat[r][c] === mat[r - 1][c]) {
                    run++;
                    if (run === 5) penalty += 3;
                    else if (run > 5) penalty++;
                } else {
                    run = 1;
                }
            }
        }
        for (let r = 0; r < size - 1; r++) {
            for (let c = 0; c < size - 1; c++) {
                const v = mat[r][c];
                if (v === mat[r][c + 1] && v === mat[r + 1][c] && v === mat[r + 1][c + 1]) {
                    penalty += 3;
                }
            }
        }
        let dark = 0;
        for (let r = 0; r < size; r++) {
            for (let c = 0; c < size; c++) {
                if (mat[r][c]) dark++;
            }
        }
        const pct = Math.abs(Math.floor((dark * 100) / (size * size)) - 50);
        penalty += Math.floor(pct / 5) * 10;
        return penalty;
    }

    function encodeQrMatrix(text) {
        const bytes = typeof TextEncoder !== "undefined"
            ? Array.from(new TextEncoder().encode(text))
            : Array.from(text, (ch) => ch.charCodeAt(0) & 0xff);

        let ver = 0;
        for (let v = 1; v <= 5; v++) {
            if (bytes.length <= QR_SPECS[v].maxBytes) {
                ver = v;
                break;
            }
        }
        if (!ver) return null;

        const spec = QR_SPECS[ver];
        const bits = [];
        const pushBits = (val, len) => {
            for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
        };

        // Byte mode (0100) + 8-bit length
        pushBits(4, 4);
        pushBits(bytes.length, 8);
        for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

        const maxDataBits = spec.data * 8;
        const termLen = Math.min(4, maxDataBits - bits.length);
        for (let i = 0; i < termLen; i++) bits.push(0);
        while (bits.length % 8 !== 0) bits.push(0);

        const codewords = [];
        for (let i = 0; i < bits.length; i += 8) {
            let b = 0;
            for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
            codewords.push(b);
        }
        let padToggle = 0;
        while (codewords.length < spec.data) {
            codewords.push(padToggle === 0 ? 0xec : 0x11);
            padToggle ^= 1;
        }

        const ecc = rsComputeEcc(codewords, spec.ec);
        const allBytes = codewords.concat(ecc);
        const streamBits = [];
        for (let i = 0; i < allBytes.length; i++) {
            for (let b = 7; b >= 0; b--) streamBits.push((allBytes[i] >>> b) & 1);
        }
        for (let i = 0; i < spec.rem; i++) streamBits.push(0);

        const N = spec.size;
        const base = Array.from({ length: N }, () => new Array(N).fill(0));
        const isFunc = Array.from({ length: N }, () => new Array(N).fill(false));

        const setFunc = (r, c, dark) => {
            if (r < 0 || c < 0 || r >= N || c >= N) return;
            base[r][c] = dark ? 1 : 0;
            isFunc[r][c] = true;
        };

        const placeFinder = (top, left) => {
            for (let dr = -1; dr <= 7; dr++) {
                for (let dc = -1; dc <= 7; dc++) {
                    const r = top + dr;
                    const c = left + dc;
                    if (r < 0 || c < 0 || r >= N || c >= N) continue;
                    const inSep = dr === -1 || dr === 7 || dc === -1 || dc === 7;
                    const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
                    const inCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
                    setFunc(r, c, !inSep && (onBorder || inCenter));
                }
            }
        };

        placeFinder(0, 0);
        placeFinder(0, N - 7);
        placeFinder(N - 7, 0);

        // Alignment patterns
        const ap = spec.align;
        for (let i = 0; i < ap.length; i++) {
            for (let j = 0; j < ap.length; j++) {
                const ar = ap[i];
                const ac = ap[j];
                if (isFunc[ar][ac]) continue;
                for (let dr = -2; dr <= 2; dr++) {
                    for (let dc = -2; dc <= 2; dc++) {
                        const dist = Math.max(Math.abs(dr), Math.abs(dc));
                        setFunc(ar + dr, ac + dc, dist === 0 || dist === 2);
                    }
                }
            }
        }

        // Timing patterns
        for (let i = 8; i < N - 8; i++) {
            if (!isFunc[6][i]) setFunc(6, i, (i & 1) === 0);
            if (!isFunc[i][6]) setFunc(i, 6, (i & 1) === 0);
        }

        // Dark module & reserve format cells
        setFunc(N - 8, 8, true);
        for (let i = 0; i <= 8; i++) {
            if (!isFunc[8][i]) setFunc(8, i, false);
            if (!isFunc[i][8]) setFunc(i, 8, false);
        }
        for (let i = 0; i < 8; i++) {
            setFunc(8, N - 1 - i, false);
            if (i < 7) setFunc(N - 1 - i, 8, false);
        }

        // Zigzag placement
        let bitIdx = 0;
        let up = true;
        for (let rightCol = N - 1; rightCol >= 1; rightCol -= 2) {
            if (rightCol === 6) rightCol = 5;
            for (let step = 0; step < N; step++) {
                const r = up ? (N - 1 - step) : step;
                for (let dx = 0; dx < 2; dx++) {
                    const c = rightCol - dx;
                    if (!isFunc[r][c]) {
                        base[r][c] = bitIdx < streamBits.length ? streamBits[bitIdx] : 0;
                        bitIdx++;
                    }
                }
            }
            up = !up;
        }

        let bestMask = 0;
        let bestPenalty = Infinity;
        let bestMat = null;

        for (let mask = 0; mask < 8; mask++) {
            const mat = base.map((row, r) => row.map((v, c) => (isFunc[r][c] ? v : (applyMaskBit(mask, r, c) ? (v ^ 1) : v))));
            const fmt = computeQrFormatBits(mask);
            for (let i = 0; i < 15; i++) {
                const bit = (fmt >>> i) & 1;
                if (i < 6) mat[i][8] = bit;
                else if (i < 8) mat[i + 1][8] = bit;
                else mat[N - 15 + i][8] = bit;

                if (i < 8) mat[8][N - i - 1] = bit;
                else if (i < 9) mat[8][15 - i] = bit;
                else mat[8][14 - i] = bit;
            }
            mat[N - 8][8] = 1;
            const p = scoreQrMatrix(mat, N);
            if (p < bestPenalty) {
                bestPenalty = p;
                bestMask = mask;
                bestMat = mat;
            }
        }
        return bestMat;
    }

    function renderQrSvg(text, sizePx = 196) {
        const mat = encodeQrMatrix(text);
        if (!mat) return "";
        const n = mat.length;
        const quiet = 2;
        const total = n + quiet * 2;
        let pathD = "";
        for (let r = 0; r < n; r++) {
            for (let c = 0; c < n; c++) {
                if (mat[r][c]) {
                    pathD += `M${c + quiet},${r + quiet}h1v1h-1z`;
                }
            }
        }
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${sizePx}" height="${sizePx}" shape-rendering="crispEdges" role="img" aria-label="QR Code"><rect width="${total}" height="${total}" rx="2" fill="#ffffff"/><path d="${pathD}" fill="#050711"/></svg>`;
    }

    // ------------------------------------------------------------------------
    // Localized Strings Helper
    // ------------------------------------------------------------------------
    function txt(key, vars) {
        const lang = (window.game && window.game.lang) || "en";
        if (window.getMarinextBillingText) {
            const res = window.getMarinextBillingText(lang, key, vars);
            if (res) return res;
        }
        const fallback = {
            tvPadStatusWaiting: "📱 Waiting for phone... Enter the 4-digit PIN or scan the QR code.",
            tvPadStatusHandshake: "🔄 Phone detected, connecting...",
            tvPadStatusConnectedP2P: "🟢 Connected (Direct Wi-Fi • {ms} ms)",
            tvPadStatusConnectedRelay: "🟡 Connected (Remote • {ms} ms)",
            tvPadConnectedToast: "📱 Phone Controller Connected ({mode})!",
            tvPadDisconnectedToast: "📱 Phone controller disconnected.",
            tvPadStandbyToast: "📱 Phone link paused — game held safely. Reconnect with PIN {code}.",
            mobilePadStatusEnterCode: "Enter the 4-digit code shown on your TV.",
            mobilePadStatusConnecting: "🔄 Connecting to TV...",
            mobilePadStatusConnected: "🟢 Connected to TV ({transport} • {ms} ms)",
            mobilePadStatusError: "⚠️ No active TV session found for that code. Check your TV screen.",
            mpadDisconnectedNotice: "⚠️ TV link paused. Reconnect with the same PIN to continue.",
            mpadReconnecting: "🔄 Reconnecting with PIN ({code})..."
        };
        let out = fallback[key] || key;
        if (vars && typeof vars === "object") {
            Object.keys(vars).forEach((k) => {
                out = out.replace(new RegExp("\\{" + k + "\\}", "g"), String(vars[k]));
            });
        }
        return out;
    }

    // ------------------------------------------------------------------------
    // TV Host Session Manager (Runs inside Android TV / Web TV)
    // ------------------------------------------------------------------------
    const MarinextTvPad = {
        renderQrSvg,
        hostCode: "",
        hostState: "idle", // "idle" | "waiting" | "handshake" | "connected"
        hostTransport: "",
        hostLatencyMs: 0,
        hostHighRttWarn: false,
        _hostHighRttStreak: 0,
        hostPadName: "",
        hostSourceKind: "phone_pad",
        _hostPc: null,
        _hostPollTimer: null,
        _hostPollInFlight: false,
        _hostRelayTimer: null,
        _hostRelayEs: null,
        _hostRelayEsTimeout: null,
        _hostSseLastFrameAt: 0,
        _hostSseErrCount: 0,
        _lastHudRttSyncAt: 0,
        _hostOfferReady: false,
        _hostAnswerApplied: false,
        _hostRemoteDescReady: false,
        _hostAnswerAt: 0,
        _hostAppliedPadIceCount: 0,
        _hostLastEventId: 0,
        _hostLastRelaySeq: 0,
        _hostLastCtxJson: "",
        _hostLastRelayCtxKey: "",
        _hostChannels: [],
        _hostHeartbeatTimer: null,
        _hostSessionToken: 0,
        _hostLastActivityAt: 0,
        _hostHealthCheckInFlight: false,
        _hostStandbyUntil: 0,
        _hostConnectedAt: 0,
        _hostStandbyInFlight: false,
        _introStageTimer: null,
        _introCheckTimer: null,
        _introStage: 1,
        _introShownThisRun: false,
        _remoteEditingEl: null,

        syncTvPadMapButtonUI() {
            const btnMap = document.getElementById("btn-map-tv-pad");
            const connected = Boolean(
                this.hostState === "connected" ||
                (window.MarinextTV && window.MarinextTV._phonePadActive)
            );
            if (btnMap) {
                btnMap.classList.toggle("tv-pad-btn-connected", connected);
                const lbl = connected
                    ? (txt("btnMapTvPadConnected") || "🟢 TELEFON BAĞLANDI")
                    : (txt("btnMapTvPad") || "📱 TELEFON KUMANDASI");
                if (lbl && lbl !== "btnMapTvPadConnected" && lbl !== "btnMapTvPad") {
                    btnMap.textContent = lbl;
                }
            }
            const settingsLbl = document.getElementById("settings-tv-pad-label");
            if (settingsLbl) {
                const sTxt = connected
                    ? (txt("settingsTvPadConnectedLabel") || "🟢 Telefon Oyun Kolu Bağlı (Yönet)")
                    : (txt("settingsTvPadLabel") || "📱 Telefonu Oyun Kolu Yap (QR / PIN)");
                if (sTxt && sTxt !== "settingsTvPadConnectedLabel" && sTxt !== "settingsTvPadLabel") {
                    settingsLbl.textContent = sTxt;
                }
            }
            if (window.game && typeof window.game.syncModalTvPadCtaUI === "function") {
                window.game.syncModalTvPadCtaUI();
            }
        },

        syncAllLocalizedLabels() {
            const setTxtIf = (id, key, useClient = false) => {
                const el = document.getElementById(id);
                if (!el) return;
                const val = useClient ? this.clientTxt(key) : txt(key);
                if (val && val !== key) el.textContent = val;
            };
            this.syncTvPadMapButtonUI();
            this.renderIntroShowcaseTexts();

            // TV Host modal labels
            setTxtIf("tv-pad-modal-title", "tvPadModalTitle");
            setTxtIf("tv-pad-modal-sub", "tvPadModalSub");
            setTxtIf("tv-pad-trust-line", "tvPadTrustLine");
            setTxtIf("tv-pad-publisher-line", "tvPadPublisherLine");
            setTxtIf("tv-pad-app-alt-note", "tvPadAppAltNote");
            setTxtIf("tv-pad-pin-label", "tvPadPinLabel");
            setTxtIf("tv-pad-url-label", "tvPadUrlLabel");
            setTxtIf("btn-tv-pad-newcode", "tvPadNewCodeBtn");
            setTxtIf("btn-tv-pad-show-guide", "tvPadReplayGuideBtn");
            setTxtIf("btn-tv-pad-disconnect", "tvPadDisconnectBtn");
            setTxtIf("tv-pad-wifi-text", "tvPadWifiWarning");
            if (this.hostState === "idle" || this.hostState === "waiting") {
                setTxtIf("tv-pad-status-pill", "tvPadStatusWaiting");
            }
            setTxtIf("tv-remote-typing-pill", "tvRemoteTypingBadge");

            // Mobile Companion setup & deck labels
            setTxtIf("mobile-pad-title", "mobilePadTitle", true);
            setTxtIf("mobile-pad-sub", "mobilePadSub", true);
            setTxtIf("mpad-wifi-text", "mpadWifiWarn", true);
            setTxtIf("btn-mpad-connect", "mobilePadConnectBtn", true);
            setTxtIf("btn-mpad-disconnect", "mobilePadDisconnectBtn", true);
            setTxtIf("btn-mpad-open-kb", "mpadKbOpenBtn", true);
            setTxtIf("btn-mpad-size-toggle", "mpadSizeBtn", true);
            setTxtIf("btn-mpad-menu-toggle", "mobilePadMenuBtn", true);
            setTxtIf("mpad-pause", "mobilePadPauseBtn", true);
            setTxtIf("mpad-nav-back", "mobilePadBackBtn", true);
            setTxtIf("mpad-relay-warn-text", "mpadRelayWarn", true);
            setTxtIf("mpad-size-title", "mpadSizeTitle", true);
            setTxtIf("btn-mpad-size-reset", "mpadSizeReset", true);
            setTxtIf("btn-mpad-size-done", "mpadSizeDone", true);
            setTxtIf("mpad-modal-restart", "mpadModalRestart", true);
            setTxtIf("mpad-modal-map", "mpadModalMap", true);
            setTxtIf("mpad-modal-next", "mpadModalNext", true);
            setTxtIf("mpad-modal-resume", "mpadModalResume", true);
            setTxtIf("btn-mpad-kb-clear", "mpadKbClearBtn", true);
            setTxtIf("btn-mpad-kb-cancel", "mpadKbCancelBtn", true);
            setTxtIf("btn-mpad-kb-done", "mpadKbDoneBtn", true);
            const kbLbl = document.getElementById("mpad-kb-field-label");
            if (kbLbl && !this._clientKbOpen) {
                const fieldVal = this.clientTxt("mpadKbFieldLabel");
                if (fieldVal && fieldVal !== "mpadKbFieldLabel") kbLbl.textContent = `⌨️ ${fieldVal}`;
            }
            const kbInp = document.getElementById("mpad-remote-kb-input");
            if (kbInp) {
                const ph = this.clientTxt("mpadKbPlaceholder");
                if (ph && ph !== "mpadKbPlaceholder") kbInp.setAttribute("placeholder", ph);
            }
            if (this.clientState === "idle") {
                setTxtIf("mobile-pad-status", "mobilePadStatusEnterCode", true);
                setTxtIf("mobile-pad-status-deck", "mobilePadStatusEnterCode", true);
            }
            const reconBtn = document.getElementById("btn-mpad-reconnect");
            if (reconBtn) {
                const recCode = this._clientLastCode || "----";
                reconBtn.textContent = this.clientTxt("mpadReconnectBtn", { code: recCode }) || `🔄 (${recCode})`;
            }
        },

        setIntroStage(stageNum) {
            const n = Math.max(1, Math.min(3, Number(stageNum) || 1));
            this._introStage = n;
            const stageEl = document.getElementById("tv-intro-stage");
            if (stageEl) stageEl.setAttribute("data-stage", String(n));
            const capEl = document.getElementById("tv-intro-stage-caption");
            if (capEl) {
                capEl.textContent = txt(`tvPadIntroStep${n}`);
            }
            document.querySelectorAll(".tv-intro-dot").forEach((dot) => {
                dot.classList.toggle("active", Number(dot.getAttribute("data-intro-step")) === n);
            });
        },

        renderIntroShowcaseTexts() {
            const setText = (id, key) => {
                const el = document.getElementById(id);
                const val = txt(key);
                if (el && val && val !== key) el.textContent = val;
            };
            setText("tv-intro-badge", "tvPadIntroBadge");
            setText("tv-intro-title", "tvPadIntroTitle");
            setText("tv-intro-sub", "tvPadIntroSub");
            setText("tv-intro-trust-line", "tvPadTrustLine");
            setText("tv-intro-publisher-line", "tvPadPublisherLine");
            setText("tv-intro-app-alt-note", "tvPadAppAltNote");
            setText("tv-intro-settings-tip", "tvIntroSettingsTip");
            setText("tv-intro-stage2-pill", "tvIntroDirectWifiMs");
            setText("tv-intro-stage3-pill", "tvIntroDirectWifi");
            setText("btn-tv-intro-connect", "tvPadIntroConnectBtn");
            setText("btn-tv-intro-skip", "tvPadIntroSkipBtn");
            setText("btn-tv-intro-hide", "tvPadIntroHideBtn");
            setText("btn-tv-pad-show-guide", "tvPadReplayGuideBtn");
            setText("tv-intro-wifi-pill", "tvIntroWifiPill");
            this.setIntroStage(this._introStage || 1);
        },

        scheduleStartupIntroCheck(delayMs = 350) {
            if (this._introShownThisRun) return;
            if (this._introCheckTimer) {
                clearTimeout(this._introCheckTimer);
                this._introCheckTimer = null;
            }
            this._introCheckTimer = setTimeout(() => {
                this._introCheckTimer = null;
                this.maybeShowStartupIntro();
            }, Math.max(0, Number(delayMs) || 0));
        },

        openIntroShowcase(source = "startup") {
            const modal = document.getElementById("screen-tv-pad-intro");
            if (!modal) return;
            this._introShownThisRun = true;
            this._introOpenedAt = Date.now();
            this._introSource = source || "startup";
            if (window.MarinextAnalytics && typeof window.MarinextAnalytics.logEvent === "function") {
                window.MarinextAnalytics.logEvent("tv_pad_intro_shown", {
                    source: this._introSource,
                    tv_input_mode: (window.MarinextTV && window.MarinextTV.inputMode) || "tv_remote",
                    device_form_factor: window.MarinextTV ? window.MarinextTV.getFormFactor() : "android_tv"
                });
            }
            this.renderIntroShowcaseTexts();
            this.setIntroStage(1);
            if (window.MarinextTV && typeof window.MarinextTV.armMenuInputGuard === "function") {
                window.MarinextTV.armMenuInputGuard(350);
            }
            modal.classList.remove("hidden");
            if (this._introStageTimer) clearInterval(this._introStageTimer);
            this._introStageTimer = setInterval(() => {
                const m = document.getElementById("screen-tv-pad-intro");
                if (!m || m.classList.contains("hidden")) {
                    if (this._introStageTimer) { clearInterval(this._introStageTimer); this._introStageTimer = null; }
                    return;
                }
                this.setIntroStage((this._introStage % 3) + 1);
            }, 3200);
            if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                window.MarinextTV.scheduleFocusSync(70);
            }
        },

        closeIntroShowcase(permanentlyHide = false, action = "") {
            if (this._introStageTimer) {
                clearInterval(this._introStageTimer);
                this._introStageTimer = null;
            }
            if (permanentlyHide) {
                try { localStorage.setItem("marinext_tv_pad_intro_hide", "1"); } catch (e) {}
            }
            const modal = document.getElementById("screen-tv-pad-intro");
            const wasOpen = Boolean(modal && !modal.classList.contains("hidden"));
            if (modal) modal.classList.add("hidden");
            if (wasOpen && action && window.MarinextAnalytics && typeof window.MarinextAnalytics.logEvent === "function") {
                const durSec = this._introOpenedAt ? Math.max(0, Math.round((Date.now() - this._introOpenedAt) / 1000)) : 0;
                window.MarinextAnalytics.logEvent("tv_pad_intro_action", {
                    source: action,
                    duration_sec: durSec
                });
            }
            this._introOpenedAt = 0;
            if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                window.MarinextTV.scheduleFocusSync(60);
            }
        },

        maybeShowStartupIntro() {
            if (this._introShownThisRun) return false;
            const tv = window.MarinextTV;
            if (!tv || !tv.isTvMode) return false;
            try {
                if (localStorage.getItem("marinext_tv_pad_intro_hide") === "1") return false;
            } catch (e) {}
            if (this.hostState === "connected" || tv._phonePadActive) return false;
            if (tv.inputMode === "gamepad" || (typeof tv.hasConnectedHtml5Gamepad === "function" && tv.hasConnectedHtml5Gamepad())) return false;
            if (tv._lastNativeGamepadAt && (Date.now() - tv._lastNativeGamepadAt) < 60000) return false;
            if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.hasConnectedGamepad === "function") {
                try {
                    if (window.MarinextCloudBridge.hasConnectedGamepad()) return false;
                } catch (e) {}
            }
            if (window.game && (window.game.state !== "map" || window.game._updateCheckInFlight)) return false;

            const splashEl = document.getElementById("screen-splash-intro");
            if (splashEl && !splashEl.classList.contains("hidden")) return false;

            if (typeof tv.getActiveScreenContainer === "function") {
                const activeContainer = tv.getActiveScreenContainer();
                if (!activeContainer || activeContainer.id !== "screen-map") return false;
            } else {
                const blockingIds = ["screen-splash-intro", "screen-first-consent", "screen-update", "screen-whats-new", "screen-tutorial", "screen-tv-pad", "screen-troll", "screen-settings", "screen-shop", "screen-privacy"];
                for (let i = 0; i < blockingIds.length; i++) {
                    const el = document.getElementById(blockingIds[i]);
                    if (el && !el.classList.contains("hidden")) return false;
                }
            }
            this.openIntroShowcase();
            return true;
        },

        isEditableField(el) {
            if (!el || !el.isConnected) return false;
            if (el.disabled || el.readOnly) return false;
            if (el.tagName === "TEXTAREA") return true;
            if (el.tagName === "INPUT") {
                const t = String(el.type || "text").toLowerCase();
                return ["text", "search", "email", "url", "tel", "number"].includes(t);
            }
            return false;
        },

        getFieldLabel(el) {
            if (!el) return "";
            try {
                if (el.id) {
                    const lbl = document.querySelector(`label[for="${el.id}"]`);
                    if (lbl && lbl.textContent) return lbl.textContent.replace(/\s+/g, " ").trim().slice(0, 64);
                }
            } catch (e) {}
            return String(el.getAttribute("aria-label") || el.getAttribute("placeholder") || el.id || txt("mpadKbFieldLabel") || "Text").slice(0, 64);
        },

        positionTypingPill(el) {
            const pill = document.getElementById("tv-remote-typing-pill");
            if (!pill) return;
            if (!el || !el.isConnected || !this.isEditableField(el)) {
                pill.classList.add("hidden");
                return;
            }
            pill.textContent = txt("tvRemoteTypingBadge") || "📱 Telefondan yazılıyor...";
            const r = el.getBoundingClientRect();
            const top = Math.max(8, r.top - 30);
            const left = Math.min(Math.max(10, r.left), Math.max(10, (window.innerWidth || 1280) - 240));
            pill.style.top = top + "px";
            pill.style.left = left + "px";
            pill.classList.remove("hidden");
        },

        startRemoteTextEdit(el) {
            if (!el || !this.isEditableField(el)) return false;
            if (this._remoteEditingEl && this._remoteEditingEl !== el) {
                this._remoteEditingEl.classList.remove("tv-remote-typing-active");
            }
            this._remoteEditingEl = el;
            el.classList.add("tv-remote-typing-active");
            if (typeof el.scrollIntoView === "function") {
                try { el.scrollIntoView({ behavior: "auto", block: "center" }); } catch (e) {}
            }
            // Keep Android TV's giant Leanback soft keyboard suppressed while typing from phone
            try {
                if (window.MarinextCloudBridge && typeof window.MarinextCloudBridge.setTextInputActive === "function") {
                    window.MarinextCloudBridge.setTextInputActive(false);
                }
            } catch (e) {}
            this.positionTypingPill(el);
            this.pushHostContextIfChanged(true);
            return true;
        },

        stopRemoteTextEdit(moveNextFocus = false) {
            const prevEl = this._remoteEditingEl;
            if (prevEl && prevEl.classList) {
                prevEl.classList.remove("tv-remote-typing-active");
            }
            this._remoteEditingEl = null;
            const pill = document.getElementById("tv-remote-typing-pill");
            if (pill) pill.classList.add("hidden");
            this.pushHostContextIfChanged(true);
            if (moveNextFocus && window.MarinextTV && prevEl) {
                if (prevEl.id === "feedback-message-input") {
                    const submitBtn = document.getElementById("btn-submit-feedback-playconsole");
                    if (submitBtn && window.MarinextTV.isVisibleElement(submitBtn)) {
                        window.MarinextTV.setFocus(submitBtn, true);
                    }
                }
            }
        },

        isHostConnectionHealthy() {
            if (this.hostState !== "connected" || !this.hostCode) return false;
            const now = Date.now();
            if (this.hostTransport === "webrtc_lan") {
                const anyOpen = this._hostChannels.some((c) => c && c.readyState === "open");
                if (!anyOpen) return false;
                if (this._hostPc && ["closed", "failed", "disconnected"].includes(this._hostPc.connectionState)) {
                    return false;
                }
                if (this._hostLastActivityAt > 0 && (now - this._hostLastActivityAt) > 10000) {
                    return false;
                }
                return true;
            }
            if (this.hostTransport === "firebase_relay") {
                const sseAlive = Boolean(this._hostRelayEs && this._hostRelayEs.readyState !== 2);
                if (!this._hostRelayTimer && !sseAlive) return false;
                if (this._hostLastActivityAt > 0 && (now - this._hostLastActivityAt) > 15000) {
                    return false;
                }
                return true;
            }
            return false;
        },

        async verifyHostHealthAsync(code, token) {
            if (!code || token !== this._hostSessionToken || this._hostHealthCheckInFlight) return;
            this._hostHealthCheckInFlight = true;
            try {
                const res = await fetch(`${RTDB_PAD_BASE}/${code}.json`, { cache: "no-store" });
                if (token !== this._hostSessionToken || this.hostCode !== code) return;
                if (res.ok) {
                    const data = await res.json();
                    const st = data ? data.state : null;
                    if (!data || st === "disconnected" || st === null) {
                        const modal = document.getElementById("screen-tv-pad");
                        const modalOpen = Boolean(modal && !modal.classList.contains("hidden"));
                        if (modalOpen) {
                            this.startHostSession();
                        } else {
                            this.stopHostSession(true);
                        }
                    } else if (
                        data.reconnectReq &&
                        Number(data.reconnectReq) > (this._hostConnectedAt || 0) &&
                        this.hostState === "connected"
                    ) {
                        this.suspendHostToStandby("reconnect_req");
                    }
                }
            } catch (e) {
            } finally {
                this._hostHealthCheckInFlight = false;
            }
        },

        openHostModal(source = "") {
            const modal = document.getElementById("screen-tv-pad");
            if (!modal) return;
            this._hostModalSource = source || this._pendingHostSource || "map";
            this._pendingHostSource = "";
            this._hostModalOpenedAt = Date.now();
            modal.classList.remove("hidden");
            const staleHandshake = (this.hostState === "handshake" && (Date.now() - (this._hostAnswerAt || 0)) > 6500);
            if (!this.hostCode || this.hostState === "idle" || (this.hostState === "connected" && !this.isHostConnectionHealthy()) || staleHandshake) {
                this.startHostSession();
            } else {
                this.renderHostModalUI();
                if (this.hostState === "connected") {
                    this.verifyHostHealthAsync(this.hostCode, this._hostSessionToken);
                }
            }
            if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                window.MarinextTV.scheduleFocusSync(60);
            }
        },

        closeHostModal() {
            const modal = document.getElementById("screen-tv-pad");
            const wasOpen = Boolean(modal && !modal.classList.contains("hidden"));
            if (modal) modal.classList.add("hidden");
            if (wasOpen && window.MarinextAnalytics && typeof window.MarinextAnalytics.logEvent === "function") {
                const durSec = this._hostModalOpenedAt ? Math.max(0, Math.round((Date.now() - this._hostModalOpenedAt) / 1000)) : 0;
                window.MarinextAnalytics.logEvent("tv_pad_modal_closed", {
                    source: this._hostModalSource || "map",
                    category: this.hostState === "connected" ? "connected" : "abandoned",
                    duration_sec: durSec
                });
            }
            this._hostModalOpenedAt = 0;
            if (window.game && typeof window.game.syncModalTvPadCtaUI === "function") {
                window.game.syncModalTvPadCtaUI();
            }
            if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                window.MarinextTV.scheduleFocusSync(60);
            }
            if (this.hostState === "connected") {
                this.pushHostContextIfChanged(true);
            }
        },

        teardownHostPeerConnection() {
            if (Array.isArray(this._hostChannels)) {
                this._hostChannels.forEach((ch) => {
                    if (!ch) return;
                    ch.onopen = null;
                    ch.onmessage = null;
                    ch.onclose = null;
                    ch.onerror = null;
                    try { ch.close(); } catch (e) {}
                });
            }
            this._hostChannels = [];
            if (this._hostPc) {
                this._hostPc.onicecandidate = null;
                this._hostPc.ondatachannel = null;
                this._hostPc.onconnectionstatechange = null;
                this._hostPc.oniceconnectionstatechange = null;
                try { this._hostPc.close(); } catch (e) {}
                this._hostPc = null;
            }
        },

        closeHostRelaySse() {
            if (this._hostRelayEsTimeout) {
                clearTimeout(this._hostRelayEsTimeout);
                this._hostRelayEsTimeout = null;
            }
            if (this._hostRelayEs) {
                const es = this._hostRelayEs;
                this._hostRelayEs = null;
                es.onopen = null;
                es.onerror = null;
                es.onmessage = null;
                try { es.close(); } catch (e) {}
            }
            this._hostSseLastFrameAt = 0;
            this._hostSseErrCount = 0;
        },

        startHostRelayPollingFallback(code, token) {
            this.closeHostRelaySse();
            if (token !== this._hostSessionToken || this.hostCode !== code || this.hostState !== "connected" || this.hostTransport !== "firebase_relay") {
                return;
            }
            if (!this._hostRelayTimer) {
                this._hostRelayTimer = setInterval(() => this.pollHostRelay(code, token), 200);
            }
        },

        startHostRelaySse(code, token) {
            this.closeHostRelaySse();
            if (this._hostRelayTimer) {
                clearInterval(this._hostRelayTimer);
                this._hostRelayTimer = null;
            }
            if (typeof EventSource !== "function") {
                this.startHostRelayPollingFallback(code, token);
                return;
            }
            this._hostSseErrCount = 0;
            this._hostSseLastFrameAt = Date.now();
            let es;
            try {
                es = new EventSource(`${RTDB_PAD_BASE}/${code}/relay.json`);
            } catch (e) {
                this.startHostRelayPollingFallback(code, token);
                return;
            }
            this._hostRelayEs = es;
            this._hostRelayEsTimeout = setTimeout(() => {
                if (this._hostRelayEs === es && es.readyState !== 1) {
                    this.startHostRelayPollingFallback(code, token);
                }
            }, 2500);

            es.onopen = () => {
                if (this._hostRelayEs !== es || token !== this._hostSessionToken) return;
                if (this._hostRelayEsTimeout) {
                    clearTimeout(this._hostRelayEsTimeout);
                    this._hostRelayEsTimeout = null;
                }
                this._hostSseErrCount = 0;
                this._hostSseLastFrameAt = Date.now();
            };

            const onSseData = (ev) => {
                if (this._hostRelayEs !== es || token !== this._hostSessionToken || this.hostCode !== code || this.hostState !== "connected" || this.hostTransport !== "firebase_relay") {
                    return;
                }
                if (this._hostRelayEsTimeout) {
                    clearTimeout(this._hostRelayEsTimeout);
                    this._hostRelayEsTimeout = null;
                }
                this._hostSseErrCount = 0;
                this._hostSseLastFrameAt = Date.now();
                try {
                    const frame = JSON.parse(ev.data);
                    if (!frame || frame.path !== "/" || frame.data === null || frame.data === undefined) return;
                    const msg = typeof frame.data === "string" ? JSON.parse(frame.data) : frame.data;
                    if (!msg || typeof msg !== "object") return;
                    if (typeof msg.seq === "number") {
                        if (msg.seq <= this._hostLastRelaySeq && !(msg.seq <= 2 && this._hostLastRelaySeq > 10)) {
                            return;
                        }
                        if (msg.t === "bye" && msg.ts && Number(msg.ts) < (this._hostConnectedAt || 0)) {
                            return;
                        }
                        this._hostLastRelaySeq = msg.seq;
                    } else if (msg.t === "bye" && msg.ts && Number(msg.ts) < (this._hostConnectedAt || 0)) {
                        return;
                    }
                    this.handleIncomingPadPayload(msg, null);
                } catch (e) {}
            };

            es.addEventListener("put", onSseData);
            es.addEventListener("patch", onSseData);
            es.addEventListener("keep-alive", () => {
                if (this._hostRelayEs !== es) return;
                this._hostSseLastFrameAt = Date.now();
            });
            es.addEventListener("cancel", () => {
                if (this._hostRelayEs === es) this.startHostRelayPollingFallback(code, token);
            });
            es.addEventListener("auth_revoked", () => {
                if (this._hostRelayEs === es) this.startHostRelayPollingFallback(code, token);
            });
            es.onerror = () => {
                if (this._hostRelayEs !== es || token !== this._hostSessionToken) return;
                this._hostSseErrCount = (this._hostSseErrCount || 0) + 1;
                if (es.readyState === 2 || this._hostSseErrCount >= 2) {
                    this.startHostRelayPollingFallback(code, token);
                }
            };
        },

        async stopHostSession(deleteRemote = true, opts = {}) {
            this._hostSessionToken++;
            const prevCode = this.hostCode;
            const prevName = this.hostPadName;
            const prevTransport = this.hostTransport;
            const wasConnected = this.hostState === "connected";
            const silent = Boolean(opts && opts.silent);

            if (this._hostPollTimer) { clearInterval(this._hostPollTimer); this._hostPollTimer = null; }
            this._hostPollInFlight = false;
            if (this._hostRelayTimer) { clearInterval(this._hostRelayTimer); this._hostRelayTimer = null; }
            this.closeHostRelaySse();
            if (this._hostHeartbeatTimer) { clearInterval(this._hostHeartbeatTimer); this._hostHeartbeatTimer = null; }
            this.teardownHostPeerConnection();

            this.hostCode = "";
            this.hostState = "idle";
            this.hostTransport = "";
            this.hostLatencyMs = 0;
            this.hostHighRttWarn = false;
            this._hostHighRttStreak = 0;
            this._lastHudRttSyncAt = 0;
            this.hostPadName = "";
            this._hostOfferReady = false;
            this._hostAnswerApplied = false;
            this._hostRemoteDescReady = false;
            this._hostAnswerAt = 0;
            this._hostAppliedPadIceCount = 0;
            this._hostLastActivityAt = 0;
            this._hostHealthCheckInFlight = false;
            this._hostStandbyUntil = 0;
            this._hostConnectedAt = 0;
            this._hostRelayInFlight = false;
            this._hostLastEventId = 0;
            this._hostLastStateSeq = 0;
            this._hostLastHeldAt = 0;
            this._hostLastRelaySeq = 0;
            this._hostLastCtxJson = "";
            this._hostLastRelayCtxKey = "";
            this.stopRemoteTextEdit(false);

            if (window.MarinextTV && typeof window.MarinextTV.setPhonePadConnected === "function") {
                window.MarinextTV.setPhonePadConnected(false, prevName, prevTransport, this.hostSourceKind);
            }
            if (window.game && typeof window.game.syncInputModeHUD === "function") {
                window.game.syncInputModeHUD();
            }
            this.syncTvPadMapButtonUI();
            if (wasConnected && !silent) {
                if (window.game && typeof window.game.showQuickToast === "function") {
                    window.game.showQuickToast(txt("tvPadDisconnectedToast"), "#fbbf24", 3200);
                }
                if (window.MarinextAnalytics && typeof window.MarinextAnalytics.logEvent === "function") {
                    window.MarinextAnalytics.logEvent("tv_pad_disconnected", {
                        gamepad_name: prevName || "Phone Gamepad",
                        pad_transport: prevTransport || "webrtc_lan",
                        tv_input_mode: this.hostSourceKind || "phone_pad"
                    });
                }
            }
            if (deleteRemote && prevCode) {
                try { fetch(`${RTDB_PAD_BASE}/${prevCode}.json`, { method: "DELETE", keepalive: true }).catch(() => {}); } catch (e) {}
            }
            this.renderHostModalUI();
        },

        async suspendHostToStandby(reason = "drop") {
            if (!this.hostCode || this.hostState !== "connected") return;
            if (this._hostStandbyInFlight) return;
            this._hostStandbyInFlight = true;
            try {
                const keepCode = this.hostCode;
                if (window.game && window.game.state === "playing" && typeof window.game.pauseGame === "function") {
                    try { window.game.pauseGame(); } catch (e) {}
                    if (window.MarinextTV && typeof window.MarinextTV.scheduleFocusSync === "function") {
                        window.MarinextTV.scheduleFocusSync(80);
                    }
                }
                if (window.game && typeof window.game.showQuickToast === "function") {
                    window.game.showQuickToast(txt("tvPadStandbyToast", { code: keepCode }), "#38bdf8", 4800);
                }
                if (window.MarinextAnalytics && typeof window.MarinextAnalytics.logEvent === "function") {
                    window.MarinextAnalytics.logEvent("tv_pad_standby", {
                        reason: String(reason || "drop"),
                        pad_transport: this.hostTransport || "webrtc_lan",
                        tv_input_mode: this.hostSourceKind || "phone_pad"
                    });
                }
                await this.startHostSession(keepCode, { fromStandby: true });
            } finally {
                this._hostStandbyInFlight = false;
            }
        },

        async generateUniqueCode() {
            for (let attempt = 0; attempt < 6; attempt++) {
                const candidate = String(1000 + Math.floor(Math.random() * 9000));
                try {
                    const res = await fetch(`${RTDB_PAD_BASE}/${candidate}.json`, { cache: "no-store" });
                    if (res.ok) {
                        const existing = await res.json();
                        if (!existing || !existing.updatedAt || (Date.now() - Number(existing.updatedAt)) > 600000) {
                            return candidate;
                        }
                    } else {
                        return candidate;
                    }
                } catch (e) {
                    return candidate;
                }
            }
            return String(1000 + Math.floor(Math.random() * 9000));
        },

        async startHostSession(reuseCode = "", opts = {}) {
            const keepCode = (typeof reuseCode === "string" && /^[0-9]{4}$/.test(reuseCode)) ? reuseCode : "";
            const isStandby = Boolean(keepCode && opts && opts.fromStandby);
            await this.stopHostSession(!keepCode, { silent: isStandby });
            const token = ++this._hostSessionToken;
            const code = keepCode || (await this.generateUniqueCode());
            if (token !== this._hostSessionToken) return;

            this.hostCode = code;
            this.hostState = "waiting";
            this.hostTransport = "";
            this.hostLatencyMs = 0;
            this.hostHighRttWarn = false;
            this._hostHighRttStreak = 0;
            this.hostPadName = "";
            this._hostStandbyUntil = isStandby ? (Date.now() + 5 * 60 * 1000) : 0;
            this._hostOfferReady = false;
            this._hostAnswerApplied = false;
            this._hostRemoteDescReady = false;
            this._hostPollInFlight = false;
            this._lastHudRttSyncAt = 0;
            this._hostAnswerAt = 0;
            this._hostAppliedPadIceCount = 0;
            this._hostLastActivityAt = 0;
            this._hostRelayInFlight = false;
            this._hostLastEventId = 0;
            this._hostLastStateSeq = 0;
            this._hostLastHeldAt = 0;
            this._hostLastRelaySeq = 0;
            this._hostLastCtxJson = "";
            this._hostLastRelayCtxKey = "";
            this.renderHostModalUI();

            if (window.MarinextAnalytics && typeof window.MarinextAnalytics.logEvent === "function") {
                window.MarinextAnalytics.logEvent("tv_pad_session_started", {
                    source: this._hostModalSource || "map",
                    device_form_factor: window.MarinextTV ? window.MarinextTV.getFormFactor() : "android_tv"
                });
            }

            const localCandidates = [];
            let offerPayload = "";
            const hasRtc = typeof RTCPeerConnection === "function";

            if (hasRtc) {
                try {
                    const pc = new RTCPeerConnection({
                        iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
                    });
                    if (token !== this._hostSessionToken) {
                        try { pc.close(); } catch (e) {}
                        return;
                    }
                    this._hostPc = pc;
                    const pushCandidate = (cand) => {
                        if (!cand || token !== this._hostSessionToken) return;
                        localCandidates.push(cand.toJSON ? cand.toJSON() : cand);
                        if (this._hostOfferReady && this.hostCode === code) {
                            fetch(`${RTDB_PAD_BASE}/${code}.json`, {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({
                                    tvIce: JSON.stringify(localCandidates).slice(0, 15500),
                                    updatedAt: Date.now()
                                })
                            }).catch(() => {});
                        }
                    };
                    pc.onicecandidate = (ev) => {
                        if (ev.candidate) pushCandidate(ev.candidate);
                    };
                    const checkPcDrop = () => {
                        if (token !== this._hostSessionToken || this._hostPc !== pc) return;
                        const st = pc.connectionState || pc.iceConnectionState || "";
                        if ((st === "failed" || st === "closed") && this.hostState === "connected" && this.hostTransport === "webrtc_lan") {
                            this.suspendHostToStandby("pc_" + st);
                        } else if (st === "disconnected" && this.hostState === "connected" && this.hostTransport === "webrtc_lan") {
                            setTimeout(() => {
                                if (token !== this._hostSessionToken || this._hostPc !== pc) return;
                                if (this.hostState === "connected" && this.hostTransport === "webrtc_lan") {
                                    const cur = pc.connectionState || pc.iceConnectionState || "";
                                    if (cur !== "connected" && cur !== "completed") {
                                        this.suspendHostToStandby("pc_disconnected");
                                    }
                                }
                            }, 2500);
                        }
                    };
                    pc.onconnectionstatechange = checkPcDrop;
                    pc.oniceconnectionstatechange = checkPcDrop;

                    const chPad = pc.createDataChannel("pad", { ordered: true });
                    const chCmd = pc.createDataChannel("cmd", { ordered: true });
                    this.bindHostDataChannel(chPad, token);
                    this.bindHostDataChannel(chCmd, token);
                    pc.ondatachannel = (ev) => {
                        if (token !== this._hostSessionToken) return;
                        if (ev && ev.channel) this.bindHostDataChannel(ev.channel, token);
                    };

                    const offer = await pc.createOffer();
                    if (token !== this._hostSessionToken) return;
                    await pc.setLocalDescription(offer);
                    if (token !== this._hostSessionToken) return;
                    await new Promise((resolve) => {
                        if (pc.iceGatheringState === "complete") return resolve();
                        const timer = setTimeout(resolve, 900);
                        const onState = () => {
                            if (pc.iceGatheringState === "complete") {
                                clearTimeout(timer);
                                pc.removeEventListener("icegatheringstatechange", onState);
                                resolve();
                            }
                        };
                        pc.addEventListener("icegatheringstatechange", onState);
                    });
                    if (token !== this._hostSessionToken) return;
                    offerPayload = JSON.stringify(pc.localDescription);
                } catch (e) {
                    offerPayload = "";
                }
            }

            if (token !== this._hostSessionToken) return;
            this._hostOfferReady = true;
            try {
                await fetch(`${RTDB_PAD_BASE}/${code}.json`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        offer: offerPayload || "relay-only",
                        tvIce: JSON.stringify(localCandidates).slice(0, 15500),
                        hostCtx: JSON.stringify(this.getHostContextObj()),
                        state: "waiting",
                        updatedAt: Date.now()
                    })
                });
            } catch (e) {}

            if (token !== this._hostSessionToken) return;
            this._hostPollTimer = setInterval(() => this.pollHostSignaling(code, token), 320);
            this._hostHeartbeatTimer = setInterval(() => {
                if (token !== this._hostSessionToken || this.hostCode !== code) return;
                this.pushHostContextIfChanged(false);
                if (this.hostState === "waiting" && this._hostStandbyUntil > 0 && Date.now() > this._hostStandbyUntil) {
                    this.stopHostSession(true);
                    return;
                }
                if (this.hostState === "connected") {
                    const now = Date.now();
                    if (this.hostTransport === "webrtc_lan") {
                        const anyOpen = this._hostChannels.some((c) => c && c.readyState === "open");
                        if (!anyOpen || (this._hostLastActivityAt > 0 && (now - this._hostLastActivityAt) > 11000)) {
                            this.suspendHostToStandby("timeout_webrtc");
                            return;
                        }
                    } else if (this.hostTransport === "firebase_relay") {
                        if (this._hostRelayEs && this._hostSseLastFrameAt > 0 && (now - this._hostSseLastFrameAt) > 45000) {
                            this.startHostRelayPollingFallback(code, token);
                        }
                        if (this._hostLastActivityAt > 0 && (now - this._hostLastActivityAt) > 16000) {
                            this.suspendHostToStandby("timeout_relay");
                            return;
                        }
                    }
                    if (this._hostLastActivityAt > 0 && (now - this._hostLastActivityAt) > 6000) {
                        this.verifyHostHealthAsync(code, token);
                    }
                }
            }, 1200);
        },

        bindHostDataChannel(ch, token) {
            if (!ch || this._hostChannels.includes(ch)) return;
            const sessionTok = typeof token === "number" ? token : this._hostSessionToken;
            this._hostChannels.push(ch);
            const onOpen = () => {
                if (sessionTok !== this._hostSessionToken) return;
                this._hostLastActivityAt = Date.now();
                if (this.hostState !== "connected" || this.hostTransport !== "webrtc_lan") {
                    this.activateConnectedPad("webrtc_lan", this.hostPadName || "Phone Gamepad", this.hostSourceKind);
                }
                this.pushHostContextIfChanged(true);
            };
            ch.onopen = onOpen;
            ch.onmessage = (ev) => {
                if (sessionTok !== this._hostSessionToken) return;
                try {
                    const msg = JSON.parse(ev.data);
                    this.handleIncomingPadPayload(msg, (msg && msg.t === "e") ? null : ch);
                } catch (e) {}
            };
            ch.onclose = () => {
                if (sessionTok !== this._hostSessionToken) return;
                const anyOpen = this._hostChannels.some((c) => c && c.readyState === "open");
                if (!anyOpen && this.hostState === "connected" && this.hostTransport === "webrtc_lan") {
                    this.suspendHostToStandby("ch_close");
                }
            };
            if (ch.readyState === "open") {
                onOpen();
            }
        },

        getHostContextObj() {
            const game = window.game;
            const p = game && game.player;
            const tv = window.MarinextTV;
            const activeLang = (game && game.lang) || "en";
            const isPlaying = Boolean(tv && tv.isGameplayActive());
            const skipDom = isPlaying && !this._remoteEditingEl;

            let textInput = null;
            let modalActions = null;

            if (!skipDom) {
                if (this._remoteEditingEl && (!this._remoteEditingEl.isConnected || !tv || !tv.isVisibleElement(this._remoteEditingEl))) {
                    this._remoteEditingEl.classList.remove("tv-remote-typing-active");
                    this._remoteEditingEl = null;
                    const pill = document.getElementById("tv-remote-typing-pill");
                    if (pill) pill.classList.add("hidden");
                }
                const focused = tv ? tv.focusedEl : null;
                const editTarget = (this._remoteEditingEl && this.isEditableField(this._remoteEditingEl))
                    ? this._remoteEditingEl
                    : ((focused && this.isEditableField(focused)) ? focused : null);
                textInput = editTarget ? {
                    active: true,
                    editing: Boolean(this._remoteEditingEl && this._remoteEditingEl === editTarget),
                    fieldId: editTarget.id || "",
                    label: this.getFieldLabel(editTarget),
                    placeholder: String(editTarget.getAttribute("placeholder") || "").slice(0, 100),
                    value: String(editTarget.value || "").slice(0, 600),
                    maxLength: Number(editTarget.maxLength) > 0 ? Number(editTarget.maxLength) : 600,
                    multiline: editTarget.tagName === "TEXTAREA"
                } : null;

                const modalEl = document.getElementById("screen-modal");
                const modalMaybeOpen = Boolean(modalEl && !modalEl.classList.contains("hidden"));
                const topScreen = modalMaybeOpen && tv && typeof tv.getActiveScreenContainer === "function"
                    ? tv.getActiveScreenContainer()
                    : null;
                const modalOpen = Boolean(modalMaybeOpen && (!topScreen || topScreen.id === "screen-modal"));
                const isModalBtnVis = (id) => {
                    const b = document.getElementById(id);
                    return Boolean(b && !b.classList.contains("hidden") && !b.disabled && (!tv || tv.isVisibleElement(b)));
                };
                modalActions = modalOpen ? {
                    open: true,
                    kind: (game && game.state) || "modal",
                    restart: isModalBtnVis("btn-restart"),
                    map: isModalBtnVis("btn-to-map"),
                    next: isModalBtnVis("btn-next-level"),
                    resume: isModalBtnVis("btn-resume")
                } : null;
            }

            const hasSlam = Boolean(game && typeof game.isAbilityUnlocked === "function" && game.isAbilityUnlocked("slam"));
            return {
                t: "ctx",
                lang: activeLang,
                mode: isPlaying ? "playing" : "menu",
                fire: Boolean(p && p.hasFire),
                dash: Boolean(game && typeof game.isAbilityUnlocked === "function" && game.isAbilityUnlocked("dash")),
                slam: hasSlam,
                slow: Boolean(game && typeof game.isAbilityUnlocked === "function" && game.isAbilityUnlocked("timeSlow")),
                dashCd: Boolean(p && p.dashCooldown > 0),
                slamCd: Boolean(hasSlam && (!p || p.onGround || p.inReverseGravity)),
                slowCd: Boolean(game && ((game.timeSlowCooldown || 0) > 0 || (game.timeSlowTimer || 0) > 0)),
                textInput,
                modalActions
            };
        },

        pushHostContextIfChanged(force = false) {
            const obj = this.getHostContextObj();
            const payload = JSON.stringify(obj);
            if (force || payload !== this._hostLastCtxJson) {
                this._hostLastCtxJson = payload;
                const targetCh = this._hostChannels.find((c) => c && c.label === "cmd" && c.readyState === "open") ||
                    this._hostChannels.find((c) => c && c.readyState === "open");
                if (targetCh) {
                    try { targetCh.send(payload); } catch (e) {}
                }
            }
            const tiKey = obj.textInput
                ? `1:${obj.textInput.editing ? 1 : 0}:${obj.textInput.fieldId}:${obj.textInput.value.length}`
                : "0";
            const mKey = obj.modalActions
                ? `1:${obj.modalActions.restart ? 1 : 0}${obj.modalActions.map ? 1 : 0}${obj.modalActions.next ? 1 : 0}${obj.modalActions.resume ? 1 : 0}`
                : "0";
            const relayKey = `${obj.lang}|${obj.mode}|${obj.fire ? 1 : 0}|${obj.dash ? 1 : 0}|${obj.slam ? 1 : 0}|${obj.slow ? 1 : 0}|${tiKey}|${mKey}`;
            const needsRelaySync = (this.hostTransport === "firebase_relay") || (this.hostState !== "connected");
            if (this.hostCode && needsRelaySync && (force || relayKey !== this._hostLastRelayCtxKey)) {
                this._hostLastRelayCtxKey = relayKey;
                try {
                    fetch(`${RTDB_PAD_BASE}/${this.hostCode}.json`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ hostCtx: payload, updatedAt: Date.now() })
                    }).catch(() => {});
                } catch (e) {}
            }
        },

        sendHostContext(force = false) {
            this.pushHostContextIfChanged(force);
        },

        async pollHostSignaling(code, token) {
            const tok = typeof token === "number" ? token : this._hostSessionToken;
            if (tok !== this._hostSessionToken || this.hostCode !== code) return;
            if (this._hostPollInFlight) return;
            this._hostPollInFlight = true;
            try {
                const res = await fetch(`${RTDB_PAD_BASE}/${code}.json`, { cache: "no-store" });
                if (!res.ok || tok !== this._hostSessionToken || this.hostCode !== code) return;
                const data = await res.json();
                if (!data || tok !== this._hostSessionToken || this.hostCode !== code) return;

                if (data.state === "disconnected") {
                    this.stopHostSession(true);
                    return;
                }

                if (data.padName) {
                    this.hostPadName = String(data.padName).slice(0, 64);
                    this.hostSourceKind = this.hostPadName.includes("App") ? "app_pad" : "phone_pad";
                }

                if (data.answer && !this._hostAnswerApplied) {
                    this._hostAnswerApplied = true;
                    this._hostAnswerAt = Date.now();
                    this.hostState = "handshake";
                    this.renderHostModalUI();
                    if (this._hostPc && data.answer !== "relay-only") {
                        try {
                            await this._hostPc.setRemoteDescription(new RTCSessionDescription(JSON.parse(data.answer)));
                            if (tok === this._hostSessionToken && this.hostCode === code) {
                                this._hostRemoteDescReady = true;
                            }
                        } catch (e) {}
                    }
                    if (tok !== this._hostSessionToken || this.hostCode !== code) return;
                }

                if (data.padIce && this._hostPc && this._hostRemoteDescReady) {
                    try {
                        const list = JSON.parse(data.padIce);
                        if (Array.isArray(list)) {
                            while (this._hostAppliedPadIceCount < list.length) {
                                const c = list[this._hostAppliedPadIceCount++];
                                if (c) {
                                    try { await this._hostPc.addIceCandidate(new RTCIceCandidate(c)); } catch (e) {}
                                }
                            }
                        }
                    } catch (e) {}
                    if (tok !== this._hostSessionToken || this.hostCode !== code) return;
                }

                if (this._hostAnswerApplied && this.hostTransport !== "webrtc_lan") {
                    if (data.state === "relay" || (Date.now() - this._hostAnswerAt) > 4200) {
                        if (this.hostState !== "connected") {
                            this.activateConnectedPad("firebase_relay", this.hostPadName || "Phone Gamepad", this.hostSourceKind);
                        }
                    }
                }
            } catch (e) {
            } finally {
                this._hostPollInFlight = false;
            }
        },

        activateConnectedPad(transport, padName, sourceKind) {
            const token = this._hostSessionToken;
            this.hostState = "connected";
            this.hostTransport = transport;
            this.hostPadName = padName || "Phone Gamepad";
            this.hostSourceKind = sourceKind || (this.hostPadName.includes("App") ? "app_pad" : "phone_pad");
            this._hostStandbyUntil = 0;
            this._hostConnectedAt = Date.now();
            this._hostLastActivityAt = Date.now();
            this._hostLastEventId = 0;
            this._hostLastStateSeq = 0;
            this._hostLastHeldAt = 0;
            this._hostRelayInFlight = false;
            this._hostLastRelaySeq = 0;
            this._hostLastCtxJson = "";
            this._hostLastRelayCtxKey = "";
            this.hostLatencyMs = 0;
            this.hostHighRttWarn = false;
            this._hostHighRttStreak = 0;
            this._lastHudRttSyncAt = 0;

            if (transport === "webrtc_lan") {
                if (this._hostPollTimer) {
                    clearInterval(this._hostPollTimer);
                    this._hostPollTimer = null;
                }
                if (this._hostRelayTimer) {
                    clearInterval(this._hostRelayTimer);
                    this._hostRelayTimer = null;
                }
                this.closeHostRelaySse();
            }
            if (transport === "firebase_relay") {
                if (this._hostPollTimer) {
                    clearInterval(this._hostPollTimer);
                    this._hostPollTimer = null;
                }
                this.teardownHostPeerConnection();
                const code = this.hostCode;
                this.startHostRelaySse(code, token);
            }

            if (window.MarinextTV && typeof window.MarinextTV.setPhonePadConnected === "function") {
                window.MarinextTV.setPhonePadConnected(true, this.hostPadName, transport, this.hostSourceKind);
            }
            if (window.game && typeof window.game.syncInputModeHUD === "function") {
                window.game.syncInputModeHUD(this.hostSourceKind);
            }
            this.closeIntroShowcase(false);
            this.syncTvPadMapButtonUI();
            if (window.MarinextAnalytics && typeof window.MarinextAnalytics.logEvent === "function") {
                window.MarinextAnalytics.logEvent("tv_pad_connected", {
                    gamepad_name: this.hostPadName,
                    pad_transport: transport,
                    tv_input_mode: this.hostSourceKind,
                    pad_latency_ms: Math.max(1, Math.round(this.hostLatencyMs || (transport === "webrtc_lan" ? 12 : 45))),
                    device_form_factor: window.MarinextTV ? window.MarinextTV.getFormFactor() : "android_tv"
                });
            }
            this.renderHostModalUI();
            this.pushHostContextIfChanged(true);
            if (window.game && typeof window.game.showQuickToast === "function") {
                const rawModeLbl = transport === "webrtc_lan"
                    ? (window.getMarinextUiText ? window.getMarinextUiText(window.game.lang, "hudPadLan") : "Direct Wi-Fi")
                    : (window.getMarinextUiText ? window.getMarinextUiText(window.game.lang, "hudPadRelay") : "Remote");
                const modeLbl = String(rawModeLbl || (transport === "webrtc_lan" ? "Direct Wi-Fi" : "Remote")).replace(/^[^\s]+\s+/, "");
                window.game.showQuickToast(txt("tvPadConnectedToast", { mode: modeLbl }), "#06d6a0", 3600);
            }
            setTimeout(() => {
                if (token === this._hostSessionToken && this.hostState === "connected") {
                    this.closeHostModal();
                }
            }, 1100);
        },

        async pollHostRelay(code, token) {
            const tok = typeof token === "number" ? token : this._hostSessionToken;
            if (tok !== this._hostSessionToken || this.hostCode !== code || this.hostState !== "connected" || this.hostTransport !== "firebase_relay") return;
            if (this._hostRelayInFlight) return;
            this._hostRelayInFlight = true;
            try {
                const res = await fetch(`${RTDB_PAD_BASE}/${code}/relay.json`, { cache: "no-store" });
                if (!res.ok || tok !== this._hostSessionToken || this.hostCode !== code) return;
                const raw = await res.json();
                if (!raw || typeof raw !== "string") return;
                const msg = JSON.parse(raw);
                if (msg && msg.t === "bye" && msg.ts && Number(msg.ts) < (this._hostConnectedAt || 0)) return;
                if (msg && msg.t !== "bye" && msg.seq && msg.seq === this._hostLastRelaySeq) return;
                if (msg && msg.seq) this._hostLastRelaySeq = msg.seq;
                this.handleIncomingPadPayload(msg, null);
            } catch (e) {
            } finally {
                this._hostRelayInFlight = false;
            }
        },

        handleIncomingPadPayload(msg, replyCh) {
            if (!msg || typeof msg !== "object") return;
            this._hostLastActivityAt = Date.now();
            if (msg.t === "ping") {
                const ch = (replyCh && replyCh.readyState === "open")
                    ? replyCh
                    : this._hostChannels.find((c) => c && c.readyState === "open");
                if (ch) {
                    try { ch.send(JSON.stringify({ t: "pong", ts: msg.ts })); } catch (e) {}
                }
                return;
            }
            if (msg.t === "rtt" || (typeof msg.rttMs === "number" && msg.rttMs > 0)) {
                const isRttPacket = msg.t === "rtt";
                const rawRtt = isRttPacket ? msg.ms : msg.rttMs;
                const prevMs = Number(this.hostLatencyMs) || 0;
                const rawNum = Math.max(1, Math.min(999, Math.round(Number(rawRtt) || 0)));
                const nextMs = (prevMs > 0 && this.hostTransport === "webrtc_lan")
                    ? Math.round(prevMs * 0.7 + rawNum * 0.3)
                    : rawNum;
                if (rawNum > 0) {
                    this.hostLatencyMs = nextMs;
                    if (isRttPacket) {
                        const padModal = document.getElementById("screen-tv-pad");
                        if (padModal && !padModal.classList.contains("hidden")) {
                            this.renderHostModalUI();
                        }
                    }
                    const prevWarn = Boolean(this.hostHighRttWarn);
                    if (nextMs >= 180) {
                        this._hostHighRttStreak = (this._hostHighRttStreak || 0) + 1;
                        if (this._hostHighRttStreak >= 2) this.hostHighRttWarn = true;
                    } else if (nextMs <= 150) {
                        this._hostHighRttStreak = 0;
                        this.hostHighRttWarn = false;
                    }
                    const nextWarn = Boolean(this.hostHighRttWarn);
                    const warnChanged = prevWarn !== nextWarn;
                    const nowMs = Date.now();
                    const isPlayingNow = Boolean(window.game && window.game.state === "playing");
                    const healthyMinMs = (isPlayingNow && !warnChanged && !prevWarn && !nextWarn) ? 8000 : 2500;
                    const allowHudSync = !isPlayingNow || !this._lastHudRttSyncAt || (nowMs - this._lastHudRttSyncAt) >= healthyMinMs;
                    if (allowHudSync && window.game && typeof window.game.syncInputModeHUD === "function" && (warnChanged || Math.abs(nextMs - prevMs) >= 10)) {
                        this._lastHudRttSyncAt = nowMs;
                        window.game.syncInputModeHUD();
                    }
                }
                if (isRttPacket) return;
            }
            if (msg.t === "bye") {
                this.stopHostSession(true);
                return;
            }
            const tv = window.MarinextTV;
            const game = window.game;

            // Live Phone Remote Keyboard -> TV Text Input Sync
            if (msg.t === "txt_open" || msg.t === "txt" || msg.t === "txt_done" || msg.t === "txt_cancel") {
                const candidate = (msg.fieldId ? document.getElementById(msg.fieldId) : null) ||
                    this._remoteEditingEl ||
                    (tv ? tv.focusedEl : null);
                if (msg.t === "txt_open") {
                    if (candidate && this.isEditableField(candidate) && (!tv || tv.isVisibleElement(candidate))) {
                        this.startRemoteTextEdit(candidate);
                    }
                    return;
                }
                if (msg.t === "txt_cancel") {
                    this.stopRemoteTextEdit(false);
                    return;
                }
                if (candidate && this.isEditableField(candidate)) {
                    const maxLen = Number(candidate.maxLength) > 0 ? Number(candidate.maxLength) : 600;
                    const cleanVal = String(msg.val !== undefined ? msg.val : "").slice(0, maxLen);
                    if (candidate.value !== cleanVal) {
                        candidate.value = cleanVal;
                        try {
                            candidate.dispatchEvent(new Event("input", { bubbles: true }));
                            candidate.dispatchEvent(new Event("change", { bubbles: true }));
                        } catch (e) {}
                    }
                    if (candidate.tagName === "TEXTAREA") {
                        candidate.scrollTop = candidate.scrollHeight;
                    }
                    if (msg.t === "txt_done") {
                        this.stopRemoteTextEdit(true);
                    } else if (this._remoteEditingEl !== candidate) {
                        this.startRemoteTextEdit(candidate);
                    } else {
                        this.positionTypingPill(candidate);
                    }
                } else if (msg.t === "txt_done") {
                    this.stopRemoteTextEdit(false);
                }
                return;
            }

            if (!tv) return;

            if (typeof msg.l !== "undefined" || typeof msg.r !== "undefined" || typeof msg.j !== "undefined") {
                let seqOk = true;
                if (typeof msg.seq === "number") {
                    if (msg.seq <= 2 && this._hostLastStateSeq > 10) {
                        this._hostLastStateSeq = 0;
                    }
                    if (msg.seq < this._hostLastStateSeq) {
                        seqOk = false;
                    } else {
                        this._hostLastStateSeq = msg.seq;
                    }
                }
                if (seqOk) {
                    const nl = Boolean(msg.l);
                    const nr = Boolean(msg.r);
                    const nj = Boolean(msg.j);
                    this._hostLastHeldAt = (nl || nr || nj) ? Date.now() : 0;
                    tv.setPhonePadState({
                        left: nl,
                        right: nr,
                        jump: nj
                    });
                }
            }

            if (msg.ev && msg.eid) {
                if (msg.eid === 1 && this._hostLastEventId > 1) {
                    this._hostLastEventId = 0;
                }
                if (msg.eid === this._hostLastEventId) return;
                this._hostLastEventId = msg.eid;
                const isPlaying = tv.isGameplayActive();
                const ev = msg.ev;
                const modalActionMap = {
                    modal_restart: "btn-restart",
                    modal_map: "btn-to-map",
                    modal_next: "btn-next-level",
                    modal_resume: "btn-resume"
                };
                if (modalActionMap[ev]) {
                    const modalEl = document.getElementById("screen-modal");
                    const btn = document.getElementById(modalActionMap[ev]);
                    if (modalEl && !modalEl.classList.contains("hidden") && btn && !btn.classList.contains("hidden") && !btn.disabled) {
                        try { btn.click(); } catch (e) {}
                        this.pushHostContextIfChanged(true);
                        tv.scheduleFocusSync(60);
                    }
                    return;
                }
                if (ev === "pause") {
                    if (game) {
                        if (isPlaying) game.pauseGame();
                        else if (game.state === "paused") game.resumeGame();
                        tv.scheduleFocusSync(60);
                    }
                    return;
                }
                if (ev === "back") {
                    tv.triggerBack();
                    return;
                }
                if (!isPlaying) {
                    if (ev === "nav_up" || ev === "jump") tv.moveFocus("up");
                    else if (ev === "nav_down" || ev === "slam") tv.moveFocus("down");
                    else if (ev === "nav_left") tv.moveFocus("left");
                    else if (ev === "nav_right") tv.moveFocus("right");
                    else if (ev === "ok" || ev === "fire") tv.activateFocused();
                    return;
                }
                if (game) {
                    if (ev === "jump") game.input.jumpPressed = true;
                    else if (ev === "fire" && game.player && game.player.hasFire) game.input.firePressed = true;
                    else if (ev === "dash" && game.player && typeof game.isAbilityUnlocked === "function" && game.isAbilityUnlocked("dash")) {
                        game.player.tryDash(game);
                    } else if (ev === "slam" && game.player && typeof game.isAbilityUnlocked === "function" && game.isAbilityUnlocked("slam") && typeof game.player.tryGroundSlam === "function") {
                        game.player.tryGroundSlam(game);
                    } else if (ev === "slow" && typeof game.isAbilityUnlocked === "function" && game.isAbilityUnlocked("timeSlow") && typeof game.activateTimeSlow === "function") {
                        game.activateTimeSlow();
                    }
                }
            }
        },

        renderHostModalUI() {
            const codeEl = document.getElementById("tv-pad-pin-code");
            const qrWrap = document.getElementById("tv-pad-qr-box");
            const urlEl = document.getElementById("tv-pad-url-text");
            const statusEl = document.getElementById("tv-pad-status-pill");
            const btnDisconnect = document.getElementById("btn-tv-pad-disconnect");

            const langCode = (window.game && window.game.lang) || "en";
            const qrUrl = `${KUMANDA_BASE_URL}?code=${this.hostCode || "0000"}&lang=${langCode}`;
            if (codeEl) codeEl.textContent = this.hostCode || "----";
            if (urlEl) urlEl.textContent = `${KUMANDA_BASE_URL}?code=${this.hostCode || "0000"}`;
            if (qrWrap && this.hostCode && qrWrap.dataset.qrKey !== qrUrl) {
                qrWrap.dataset.qrKey = qrUrl;
                qrWrap.innerHTML = renderQrSvg(qrUrl, 184);
            }
            if (statusEl) {
                if (this.hostState === "connected") {
                    const ms = this.hostLatencyMs || (this.hostTransport === "webrtc_lan" ? 10 : 45);
                    statusEl.textContent = this.hostTransport === "webrtc_lan"
                        ? txt("tvPadStatusConnectedP2P", { ms })
                        : txt("tvPadStatusConnectedRelay", { ms });
                    statusEl.className = "tv-pad-status status-online";
                } else if (this.hostState === "handshake") {
                    statusEl.textContent = txt("tvPadStatusHandshake");
                    statusEl.className = "tv-pad-status status-handshake";
                } else {
                    statusEl.textContent = txt("tvPadStatusWaiting");
                    statusEl.className = "tv-pad-status status-waiting";
                }
            }
            if (btnDisconnect) {
                btnDisconnect.classList.toggle("hidden", this.hostState !== "connected");
            }
            const wifiEl = document.getElementById("tv-pad-wifi-text");
            if (wifiEl) {
                const wTxt = txt("tvPadWifiWarning");
                if (wTxt && wTxt !== "tvPadWifiWarning") wifiEl.textContent = wTxt;
            }
        },

        // --------------------------------------------------------------------
        // Mobile In-App Companion Controller Client (Runs inside Mobile App)
        // --------------------------------------------------------------------
        clientCode: "",
        clientState: "idle", // "idle" | "connecting" | "connected"
        clientTransport: "",
        clientLatencyMs: 0,
        _clientPc: null,
        _clientPadCh: null,
        _clientCmdCh: null,
        _clientTimer: null,
        _clientPingTimer: null,
        _clientRelayCtxTimer: null,
        _clientLastRelayCtxRaw: "",
        _clientLastCode: "",
        _clientRelayWarnDismissed: false,
        _clientMenuPref: "auto", // "auto" | "open" | "closed"
        _clientLastMode: "",
        _clientTextInputCtx: null,
        _clientKbOpen: false,
        _clientKbLastSentAt: 0,
        _clientKbThrottleTimer: null,
        _clientKbLastVal: "",
        _clientHeld: { l: 0, r: 0, j: 0 },
        _clientSeq: 0,
        _clientEventId: 0,
        _clientConnectToken: 0,
        _clientManualDisconnect: false,
        _clientLastPongAt: 0,
        _clientResumeTimer: null,
        _clientPendingReconnect: false,
        _clientWasHidden: false,
        _clientHostLang: "",
        _clientDpadScalePct: 100,
        _clientTouchMap: new Map(),

        loadMobileDpadScale() {
            try {
                const n = Number(localStorage.getItem("marinext_tv_pad_dpad_scale"));
                if (Number.isFinite(n) && n >= 80 && n <= 155) {
                    return Math.round(n / 5) * 5;
                }
            } catch (e) {}
            return 100;
        },

        applyMobileDpadScale(pct, persist = true) {
            const raw = Number(pct);
            const clamped = Number.isFinite(raw) ? Math.max(80, Math.min(155, Math.round(raw / 5) * 5)) : 100;
            this._clientDpadScalePct = clamped;
            const scale = clamped / 100;
            const hitPad = Math.round(14 * scale);
            const deck = document.getElementById("mobile-pad-deck");
            if (deck) {
                deck.style.setProperty("--mpad-dpad-scale", scale.toFixed(2));
                deck.style.setProperty("--mpad-hit-pad", `${hitPad}px`);
            }
            const slider = document.getElementById("mpad-size-slider");
            if (slider) slider.value = String(clamped);
            const badge = document.getElementById("mpad-size-val");
            if (badge) badge.textContent = `${clamped}%`;
            if (persist) {
                try { localStorage.setItem("marinext_tv_pad_dpad_scale", String(clamped)); } catch (e) {}
            }
        },

        setMobileSizePanelOpen(open) {
            const isOpen = Boolean(open);
            const panel = document.getElementById("mpad-size-panel");
            const btn = document.getElementById("btn-mpad-size-toggle");
            const deck = document.getElementById("mobile-pad-deck");
            if (panel) panel.classList.toggle("hidden", !isOpen);
            if (btn) btn.classList.toggle("active", isOpen);
            if (deck) deck.classList.toggle("sizing-preview-active", isOpen);
        },

        clientTxt(key, vars) {
            const langCode = this._clientHostLang || (window.game && window.game.lang) || "en";
            if (window.getMarinextBillingText) {
                const res = window.getMarinextBillingText(langCode, key, vars);
                if (res) return res;
            }
            return txt(key, vars);
        },

        sendMobileRemoteText(msgType, valStr) {
            if (this.clientState !== "connected") return;
            const fieldId = (this._clientTextInputCtx && this._clientTextInputCtx.fieldId) || "";
            const obj = { t: msgType, fieldId, seq: ++this._clientSeq };
            if (typeof valStr === "string") obj.val = valStr;
            const raw = JSON.stringify(obj);
            if (this.clientTransport === "webrtc_lan") {
                const openCmd = (this._clientCmdCh && this._clientCmdCh.readyState === "open") ? this._clientCmdCh : null;
                const openPad = (this._clientPadCh && this._clientPadCh.readyState === "open") ? this._clientPadCh : null;
                const targetCh = openCmd || openPad;
                if (targetCh) {
                    try { targetCh.send(raw); } catch (e) {}
                }
            } else if (this.clientCode) {
                fetch(`${RTDB_PAD_BASE}/${this.clientCode}.json`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ relay: raw, updatedAt: Date.now() })
                }).catch(() => {});
            }
        },

        updateMobileKbCounter() {
            const inp = document.getElementById("mpad-remote-kb-input");
            const cnt = document.getElementById("mpad-kb-char-count");
            if (!inp || !cnt) return;
            const maxL = (this._clientTextInputCtx && Number(this._clientTextInputCtx.maxLength) > 0)
                ? Number(this._clientTextInputCtx.maxLength)
                : 600;
            cnt.textContent = `${inp.value.length}/${maxL}`;
        },

        openMobileRemoteKb(ctxOverride) {
            const ctx = ctxOverride || this._clientTextInputCtx;
            const overlay = document.getElementById("mpad-remote-kb-overlay");
            const inp = document.getElementById("mpad-remote-kb-input");
            const lbl = document.getElementById("mpad-kb-field-label");
            if (!overlay || !inp || !ctx || !ctx.active) return;

            const maxL = Number(ctx.maxLength) > 0 ? Number(ctx.maxLength) : 600;
            inp.maxLength = maxL;
            inp.rows = ctx.multiline ? 3 : 1;
            if (!this._clientKbOpen) {
                inp.value = String(ctx.value || "").slice(0, maxL);
                this._clientKbLastVal = inp.value;
            }
            if (lbl) lbl.textContent = `⌨️ ${ctx.label || this.clientTxt("mpadKbFieldLabel") || "TV Text Field"}`;
            const btnOpen = document.getElementById("btn-mpad-open-kb");
            if (btnOpen) btnOpen.textContent = this.clientTxt("mpadKbOpenBtn") || "⌨️ Open Keyboard";
            const btnClear = document.getElementById("btn-mpad-kb-clear");
            if (btnClear) btnClear.textContent = this.clientTxt("mpadKbClearBtn") || "🗑️ Clear";
            const btnCancel = document.getElementById("btn-mpad-kb-cancel");
            if (btnCancel) btnCancel.textContent = this.clientTxt("mpadKbCancelBtn") || "✕ Cancel";
            const btnDone = document.getElementById("btn-mpad-kb-done");
            if (btnDone) btnDone.textContent = this.clientTxt("mpadKbDoneBtn") || "✓ DONE";
            inp.placeholder = this.clientTxt("mpadKbPlaceholder") || "";

            this._clientKbOpen = true;
            overlay.classList.remove("hidden");
            this.updateMobileKbCounter();
            this.sendMobileRemoteText("txt_open");
            try {
                inp.focus();
                if (typeof inp.setSelectionRange === "function") {
                    const len = inp.value.length;
                    inp.setSelectionRange(len, len);
                }
            } catch (e) {}
        },

        closeMobileRemoteKb(sendCancel) {
            const overlay = document.getElementById("mpad-remote-kb-overlay");
            const inp = document.getElementById("mpad-remote-kb-input");
            if (this._clientKbThrottleTimer) {
                clearTimeout(this._clientKbThrottleTimer);
                this._clientKbThrottleTimer = null;
            }
            const wasOpen = this._clientKbOpen;
            this._clientKbOpen = false;
            if (overlay) overlay.classList.add("hidden");
            if (inp) { try { inp.blur(); } catch (e) {} }
            if (wasOpen && sendCancel) {
                this.sendMobileRemoteText("txt_cancel");
            }
        },

        applyMobileClientContext(ctx) {
            if (!ctx || typeof ctx !== "object") return;
            if (ctx.lang && typeof ctx.lang === "string") {
                this._clientHostLang = ctx.lang;
            }
            const fireBtn = document.getElementById("mpad-fire");
            if (fireBtn) {
                const canFire = Boolean(ctx.fire);
                fireBtn.classList.toggle("fire-passive", !canFire);
                fireBtn.disabled = !canFire;
                fireBtn.setAttribute("aria-disabled", canFire ? "false" : "true");
                if (!canFire) fireBtn.classList.remove("pressed");
            }
            const syncSkill = (id, unlocked, onCd) => {
                const el = document.getElementById(id);
                if (!el) return;
                const ok = Boolean(unlocked);
                el.classList.remove("hidden");
                el.classList.toggle("ability-locked", !ok);
                el.disabled = !ok;
                el.setAttribute("aria-disabled", ok ? "false" : "true");
                el.classList.toggle("cooldown-active", ok && Boolean(onCd));
                if (!ok) el.classList.remove("pressed");
            };
            syncSkill("mpad-dash", ctx.dash, ctx.dashCd);
            syncSkill("mpad-slam", ctx.slam, ctx.slamCd);
            syncSkill("mpad-slow", ctx.slow, ctx.slowCd);

            const nextMode = (ctx.mode === "playing") ? "playing" : "menu";
            if (nextMode !== this._clientLastMode) {
                this._clientLastMode = nextMode;
                this._clientMenuPref = "auto";
            }
            const shouldOpen = this._clientMenuPref === "open" || (this._clientMenuPref === "auto" && nextMode !== "playing");
            const strip = document.getElementById("mpad-menu-strip");
            if (strip) strip.classList.toggle("hidden", !shouldOpen);
            const brand = document.getElementById("mpad-center-brand");
            if (brand) brand.classList.toggle("brand-hidden", shouldOpen);
            const tgl = document.getElementById("btn-mpad-menu-toggle");
            if (tgl) tgl.classList.toggle("active", shouldOpen);

            const ma = (ctx.modalActions && ctx.modalActions.open) ? ctx.modalActions : null;
            const deck = document.getElementById("mobile-pad-deck");
            const leftCluster = document.getElementById("mpad-modal-left-actions");
            const rightCluster = document.getElementById("mpad-modal-right-actions");
            const btnRestart = document.getElementById("mpad-modal-restart");
            const btnMap = document.getElementById("mpad-modal-map");
            const btnNext = document.getElementById("mpad-modal-next");
            const btnResume = document.getElementById("mpad-modal-resume");

            if (btnRestart) btnRestart.textContent = this.clientTxt("mpadModalRestart") || "🔄 Restart";
            if (btnMap) btnMap.textContent = this.clientTxt("mpadModalMap") || "🗺️ Map";
            if (btnNext) btnNext.textContent = this.clientTxt("mpadModalNext") || "▶ Next Level";
            if (btnResume) btnResume.textContent = this.clientTxt("mpadModalResume") || "▶ Resume";
            const sizeBtn = document.getElementById("btn-mpad-size-toggle");
            if (sizeBtn) sizeBtn.textContent = this.clientTxt("mpadSizeBtn") || "🎛️ Size";
            const sizeTitle = document.getElementById("mpad-size-title");
            if (sizeTitle) sizeTitle.textContent = this.clientTxt("mpadSizeTitle") || "🎮 Controller Size & Touch Area";
            const sizeReset = document.getElementById("btn-mpad-size-reset");
            if (sizeReset) sizeReset.textContent = this.clientTxt("mpadSizeReset") || "↺ Reset";
            const sizeDone = document.getElementById("btn-mpad-size-done");
            if (sizeDone) sizeDone.textContent = this.clientTxt("mpadSizeDone") || "✓ Done";
            this.updateMobileRelayWarningUI();

            const showRestart = Boolean(ma && ma.restart);
            const showMap = Boolean(ma && ma.map);
            const showNext = Boolean(ma && ma.next);
            const showResume = Boolean(ma && ma.resume);
            const hasAnyModal = Boolean(ma && (showRestart || showMap || showNext || showResume));

            if (hasAnyModal) this.setMobileSizePanelOpen(false);
            if (deck) deck.classList.toggle("mpad-modal-active", hasAnyModal);
            if (btnRestart) btnRestart.classList.toggle("hidden", !showRestart);
            if (btnMap) btnMap.classList.toggle("hidden", !showMap);
            if (btnNext) btnNext.classList.toggle("hidden", !showNext);
            if (btnResume) btnResume.classList.toggle("hidden", !showResume);
            if (leftCluster) {
                leftCluster.classList.toggle("hidden", !hasAnyModal);
                leftCluster.classList.toggle("is-empty", !(showRestart || showMap));
            }
            if (rightCluster) {
                rightCluster.classList.toggle("hidden", !hasAnyModal);
                rightCluster.classList.toggle("is-empty", !(showNext || showResume));
            }

            const prevTi = this._clientTextInputCtx;
            const ti = (ctx.textInput && ctx.textInput.active) ? ctx.textInput : null;
            this._clientTextInputCtx = ti;
            const kbBtn = document.getElementById("btn-mpad-open-kb");
            if (kbBtn) {
                kbBtn.textContent = this.clientTxt("mpadKbOpenBtn") || "⌨️ Open Keyboard";
                kbBtn.classList.toggle("hidden", !ti);
            }
            if (!ti) {
                if (this._clientKbOpen) this.closeMobileRemoteKb(false);
            } else if (ti.editing && (!this._clientKbOpen || !prevTi || prevTi.fieldId !== ti.fieldId)) {
                this.openMobileRemoteKb(ti);
            }
        },

        toggleMobileMenuPad() {
            const strip = document.getElementById("mpad-menu-strip");
            if (!strip) return;
            const nowHidden = strip.classList.toggle("hidden");
            this._clientMenuPref = nowHidden ? "closed" : "open";
            const brand = document.getElementById("mpad-center-brand");
            if (brand) brand.classList.toggle("brand-hidden", !nowHidden);
            const tgl = document.getElementById("btn-mpad-menu-toggle");
            if (tgl) tgl.classList.toggle("active", !nowHidden);
        },

        updateMobileReconnectUI() {
            const btn = document.getElementById("btn-mpad-reconnect");
            if (!btn) return;
            const valid = Boolean(this._clientLastCode && /^[0-9]{4}$/.test(this._clientLastCode) && this.clientState !== "connected");
            btn.classList.toggle("hidden", !valid);
            if (valid) {
                btn.textContent = this.clientTxt("mpadReconnectBtn", { code: this._clientLastCode }) || `🔄 Reconnect (${this._clientLastCode})`;
            }
        },

        updateMobileRelayWarningUI() {
            const box = document.getElementById("mpad-relay-warning");
            const txtEl = document.getElementById("mpad-relay-warn-text");
            if (txtEl) {
                const wTxt = this.clientTxt("mpadRelayWarn");
                if (wTxt && wTxt !== "mpadRelayWarn") txtEl.textContent = wTxt;
            }
            if (box) {
                const show = Boolean(this.clientState === "connected" && this.clientTransport === "firebase_relay" && !this._clientRelayWarnDismissed);
                box.classList.toggle("hidden", !show);
            }
        },

        releaseAllMobileHeldTouches() {
            const hadAny = this._clientTouchMap.size > 0 || this._clientHeld.l || this._clientHeld.r || this._clientHeld.j;
            this._clientTouchMap.clear();
            document.querySelectorAll("#mobile-pad-deck .touch-btn.pressed, #mobile-pad-deck .mpad-nav-btn.pressed").forEach((el) => {
                el.classList.remove("pressed");
            });
            this._clientHeld = { l: 0, r: 0, j: 0 };
            if (hadAny && this.clientState === "connected") {
                this.sendMobilePadState(null);
            }
        },

        openMobileControllerModal() {
            const modal = document.getElementById("screen-mobile-pad");
            if (!modal) return;
            this.initMobilePadControls();
            this.applyMobileDpadScale(this.loadMobileDpadScale(), false);
            this.setMobileSizePanelOpen(false);
            this.syncAllLocalizedLabels();
            const wifiTxt = document.getElementById("mpad-wifi-text");
            if (wifiTxt) wifiTxt.textContent = this.clientTxt("mpadWifiWarn");
            this.updateMobileReconnectUI();
            this.updateMobileRelayWarningUI();
            this.applyMobileClientContext({ mode: "menu", fire: false, dash: false, slam: false, slow: false, modalActions: null });
            modal.classList.remove("hidden");
            this.renderMobileClientUI();
        },

        closeMobileControllerModal() {
            this.disconnectMobileClient(true, "", { manual: true });
            const modal = document.getElementById("screen-mobile-pad");
            if (modal) modal.classList.add("hidden");
        },

        disconnectMobileClient(sendBye = true, customStatusMsg = "", opts = {}) {
            this._clientConnectToken++;
            if (opts && opts.manual) {
                this._clientManualDisconnect = true;
                this._clientPendingReconnect = false;
            }
            if (this._clientResumeTimer) {
                clearTimeout(this._clientResumeTimer);
                this._clientResumeTimer = null;
            }
            const prevCode = this.clientCode;
            const wasConnOrConnecting = (this.clientState === "connected" || this.clientState === "connecting");
            if (this._clientTimer) { clearInterval(this._clientTimer); this._clientTimer = null; }
            if (this._clientPingTimer) { clearInterval(this._clientPingTimer); this._clientPingTimer = null; }
            if (this._clientHeldKeepaliveTimer) { clearInterval(this._clientHeldKeepaliveTimer); this._clientHeldKeepaliveTimer = null; }
            if (this._clientRelayCtxTimer) { clearInterval(this._clientRelayCtxTimer); this._clientRelayCtxTimer = null; }
            if (!sendBye && !this._clientManualDisconnect && typeof document !== "undefined" && document.visibilityState === "hidden" && this._clientLastCode) {
                this._clientPendingReconnect = true;
            }
            this._clientLastRelayCtxRaw = "";
            this._clientMenuPref = "auto";
            this._clientLastMode = "";
            this._clientHostLang = "";
            this._clientTextInputCtx = null;
            this.closeMobileRemoteKb(false);
            this.setMobileSizePanelOpen(false);

            const oldPad = this._clientPadCh;
            const oldCmd = this._clientCmdCh;
            const oldPc = this._clientPc;
            this._clientPadCh = null;
            this._clientCmdCh = null;
            this._clientPc = null;

            if (sendBye && wasConnOrConnecting) {
                const byePayload = JSON.stringify({ t: "bye", seq: ++this._clientSeq, ts: Date.now() });
                const openCh = (oldCmd && oldCmd.readyState === "open") ? oldCmd : ((oldPad && oldPad.readyState === "open") ? oldPad : null);
                if (openCh) {
                    try { openCh.send(byePayload); } catch (e) {}
                }
                if (prevCode) {
                    try {
                        fetch(`${RTDB_PAD_BASE}/${prevCode}.json`, {
                            method: "PATCH",
                            keepalive: true,
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ relay: byePayload, state: "disconnected", updatedAt: Date.now() })
                        }).catch(() => {});
                    } catch (e) {}
                }
            }

            if (oldPad) oldPad.onopen = oldPad.onmessage = oldPad.onclose = oldPad.onerror = null;
            if (oldCmd) oldCmd.onopen = oldCmd.onmessage = oldCmd.onclose = oldCmd.onerror = null;
            if (oldPc) oldPc.onicecandidate = oldPc.ondatachannel = oldPc.onconnectionstatechange = oldPc.oniceconnectionstatechange = null;
            const closeOld = () => {
                if (oldPad) { try { oldPad.close(); } catch (e) {} }
                if (oldCmd) { try { oldCmd.close(); } catch (e) {} }
                if (oldPc) { try { oldPc.close(); } catch (e) {} }
            };
            if (sendBye && wasConnOrConnecting && (oldPad || oldCmd || oldPc)) {
                setTimeout(closeOld, 140);
            } else {
                closeOld();
            }

            this.clientCode = "";
            this.clientState = "idle";
            this.clientTransport = "";
            this.clientLatencyMs = 0;
            this._clientRttSeeded = false;
            this._clientLastSentRtt = 0;
            this._clientLastRttSentAt = 0;
            this._clientSeq = 0;
            this._clientEventId = 0;
            this._clientHeld = { l: 0, r: 0, j: 0 };
            this._clientTouchMap.clear();
            this.applyMobileClientContext({ mode: "menu", fire: false, dash: false, slam: false, slow: false, modalActions: null });
            this.renderMobileClientUI();
            const pinInp = document.getElementById("mpad-pin-input");
            if (pinInp && this._clientLastCode && !pinInp.value) {
                pinInp.value = this._clientLastCode;
            }
            this.updateMobileReconnectUI();
            this.updateMobileRelayWarningUI();
            if (customStatusMsg) {
                this.setMobileStatus(customStatusMsg);
            }
        },

        async connectMobileClient(codeRaw, opts = {}) {
            const code = String(codeRaw || "").replace(/\D/g, "").slice(0, 4);
            const isAuto = Boolean(opts && opts.isAutoReconnect);
            if (code.length !== 4) {
                this.setMobileStatus(this.clientTxt("mobilePadStatusError"));
                return;
            }
            if (typeof navigator !== "undefined" && navigator.onLine === false) {
                this.setMobileStatus(this.clientTxt("mpadOfflineErr") || this.clientTxt("mpadWifiWarn"));
                return;
            }
            this._clientManualDisconnect = false;
            this._clientPendingReconnect = false;
            this._clientLastPongAt = Date.now();
            this._clientLastCode = code;
            this._clientRelayWarnDismissed = false;
            this.disconnectMobileClient(false);
            const connTok = ++this._clientConnectToken;
            this.clientCode = code;
            this.clientState = "connecting";
            this.renderMobileClientUI();
            this.setMobileStatus(isAuto ? (this.clientTxt("mpadReconnecting", { code }) || this.clientTxt("mobilePadStatusConnecting")) : this.clientTxt("mobilePadStatusConnecting"));

            try {
                let res = await fetch(`${RTDB_PAD_BASE}/${code}.json`, { cache: "no-store" });
                if (connTok !== this._clientConnectToken) return;
                if (!res.ok) throw new Error("fetch_fail");
                let session = await res.json();
                if (!session || session.state === "disconnected") throw new Error("not_found");
                if (session.state !== "waiting") {
                    try {
                        await fetch(`${RTDB_PAD_BASE}/${code}.json`, {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ reconnectReq: Date.now(), updatedAt: Date.now() })
                        });
                    } catch (e) {}
                    for (let attempt = 0; attempt < 6; attempt++) {
                        await new Promise((r) => setTimeout(r, 1000));
                        if (connTok !== this._clientConnectToken) return;
                        try {
                            res = await fetch(`${RTDB_PAD_BASE}/${code}.json`, { cache: "no-store" });
                            if (!res.ok) continue;
                            session = await res.json();
                            if (!session || session.state === "disconnected") throw new Error("not_found");
                            if (session.state === "waiting" && session.offer) break;
                        } catch (pollErr) {
                            if (pollErr && pollErr.message === "not_found") throw pollErr;
                        }
                    }
                }
                if (!session || !session.offer || session.state === "disconnected") throw new Error("not_found");

                if (session.hostCtx && typeof session.hostCtx === "string") {
                    try { this.applyMobileClientContext(JSON.parse(session.hostCtx)); } catch (e) {}
                }

                const hasRtc = typeof RTCPeerConnection === "function" && session.offer !== "relay-only";
                let connectedDone = false;
                let pingTick = 0;

                const finishConnected = (transport) => {
                    if (connTok !== this._clientConnectToken) return;
                    if (connectedDone && this.clientTransport === "webrtc_lan") return;
                    connectedDone = true;
                    this.clientState = "connected";
                    this.clientTransport = transport;
                    this.renderMobileClientUI();
                    if (transport === "webrtc_lan" && this._clientRelayCtxTimer) {
                        clearInterval(this._clientRelayCtxTimer);
                        this._clientRelayCtxTimer = null;
                    }
                    if (transport === "firebase_relay" && !this._clientRelayCtxTimer) {
                        this._clientRelayCtxTimer = setInterval(async () => {
                            if (connTok !== this._clientConnectToken || this.clientState !== "connected" || this.clientTransport !== "firebase_relay" || !this.clientCode) return;
                            try {
                                const t0 = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
                                const cr = await fetch(`${RTDB_PAD_BASE}/${this.clientCode}/hostCtx.json`, { cache: "no-store" });
                                const dt = ((typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now()) - t0;
                                if (!cr.ok || connTok !== this._clientConnectToken) return;
                                const rawSample = Math.max(15, Math.min(999, Math.round(dt + 28)));
                                const prevMs = Number(this.clientLatencyMs) || 45;
                                this.clientLatencyMs = Math.round(prevMs * 0.7 + rawSample * 0.3);
                                if (typeof this.setMobileStatus === "function") {
                                    this.setMobileStatus(this.clientTxt("mobilePadStatusConnected", { transport: (window.getMarinextUiText ? window.getMarinextUiText((window.game && window.game.lang) || "en", "hudPadRelay") : "Remote").replace(/^[^\s]+\s+/, ""), ms: this.clientLatencyMs }));
                                }
                                const rawCtx = await cr.json();
                                if (typeof rawCtx === "string" && rawCtx !== this._clientLastRelayCtxRaw) {
                                    this._clientLastRelayCtxRaw = rawCtx;
                                    this.applyMobileClientContext(JSON.parse(rawCtx));
                                }
                            } catch (e) {}
                        }, 800);
                    }
                    if (!this._clientPingTimer) {
                        this._clientPingTimer = setInterval(() => {
                            if (connTok !== this._clientConnectToken || this.clientState !== "connected") return;
                            const openCh = (this._clientCmdCh && this._clientCmdCh.readyState === "open")
                                ? this._clientCmdCh
                                : ((this._clientPadCh && this._clientPadCh.readyState === "open") ? this._clientPadCh : null);
                            if (openCh) {
                                try { openCh.send(JSON.stringify({ t: "ping", ts: Date.now() })); } catch (e) {}
                            } else if (this.clientTransport === "firebase_relay" && this.clientCode && (pingTick++ % 2 === 0)) {
                                if (this._clientHeld.l || this._clientHeld.r || this._clientHeld.j) return;
                                const t0 = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
                                const curRtt = Math.max(15, Math.round(Number(this.clientLatencyMs) || 45));
                                fetch(`${RTDB_PAD_BASE}/${this.clientCode}.json`, {
                                    method: "PATCH",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({
                                        relay: JSON.stringify({ t: "ping", ts: Date.now(), rttMs: curRtt, seq: ++this._clientSeq }),
                                        updatedAt: Date.now()
                                    })
                                }).then((r) => {
                                    if (r && r.ok && connTok === this._clientConnectToken && this.clientTransport === "firebase_relay") {
                                        const dt = ((typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now()) - t0;
                                        const rawSample = Math.max(15, Math.min(999, Math.round(dt + 28)));
                                        this.clientLatencyMs = Math.round((Number(this.clientLatencyMs) || 45) * 0.7 + rawSample * 0.3);
                                        this.setMobileStatus(this.clientTxt("mobilePadStatusConnected", { transport: (window.getMarinextUiText ? window.getMarinextUiText((window.game && window.game.lang) || "en", "hudPadRelay") : "Remote").replace(/^[^\s]+\s+/, ""), ms: this.clientLatencyMs }));
                                    }
                                }).catch(() => {});
                            }
                        }, 1500);
                    }
                    if (!this._clientHeldKeepaliveTimer) {
                        this._clientHeldKeepaliveTimer = setInterval(() => {
                            if (connTok !== this._clientConnectToken || this.clientState !== "connected") return;
                            if (this._clientHeld.l || this._clientHeld.r || this._clientHeld.j) {
                                this.sendMobilePadState(null);
                            }
                        }, 380);
                    }
                };

                if (hasRtc) {
                    const pc = new RTCPeerConnection({
                        iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
                    });
                    this._clientPc = pc;
                    const localCand = [];
                    let answerSent = false;
                    let icePatchTimer = null;
                    let iceWaitResolve = null;
                    let seenHostV4 = false;
                    let seenSrflx = false;
                    const flushClientIce = () => {
                        if (icePatchTimer) {
                            clearTimeout(icePatchTimer);
                            icePatchTimer = null;
                        }
                        if (!answerSent || connTok !== this._clientConnectToken || this._clientPc !== pc) return;
                        fetch(`${RTDB_PAD_BASE}/${code}.json`, {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                padIce: JSON.stringify(localCand).slice(0, 15500),
                                updatedAt: Date.now()
                            })
                        }).catch(() => {});
                    };
                    pc.onicecandidate = (ev) => {
                        if (connTok !== this._clientConnectToken || this._clientPc !== pc) return;
                        if (ev.candidate) {
                            const cObj = ev.candidate.toJSON ? ev.candidate.toJSON() : ev.candidate;
                            localCand.push(cObj);
                            const cStr = String((cObj && cObj.candidate) || "");
                            if (cStr.includes("typ host") && !cStr.includes(".local")) seenHostV4 = true;
                            if (cStr.includes("typ srflx")) seenSrflx = true;
                            if (iceWaitResolve && seenHostV4 && seenSrflx) {
                                const res = iceWaitResolve;
                                iceWaitResolve = null;
                                res();
                            }
                            if (answerSent && !icePatchTimer) {
                                icePatchTimer = setTimeout(flushClientIce, 120);
                            }
                        } else if (iceWaitResolve) {
                            const res = iceWaitResolve;
                            iceWaitResolve = null;
                            res();
                        }
                    };
                    pc.onconnectionstatechange = () => {
                        if (connTok !== this._clientConnectToken || this._clientPc !== pc) return;
                        if ((pc.connectionState === "failed" || pc.connectionState === "closed") && this.clientState === "connected" && this.clientTransport === "webrtc_lan") {
                            this.disconnectMobileClient(false, this.clientTxt("mpadDisconnectedNotice"));
                        }
                    };

                    const wireCh = (ch) => {
                        if (!ch || connTok !== this._clientConnectToken) return;
                        if (ch.label === "pad") this._clientPadCh = ch;
                        else this._clientCmdCh = ch;
                        ch.onopen = () => {
                            if (connTok === this._clientConnectToken) finishConnected("webrtc_lan");
                        };
                        ch.onclose = () => {
                            if (connTok !== this._clientConnectToken) return;
                            const anyOpen = (this._clientPadCh && this._clientPadCh.readyState === "open") ||
                                (this._clientCmdCh && this._clientCmdCh.readyState === "open");
                            if (!anyOpen && this.clientState === "connected" && this.clientTransport === "webrtc_lan") {
                                this.disconnectMobileClient(false, this.clientTxt("mpadDisconnectedNotice"));
                            }
                        };
                        ch.onmessage = (ev) => {
                            if (connTok !== this._clientConnectToken) return;
                            try {
                                const msg = JSON.parse(ev.data);
                                if (msg.t === "pong" && msg.ts) {
                                    const nowTs = Date.now();
                                    this._clientLastPongAt = nowTs;
                                    const rawSample = Math.max(1, Math.min(999, nowTs - Number(msg.ts)));
                                    const prevMs = Number(this.clientLatencyMs) || 0;
                                    const ms = this._clientRttSeeded && prevMs > 0
                                        ? Math.round(prevMs * 0.7 + rawSample * 0.3)
                                        : rawSample;
                                    this._clientRttSeeded = true;
                                    this.clientLatencyMs = ms;
                                    this.setMobileStatus(this.clientTxt("mobilePadStatusConnected", { transport: (window.getMarinextUiText ? window.getMarinextUiText((window.game && window.game.lang) || "en", "hudPadLan") : "Direct Wi-Fi").replace(/^[^\s]+\s+/, ""), ms }));
                                    const rttCh = (this._clientCmdCh && this._clientCmdCh.readyState === "open")
                                        ? this._clientCmdCh
                                        : ((this._clientPadCh && this._clientPadCh.readyState === "open") ? this._clientPadCh : null);
                                    const lastSent = Number(this._clientLastSentRtt) || 0;
                                    const crossedWarn = (lastSent < 180 && ms >= 180) || (lastSent > 150 && ms <= 150);
                                    const dueKeepalive = !this._clientLastRttSentAt || (nowTs - this._clientLastRttSentAt) >= 10000;
                                    if (rttCh && (!lastSent || Math.abs(ms - lastSent) >= 5 || crossedWarn || dueKeepalive)) {
                                        this._clientLastSentRtt = ms;
                                        this._clientLastRttSentAt = nowTs;
                                        rttCh.send(JSON.stringify({ t: "rtt", ms }));
                                    }
                                } else if (msg.t === "ctx") {
                                    this.applyMobileClientContext(msg);
                                }
                            } catch (e) {}
                        };
                        if (ch.readyState === "open") {
                            finishConnected("webrtc_lan");
                        }
                    };
                    pc.ondatachannel = (ev) => wireCh(ev.channel);

                    await pc.setRemoteDescription(new RTCSessionDescription(JSON.parse(session.offer)));
                    if (connTok !== this._clientConnectToken) return;
                    if (session.tvIce) {
                        try {
                            const tvIce = JSON.parse(session.tvIce);
                            if (Array.isArray(tvIce)) {
                                for (const c of tvIce) await pc.addIceCandidate(new RTCIceCandidate(c));
                            }
                        } catch (e) {}
                    }
                    if (connTok !== this._clientConnectToken) return;
                    const answer = await pc.createAnswer();
                    if (connTok !== this._clientConnectToken) return;
                    await pc.setLocalDescription(answer);
                    if (connTok !== this._clientConnectToken) return;
                    await new Promise((resolve) => {
                        if (pc.iceGatheringState === "complete" || (seenHostV4 && seenSrflx)) {
                            return resolve();
                        }
                        let doneGather = false;
                        const finishGather = () => {
                            if (doneGather) return;
                            doneGather = true;
                            iceWaitResolve = null;
                            clearTimeout(gatherTimer);
                            pc.removeEventListener("icegatheringstatechange", onState);
                            resolve();
                        };
                        const onState = () => {
                            if (pc.iceGatheringState === "complete") finishGather();
                        };
                        const gatherTimer = setTimeout(finishGather, 500);
                        iceWaitResolve = finishGather;
                        pc.addEventListener("icegatheringstatechange", onState);
                    });
                    if (connTok !== this._clientConnectToken || this._clientPc !== pc) return;
                    answerSent = true;
                    await fetch(`${RTDB_PAD_BASE}/${code}.json`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            answer: JSON.stringify(pc.localDescription),
                            padIce: JSON.stringify(localCand).slice(0, 15500),
                            padName: "Marinext Mobile App",
                            state: "handshake",
                            updatedAt: Date.now()
                        })
                    });
                    if (connTok !== this._clientConnectToken) return;

                    setTimeout(() => {
                        if (connTok === this._clientConnectToken && !connectedDone && this.clientState === "connecting") {
                            if (icePatchTimer) {
                                clearTimeout(icePatchTimer);
                                icePatchTimer = null;
                            }
                            [this._clientPadCh, this._clientCmdCh].forEach((c) => {
                                if (!c) return;
                                c.onopen = null;
                                c.onmessage = null;
                                c.onclose = null;
                                c.onerror = null;
                                try { c.close(); } catch (e) {}
                            });
                            this._clientPadCh = null;
                            this._clientCmdCh = null;
                            if (this._clientPc === pc) {
                                pc.onicecandidate = null;
                                pc.ondatachannel = null;
                                pc.onconnectionstatechange = null;
                                try { pc.close(); } catch (e) {}
                                this._clientPc = null;
                            }
                            fetch(`${RTDB_PAD_BASE}/${code}.json`, {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ state: "relay", updatedAt: Date.now() })
                            }).catch(() => {});
                            this.clientLatencyMs = 45;
                            finishConnected("firebase_relay");
                        }
                    }, 4000);
                } else {
                    await fetch(`${RTDB_PAD_BASE}/${code}.json`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            answer: "relay-only",
                            padName: "Marinext Mobile App",
                            state: "relay",
                            updatedAt: Date.now()
                        })
                    });
                    if (connTok !== this._clientConnectToken) return;
                    this.clientLatencyMs = 45;
                    finishConnected("firebase_relay");
                }
            } catch (e) {
                if (connTok !== this._clientConnectToken) return;
                this.clientState = "idle";
                this.renderMobileClientUI();
                const isOfflineNow = (typeof navigator !== "undefined" && navigator.onLine === false);
                if (isAuto && !(opts && opts._retried) && !this._clientManualDisconnect && !isOfflineNow) {
                    this.setMobileStatus(this.clientTxt("mpadReconnecting", { code }) || this.clientTxt("mobilePadStatusConnecting"));
                    setTimeout(() => {
                        if (!this._clientManualDisconnect && this.clientState === "idle" && this._clientLastCode === code) {
                            this.connectMobileClient(code, { isAutoReconnect: true, _retried: true });
                        }
                    }, 1800);
                    return;
                }
                this.setMobileStatus(isOfflineNow ? (this.clientTxt("mpadOfflineErr") || this.clientTxt("mpadWifiWarn")) : (this.clientTxt("mpadNotFoundWifi") || this.clientTxt("mobilePadStatusError")));
            }
        },

        async handleMobileClientResume() {
            const modal = document.getElementById("screen-mobile-pad");
            if (!modal || modal.classList.contains("hidden")) return;
            if (this._clientManualDisconnect || !this._clientLastCode) return;
            if (this.clientState === "idle" || this._clientPendingReconnect) {
                this.connectMobileClient(this._clientLastCode, { isAutoReconnect: true });
                return;
            }
            if (this.clientState !== "connected") return;
            if (this.clientTransport === "webrtc_lan") {
                const openCh = (this._clientCmdCh && this._clientCmdCh.readyState === "open")
                    ? this._clientCmdCh
                    : ((this._clientPadCh && this._clientPadCh.readyState === "open") ? this._clientPadCh : null);
                const pcState = this._clientPc ? (this._clientPc.connectionState || this._clientPc.iceConnectionState || "") : "";
                const pcDead = Boolean(this._clientPc && ["failed", "closed", "disconnected"].includes(pcState));
                if (!openCh || pcDead) {
                    this.connectMobileClient(this._clientLastCode, { isAutoReconnect: true });
                    return;
                }
                const probeTs = Date.now();
                try { openCh.send(JSON.stringify({ t: "ping", ts: probeTs })); } catch (e) {}
                if (this._clientResumeTimer) clearTimeout(this._clientResumeTimer);
                this._clientResumeTimer = setTimeout(() => {
                    this._clientResumeTimer = null;
                    if (this._clientManualDisconnect || document.visibilityState === "hidden") return;
                    if (this.clientState === "connected" && this.clientTransport === "webrtc_lan" && this._clientLastPongAt < probeTs) {
                        this.connectMobileClient(this._clientLastCode, { isAutoReconnect: true });
                    }
                }, 1600);
            } else if (this.clientTransport === "firebase_relay" && this.clientCode) {
                try {
                    const res = await fetch(`${RTDB_PAD_BASE}/${this.clientCode}/state.json`, { cache: "no-store" });
                    if (this._clientManualDisconnect || document.visibilityState === "hidden") return;
                    if (res.ok) {
                        const st = await res.json();
                        if (st === "waiting" || st === "disconnected" || st === null) {
                            this.connectMobileClient(this._clientLastCode, { isAutoReconnect: true });
                        }
                    }
                } catch (e) {}
            }
        },

        sendMobilePadState(evAction) {
            if (this.clientState !== "connected") return;
            const payloadObj = {
                t: evAction ? "e" : "s",
                l: this._clientHeld.l,
                r: this._clientHeld.r,
                j: this._clientHeld.j,
                seq: ++this._clientSeq
            };
            if (this.clientTransport === "firebase_relay" && this.clientLatencyMs > 0) {
                payloadObj.rttMs = Math.max(1, Math.round(this.clientLatencyMs));
            }
            if (evAction) {
                payloadObj.ev = evAction;
                payloadObj.eid = ++this._clientEventId;
            }
            const json = JSON.stringify(payloadObj);
            if (this.clientTransport === "webrtc_lan") {
                const openCmd = (this._clientCmdCh && this._clientCmdCh.readyState === "open") ? this._clientCmdCh : null;
                const openPad = (this._clientPadCh && this._clientPadCh.readyState === "open") ? this._clientPadCh : null;
                const targetCh = openCmd || openPad;
                if (targetCh) {
                    try { targetCh.send(json); } catch (e) {}
                } else {
                    this.disconnectMobileClient(false, this.clientTxt("mpadDisconnectedNotice"));
                }
            } else if (this.clientCode) {
                fetch(`${RTDB_PAD_BASE}/${this.clientCode}.json`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ relay: json, updatedAt: Date.now() })
                }).catch(() => {});
            }
        },

        setMobileStatus(message) {
            const el = document.getElementById("mobile-pad-status");
            if (el) el.textContent = message;
            const deckEl = document.getElementById("mobile-pad-status-deck");
            if (deckEl) deckEl.textContent = message;
        },

        renderMobileClientUI() {
            const setupBox = document.getElementById("mobile-pad-setup");
            const deckBox = document.getElementById("mobile-pad-deck");
            const active = this.clientState === "connected";
            if (setupBox) setupBox.classList.toggle("hidden", active);
            if (deckBox) deckBox.classList.toggle("hidden", !active);
            this.updateMobileReconnectUI();
            this.updateMobileRelayWarningUI();
            if (active) {
                const langNow = (window.game && window.game.lang) || "en";
                const rawLbl = this.clientTransport === "webrtc_lan"
                    ? (window.getMarinextUiText ? window.getMarinextUiText(langNow, "hudPadLan") : "Direct Wi-Fi")
                    : (window.getMarinextUiText ? window.getMarinextUiText(langNow, "hudPadRelay") : "Remote");
                const trLbl = rawLbl.replace(/^[^\s]+\s+/, "");
                this.setMobileStatus(this.clientTxt("mobilePadStatusConnected", { transport: trLbl, ms: this.clientLatencyMs || 12 }));
            }
        },

        initMobilePadControls() {
            if (this._mobileControlsBound) return;
            this._mobileControlsBound = true;

            const syncHeldFromTouches = () => {
                let l = 0, r = 0, j = 0;
                for (const role of this._clientTouchMap.values()) {
                    if (role === "left") l = 1;
                    else if (role === "right") r = 1;
                    else if (role === "jump") j = 1;
                }
                const lEl = document.getElementById("mpad-left");
                const rEl = document.getElementById("mpad-right");
                const jEl = document.getElementById("mpad-jump");
                if (lEl) lEl.classList.toggle("pressed", Boolean(l));
                if (rEl) rEl.classList.toggle("pressed", Boolean(r));
                if (jEl) jEl.classList.toggle("pressed", Boolean(j));

                const jumpEdge = (j && !this._clientHeld.j);
                const changed = l !== this._clientHeld.l || r !== this._clientHeld.r || j !== this._clientHeld.j;
                this._clientHeld.l = l;
                this._clientHeld.r = r;
                this._clientHeld.j = j;
                if (jumpEdge) this.sendMobilePadState("jump");
                else if (changed) this.sendMobilePadState(null);
            };

            const isBtnBlocked = (el) => Boolean(!el || el.disabled || el.classList.contains("hidden") || el.classList.contains("fire-passive") || el.classList.contains("ability-locked"));

            let lastTouchTs = 0;

            const bindHold = (id, role, edgeAction) => {
                const btn = document.getElementById(id);
                if (!btn) return;
                btn.addEventListener("touchstart", (e) => {
                    if (isBtnBlocked(btn)) return;
                    lastTouchTs = Date.now();
                    if (e.cancelable) e.preventDefault();
                    if (navigator.vibrate) try { navigator.vibrate(10); } catch (er) {}
                    if (role) {
                        for (let i = 0; i < e.changedTouches.length; i++) {
                            this._clientTouchMap.set(e.changedTouches[i].identifier, role);
                        }
                        syncHeldFromTouches();
                    } else if (edgeAction) {
                        btn.classList.add("pressed");
                        this.sendMobilePadState(edgeAction);
                    }
                }, { passive: false });
                btn.addEventListener("touchend", () => {
                    lastTouchTs = Date.now();
                    if (!role) btn.classList.remove("pressed");
                }, { passive: true });
                btn.addEventListener("mousedown", (e) => {
                    if (e.button !== 0 || isBtnBlocked(btn) || (Date.now() - lastTouchTs) < 600) return;
                    btn.classList.add("pressed");
                    if (role === "left") { this._clientHeld.l = 1; this.sendMobilePadState(null); }
                    else if (role === "right") { this._clientHeld.r = 1; this.sendMobilePadState(null); }
                    else if (role === "jump") { this._clientHeld.j = 1; this.sendMobilePadState("jump"); }
                    else if (edgeAction) this.sendMobilePadState(edgeAction);
                });
                btn.addEventListener("mouseup", () => {
                    if ((Date.now() - lastTouchTs) < 600) return;
                    btn.classList.remove("pressed");
                    if (role === "left") { this._clientHeld.l = 0; this.sendMobilePadState(null); }
                    else if (role === "right") { this._clientHeld.r = 0; this.sendMobilePadState(null); }
                    else if (role === "jump") { this._clientHeld.j = 0; this.sendMobilePadState(null); }
                });
            };

            bindHold("mpad-left", "left", null);
            bindHold("mpad-right", "right", null);
            bindHold("mpad-jump", "jump", "jump");
            bindHold("mpad-fire", null, "fire");
            bindHold("mpad-dash", null, "dash");
            bindHold("mpad-slam", null, "slam");
            bindHold("mpad-slow", null, "slow");
            bindHold("mpad-pause", null, "pause");
            bindHold("mpad-nav-up", null, "nav_up");
            bindHold("mpad-nav-down", null, "nav_down");
            bindHold("mpad-nav-left", null, "nav_left");
            bindHold("mpad-nav-right", null, "nav_right");
            bindHold("mpad-nav-back", null, "back");
            bindHold("mpad-modal-restart", null, "modal_restart");
            bindHold("mpad-modal-map", null, "modal_map");
            bindHold("mpad-modal-next", null, "modal_next");
            bindHold("mpad-modal-resume", null, "modal_resume");

            const okBtn = document.getElementById("mpad-nav-ok");
            if (okBtn) {
                const triggerOk = () => {
                    if (this._clientTextInputCtx && this._clientTextInputCtx.active) {
                        this.openMobileRemoteKb(this._clientTextInputCtx);
                    } else {
                        this.sendMobilePadState("ok");
                    }
                };
                okBtn.addEventListener("touchstart", (e) => {
                    if (isBtnBlocked(okBtn)) return;
                    if (e.cancelable) e.preventDefault();
                    if (navigator.vibrate) try { navigator.vibrate(10); } catch (er) {}
                    okBtn.classList.add("pressed");
                    triggerOk();
                }, { passive: false });
                okBtn.addEventListener("touchend", () => okBtn.classList.remove("pressed"), { passive: true });
                okBtn.addEventListener("mousedown", (e) => {
                    if (e.button !== 0 || isBtnBlocked(okBtn)) return;
                    okBtn.classList.add("pressed");
                    triggerOk();
                });
                okBtn.addEventListener("mouseup", () => okBtn.classList.remove("pressed"));
            }

            const kbOpenBtn = document.getElementById("btn-mpad-open-kb");
            if (kbOpenBtn) {
                kbOpenBtn.addEventListener("click", () => {
                    if (this._clientTextInputCtx && this._clientTextInputCtx.active) {
                        this.openMobileRemoteKb(this._clientTextInputCtx);
                    }
                });
            }
            const kbInp = document.getElementById("mpad-remote-kb-input");
            if (kbInp) {
                const flushTxt = () => {
                    this._clientKbThrottleTimer = null;
                    this._clientKbLastSentAt = Date.now();
                    this._clientKbLastVal = kbInp.value;
                    this.sendMobileRemoteText("txt", kbInp.value);
                };
                kbInp.addEventListener("input", () => {
                    this.updateMobileKbCounter();
                    const gap = this.clientTransport === "webrtc_lan" ? 60 : 220;
                    const elapsed = Date.now() - this._clientKbLastSentAt;
                    if (elapsed >= gap) {
                        if (this._clientKbThrottleTimer) {
                            clearTimeout(this._clientKbThrottleTimer);
                            this._clientKbThrottleTimer = null;
                        }
                        flushTxt();
                    } else if (!this._clientKbThrottleTimer) {
                        this._clientKbThrottleTimer = setTimeout(flushTxt, gap - elapsed);
                    }
                });
                kbInp.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" && this._clientTextInputCtx && !this._clientTextInputCtx.multiline) {
                        e.preventDefault();
                        const doneBtn = document.getElementById("btn-mpad-kb-done");
                        if (doneBtn) doneBtn.click();
                    }
                });
            }
            const kbClear = document.getElementById("btn-mpad-kb-clear");
            if (kbClear && kbInp) {
                kbClear.addEventListener("click", () => {
                    kbInp.value = "";
                    this.updateMobileKbCounter();
                    this.sendMobileRemoteText("txt", "");
                    try { kbInp.focus(); } catch (e) {}
                });
            }
            const kbCancel = document.getElementById("btn-mpad-kb-cancel");
            if (kbCancel) {
                kbCancel.addEventListener("click", () => this.closeMobileRemoteKb(true));
            }
            const kbDone = document.getElementById("btn-mpad-kb-done");
            if (kbDone && kbInp) {
                kbDone.addEventListener("click", () => {
                    if (this._clientKbThrottleTimer) {
                        clearTimeout(this._clientKbThrottleTimer);
                        this._clientKbThrottleTimer = null;
                    }
                    this.sendMobileRemoteText("txt_done", kbInp.value);
                    this.closeMobileRemoteKb(false);
                });
            }

            const sizeToggleBtn = document.getElementById("btn-mpad-size-toggle");
            if (sizeToggleBtn) {
                sizeToggleBtn.addEventListener("click", () => {
                    const panel = document.getElementById("mpad-size-panel");
                    this.setMobileSizePanelOpen(panel ? panel.classList.contains("hidden") : true);
                });
            }
            const sizeSlider = document.getElementById("mpad-size-slider");
            if (sizeSlider) {
                const onMpadSlide = (e) => this.applyMobileDpadScale(e.target.value, true);
                sizeSlider.addEventListener("input", onMpadSlide);
                sizeSlider.addEventListener("change", onMpadSlide);
            }
            const sizeResetBtn = document.getElementById("btn-mpad-size-reset");
            if (sizeResetBtn) {
                sizeResetBtn.addEventListener("click", () => this.applyMobileDpadScale(100, true));
            }
            const sizeDoneBtn = document.getElementById("btn-mpad-size-done");
            if (sizeDoneBtn) {
                sizeDoneBtn.addEventListener("click", () => this.setMobileSizePanelOpen(false));
            }
            const reconnectBtn = document.getElementById("btn-mpad-reconnect");
            if (reconnectBtn) {
                reconnectBtn.addEventListener("click", () => {
                    if (this._clientLastCode) {
                        const pinInp = document.getElementById("mpad-pin-input");
                        if (pinInp) pinInp.value = this._clientLastCode;
                        this.connectMobileClient(this._clientLastCode);
                    }
                });
            }
            const dismissRelayBtn = document.getElementById("btn-mpad-dismiss-relay");
            if (dismissRelayBtn) {
                dismissRelayBtn.addEventListener("click", () => {
                    this._clientRelayWarnDismissed = true;
                    this.updateMobileRelayWarningUI();
                });
            }
            const deckEl = document.getElementById("mobile-pad-deck");
            if (deckEl) {
                const isSliderOrInp = (t) => Boolean(t && t.closest && t.closest(".mpad-size-slider, input, textarea"));
                deckEl.addEventListener("touchstart", (e) => {
                    if (isSliderOrInp(e.target)) return;
                    if (e.touches && e.touches.length >= 2 && e.cancelable) e.preventDefault();
                }, { passive: false });
                deckEl.addEventListener("touchmove", (e) => {
                    if (isSliderOrInp(e.target)) return;
                    if (e.cancelable) e.preventDefault();
                }, { passive: false });
                deckEl.addEventListener("dblclick", (e) => {
                    if (!isSliderOrInp(e.target) && e.cancelable) e.preventDefault();
                }, { passive: false });
            }
            window.addEventListener("blur", () => this.releaseAllMobileHeldTouches());
            document.addEventListener("visibilitychange", () => {
                if (document.visibilityState === "hidden") {
                    this._clientWasHidden = true;
                    this.releaseAllMobileHeldTouches();
                } else if (document.visibilityState === "visible") {
                    this._clientWasHidden = false;
                    this.handleMobileClientResume();
                }
            });
            window.addEventListener("pageshow", (ev) => {
                if ((ev && ev.persisted || this._clientWasHidden) && document.visibilityState === "visible") {
                    this._clientWasHidden = false;
                    this.handleMobileClientResume();
                }
            });
            window.addEventListener("online", () => {
                if (document.visibilityState === "visible") {
                    this.handleMobileClientResume();
                }
            });

            window.addEventListener("touchmove", (e) => {
                if (this._clientTouchMap.size === 0) return;
                const lEl = document.getElementById("mpad-left");
                const rEl = document.getElementById("mpad-right");
                const lr = lEl ? lEl.getBoundingClientRect() : null;
                const rr = rEl ? rEl.getBoundingClientRect() : null;
                const s = (this._clientDpadScalePct || 100) / 100;
                const padOuter = Math.round(18 * s);
                const padY = Math.round(26 * s);
                const midX = (lr && rr) ? ((lr.right + rr.left) / 2) : (lr ? lr.right : 0);
                const deadzonePx = 7;
                for (let i = 0; i < e.changedTouches.length; i++) {
                    const t = e.changedTouches[i];
                    const cur = this._clientTouchMap.get(t.identifier);
                    if (cur === "left" || cur === "right") {
                        if (lr && t.clientX >= lr.left - padOuter && t.clientX <= midX - deadzonePx && t.clientY >= lr.top - padY && t.clientY <= lr.bottom + padY) {
                            this._clientTouchMap.set(t.identifier, "left");
                        } else if (rr && t.clientX >= midX + deadzonePx && t.clientX <= rr.right + padOuter && t.clientY >= rr.top - padY && t.clientY <= rr.bottom + padY) {
                            this._clientTouchMap.set(t.identifier, "right");
                        }
                    }
                }
                syncHeldFromTouches();
            }, { passive: true });

            const onEnd = (e) => {
                if (this._clientTouchMap.size === 0) return;
                for (let i = 0; i < e.changedTouches.length; i++) {
                    this._clientTouchMap.delete(e.changedTouches[i].identifier);
                }
                if (e.touches) {
                    const alive = new Set();
                    for (let i = 0; i < e.touches.length; i++) alive.add(e.touches[i].identifier);
                    for (const key of Array.from(this._clientTouchMap.keys())) {
                        if (!alive.has(key)) this._clientTouchMap.delete(key);
                    }
                }
                syncHeldFromTouches();
            };
            window.addEventListener("touchend", onEnd, { passive: true });
            window.addEventListener("touchcancel", onEnd, { passive: true });
        }
    };

    window.MarinextTvPad = MarinextTvPad;
    window.addEventListener("beforeunload", () => {
        if (MarinextTvPad.hostCode) MarinextTvPad.stopHostSession(true);
    });
})(window, document);
