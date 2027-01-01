import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_COPY_FILES = [
  '.nojekyll',
  'robots.txt',
  'app-ads.txt',
  'ads.txt',
  'version.json',
  'privacy-policy.html',
  'terms.html',
  'release-notes.html'
];

const FIXED_COPY_DIRS = [
  'about', 'contact', 'devlog', 'faq', 'assets',
  'play', 'kumanda', 'indir', 'download'
];

const DENYLIST_CHECK = [
  '.git', '.github', 'portal-src', 'scripts',
  'portal-contract.json', 'studio.json',
  'GEMINI.md', 'PORTAL_WORKFLOW.md', 'GAME_REPO_GEMINI_TEMPLATE.md', '_site'
];

const ENDPOINT_SITEMAP_DEFAULTS = {
  releaseNotes: { changefreq: 'weekly', priority: '0.65' },
  privacyPolicy: { changefreq: 'monthly', priority: '0.55' },
  terms: { changefreq: 'monthly', priority: '0.55' },
  accountDeletion: { changefreq: 'monthly', priority: '0.5' }
};

function normalizeBasePath(bp) {
  if (!bp || bp === '/') return '/';
  let out = bp.trim();
  if (!out.startsWith('/')) out = '/' + out;
  out = out.replace(/\/+$/, '');
  return out === '' ? '/' : out;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function safeJsonForScript(obj) {
  return JSON.stringify(obj, null, 2).replace(/</g, '\\u003c');
}

function joinUrl(origin, relPath) {
  const base = origin.endsWith('/') ? origin : `${origin}/`;
  const clean = relPath.startsWith('/') ? relPath.slice(1) : relPath;
  return new URL(clean, base).toString();
}

function shouldExcludeGameFile(fileName) {
  if (fileName.startsWith('.')) return true;
  const low = fileName.toLowerCase();
  return low.endsWith('.md') || low.endsWith('.bak') || low.endsWith('.map');
}

function copyDirRecursive(src, dst, filterFn = null) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dst, { recursive: true });
  for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
    if (filterFn && filterFn(ent.name)) continue;
    const s = path.join(src, ent.name);
    const d = path.join(dst, ent.name);
    if (ent.isDirectory()) {
      copyDirRecursive(s, d, filterFn);
    } else if (ent.isFile()) {
      fs.copyFileSync(s, d);
    }
  }
}

function prefixPath(p, basePath) {
  if (!p || typeof p !== 'string' || basePath === '/') return p;
  if (!p.startsWith('/') || p.startsWith('//')) return p;
  return `${basePath}${p}`;
}

function rewriteRootRelativeHtml(absDir, basePath) {
  if (basePath === '/') return;
  for (const ent of fs.readdirSync(absDir, { withFileTypes: true })) {
    const abs = path.join(absDir, ent.name);
    if (ent.isDirectory()) {
      rewriteRootRelativeHtml(abs, basePath);
    } else if (ent.isFile() && ent.name.toLowerCase().endsWith('.html')) {
      const orig = fs.readFileSync(abs, 'utf8');
      // Rewrite root-relative href="/..." and src="/..." (skipping // protocol-relative)
      const rewritten = orig.replace(
        /\b(href|src)=(["'])\/(?!\/)/gi,
        `$1=$2${basePath}/`
      );
      if (rewritten !== orig) {
        fs.writeFileSync(abs, rewritten, 'utf8');
      }
    }
  }
}

function deriveStatus(channels) {
  if ((channels.production || 0) > 0) return 'live';
  if ((channels.beta || 0) > 0 || (channels.alpha || 0) > 0) return 'beta';
  if ((channels.internal || 0) > 0) return 'internal_testing';
  return 'coming_soon';
}

function deriveSoftwareVersion(ver) {
  const ch = ver.channels || {};
  const chNames = ver.channelNames || {};
  if ((ch.production || 0) > 0) return chNames.production || ver.versionName || '';
  for (const k of ['beta', 'alpha', 'internal']) {
    if ((ch[k] || 0) > 0) return chNames[k] || ver.versionName || '';
  }
  return ver.versionName || '';
}

function normalizeFourChannels(ver) {
  const ch = ver.channels || {};
  const chNames = ver.channelNames || {};
  const out = {};
  for (const k of ['production', 'beta', 'alpha', 'internal']) {
    const code = Number.isInteger(ch[k]) ? ch[k] : 0;
    const name = code > 0 ? (typeof chNames[k] === 'string' ? chNames[k] : '') : '';
    out[k] = { versionCode: code, versionName: name };
  }
  return out;
}

function statusBadgeMeta(status) {
  switch (status) {
    case 'live':
      return { css: 'status-live', tr: '🟢 YAYINDA', en: '🟢 LIVE' };
    case 'beta':
      return { css: 'status-beta', tr: '🔵 BETA TEST', en: '🔵 BETA TEST' };
    case 'internal_testing':
      return { css: 'status-testing', tr: '🟡 DAHİLİ TEST', en: '🟡 INTERNAL TEST' };
    default:
      return { css: 'status-soon', tr: '⚪ YAKINDA', en: '⚪ COMING SOON' };
  }
}

function renderHeroShowcaseHtml(games, basePath) {
  if (!games.length) return '';

  const tabsHtml = games.map((g, idx) => {
    const isActive = idx === 0 ? ' active' : '';
    const shortName = g.slug === 'folk-games' ? 'Folk Games' : g.name;
    const verHtml = g.softwareVersion
      ? `<span class="spotlight-tab-ver">v${escapeHtml(g.softwareVersion)}</span>`
      : '';
    return `                        <button type="button" class="spotlight-tab${isActive}" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}" data-spotlight-slug="${escapeHtml(g.slug)}" onclick="switchHeroSpotlight('${escapeHtml(g.slug)}')">${escapeHtml(shortName)} ${verHtml}</button>`;
  }).join('\n');

  const panelsHtml = games.map((g, idx) => {
    const isActive = idx === 0 ? ' active' : '';
    const badge = statusBadgeMeta(g.status);
    const statusTr = g.slug === 'folk-games' && g.softwareVersion ? `🟡 v${escapeHtml(g.softwareVersion)} • DAHİLİ TEST` : badge.tr;
    const statusEn = g.slug === 'folk-games' && g.softwareVersion ? `🟡 v${escapeHtml(g.softwareVersion)} • INTERNAL TEST` : badge.en;
    const verText = g.softwareVersion ? `v${escapeHtml(g.softwareVersion)}` : '';
    const homeHref = escapeHtml(g.endpoints.home.replace(/^\//, ''));
    const summaryTr = g.card?.tr?.summary || `${g.genres.join(', ')} — ${g.platforms.join(', ')}.`;
    const summaryEn = g.card?.en?.summary || `${g.genres.join(', ')} — ${g.platforms.join(', ')}.`;

    let mediaHtml;
    let actionsHtml;
    if (g.slug === 'marinext2100') {
      const promoSrc = basePath === '/' ? 'assets/promo/marinext-promo-tr.png' : `${basePath}/assets/promo/marinext-promo-tr.png`;
      const fallbackSrc = basePath === '/' ? 'assets/feature-graphic-1024x500.jpg' : `${basePath}/assets/feature-graphic-1024x500.jpg`;
      mediaHtml = `                        <div class="spotlight-media" onclick="openAlbum('marinext')" role="button" tabindex="0" aria-label="Marinext 2100 Albümü">` +
        `<img id="hero-promo-img" src="${escapeHtml(promoSrc)}" alt="Marinext 2100 Resmi Tanıtım Afişi" onerror="this.src='${escapeHtml(fallbackSrc)}'">` +
        `<span class="spotlight-status-chip ${badge.css}" data-tr="${statusTr}" data-en="${statusEn}">${statusTr}</span>` +
        `<span class="spotlight-media-badge" data-tr="🔍 Albümü İncele" data-en="🔍 Explore Album">🔍 Albümü İncele</span>` +
        `</div>`;
      actionsHtml = `<a href="${escapeHtml(g.storeUrl)}" target="_blank" rel="noopener" class="btn btn-emerald btn-sm" data-tr="📱 Google Play" data-en="📱 Google Play">📱 Google Play</a>` +
        `<button type="button" class="btn btn-primary btn-sm" onclick="openGameModal()" data-tr="🎮 Hemen Oyna" data-en="🎮 Play Now">🎮 Hemen Oyna</button>` +
        `<a href="play/" target="_blank" rel="noopener" class="btn btn-gold btn-sm" data-tr="🚀 Tam Ekran" data-en="🚀 Fullscreen">🚀 Tam Ekran</a>` +
        `<button type="button" class="btn btn-crimson btn-sm" onclick="openVideoModal('marinext')" data-tr="🎬 Fragman" data-en="🎬 Trailer">🎬 Fragman</button>`;
    } else if (g.slug === 'folk-games') {
      const featSrc = (g.media?.feature || 'folk-games/assets/feature.jpg').replace(/^\//, '');
      const featAttr = basePath === '/' ? featSrc : `${basePath}/${featSrc}`;
      mediaHtml = `                        <div class="spotlight-media" onclick="openAlbum('folkgames')" role="button" tabindex="0" aria-label="Folk Games Ekran Görüntüleri">` +
        `<img src="${escapeHtml(featAttr)}" alt="Folk Games: World Board Hub Tanıtım Görseli">` +
        `<span class="spotlight-status-chip ${badge.css}" data-tr="${statusTr}" data-en="${statusEn}">${statusTr}</span>` +
        `<span class="spotlight-media-badge" data-tr="🖼️ Galeriyi Aç" data-en="🖼️ View Gallery">🖼️ Galeriyi Aç</span>` +
        `</div>`;
      actionsHtml = `<a href="${homeHref}" class="btn btn-gold btn-sm" data-tr="🎲 Oyunları Keşfet" data-en="🎲 Explore Games">🎲 Oyunları Keşfet</a>` +
        `<button type="button" class="btn btn-outline btn-sm" onclick="openAlbum('folkgames')" data-tr="🖼️ Ekran Görüntüleri" data-en="🖼️ Screenshots">🖼️ Ekran Görüntüleri</button>` +
        `<a href="folk-games/release-notes.html" class="btn btn-outline btn-sm" data-tr="📋 Sürüm Notları" data-en="📋 Release Notes">📋 Sürüm Notları</a>`;
    } else {
      const imgRel = (g.media?.feature || g.media?.icon || '').replace(/^\//, '');
      const imgAttr = imgRel.startsWith('http') ? imgRel : (basePath === '/' ? imgRel : `${basePath}/${imgRel}`);
      mediaHtml = `                        <a href="${homeHref}" class="spotlight-media">` +
        (imgRel ? `<img src="${escapeHtml(imgAttr)}" alt="${escapeHtml(g.name)}">` : '') +
        `<span class="spotlight-status-chip ${badge.css}" data-tr="${statusTr}" data-en="${statusEn}">${statusTr}</span>` +
        `<span class="spotlight-media-badge" data-tr="🎮 İncele →" data-en="🎮 Explore →">🎮 İncele →</span>` +
        `</a>`;
      actionsHtml = `<a href="${homeHref}" class="btn btn-gold btn-sm" data-tr="🎮 İncele" data-en="🎮 Explore">🎮 İncele</a>` +
        (g.endpoints.releaseNotes ? `<a href="${escapeHtml(g.endpoints.releaseNotes.replace(/^\//, ''))}" class="btn btn-outline btn-sm" data-tr="📋 Sürüm Notları" data-en="📋 Release Notes">📋 Sürüm Notları</a>` : '');
    }

    return `                    <div class="spotlight-panel${isActive}" role="tabpanel" data-spotlight-panel="${escapeHtml(g.slug)}">
${mediaHtml}
                        <div class="spotlight-meta">
                            <div class="spotlight-title-row">
                                <span class="spotlight-title">${escapeHtml(g.name)}</span>
                                ${verText ? `<span class="spotlight-ver-pill">${verText}</span>` : ''}
                            </div>
                            <p class="spotlight-summary" data-tr="${escapeHtml(summaryTr)}" data-en="${escapeHtml(summaryEn)}">${escapeHtml(summaryTr)}</p>
                        </div>
                        <div class="spotlight-actions">
                            ${actionsHtml}
                        </div>
                    </div>`;
  }).join('\n');

  return `                <div class="hero-spotlight" aria-label="Öne Çıkan Oyunlar">
                    <div class="spotlight-tabs" role="tablist">
${tabsHtml}
                    </div>
${panelsHtml}
                </div>`;
}

function renderStudioKpisHtml(games) {
  const gamesCount = games.length;
  const maxLangs = games.reduce((mx, g) => Math.max(mx, Array.isArray(g.languages) ? g.languages.length : 0), 0);
  const platformSet = new Set();
  for (const g of games) {
    for (const p of g.platforms || []) {
      const low = String(p).toLowerCase();
      if (low.includes('tv')) platformSet.add('TV');
      else if (low.includes('web')) platformSet.add('Web');
      else if (low.includes('android')) platformSet.add('Android');
    }
  }
  const platformsSummary = ['Android', 'TV', 'Web'].filter((p) => platformSet.has(p)).join(' · ') || 'Android';

  return `                <div class="hero-kpi-strip">
                    <div class="kpi-item">
                        <span class="kpi-num" data-tr="${gamesCount} Oyun" data-en="${gamesCount} Games">${gamesCount} Oyun</span>
                        <span class="kpi-label" data-tr="Aktif Çatı Kataloğu" data-en="Active Studio Titles">Aktif Çatı Kataloğu</span>
                    </div>
                    <div class="kpi-item">
                        <span class="kpi-num" data-tr="${maxLangs} Dil" data-en="${maxLangs} Langs">${maxLangs} Dil</span>
                        <span class="kpi-label" data-tr="Küresel Yerelleştirme" data-en="Global Localization">Küresel Yerelleştirme</span>
                    </div>
                    <div class="kpi-item">
                        <span class="kpi-num">${escapeHtml(platformsSummary)}</span>
                        <span class="kpi-label" data-tr="Çoklu Platform" data-en="Cross-Platform">Çoklu Platform</span>
                    </div>
                    <div class="kpi-item">
                        <span class="kpi-num" data-tr="4 Kişi" data-en="4-Member">4 Kişi</span>
                        <span class="kpi-label" data-tr="Çekirdek Aile Ekibi" data-en="Family Indie Team">Çekirdek Aile Ekibi</span>
                    </div>
                </div>`;
}

function renderCardHtml(g, studioOrigin, basePath) {
  const badge = statusBadgeMeta(g.status);
  const genreTr = g.slug === 'marinext2100' ? 'Aksiyon / 2D Platform'
    : g.slug === 'folk-games' ? 'Masa Oyunu / Geleneksel'
    : g.genres.join(' / ');
  const genreEn = g.slug === 'marinext2100' ? 'Action / 2D Platform'
    : g.slug === 'folk-games' ? 'Board Game / Traditional'
    : g.genres.join(' / ');
  const summaryTr = g.card?.tr?.summary || `${g.genres.join(', ')} — ${g.platforms.join(', ')} (${g.languages.length} dil).`;
  const summaryEn = g.card?.en?.summary || `${g.genres.join(', ')} — ${g.platforms.join(', ')} (${g.languages.length} languages).`;
  const imgSrc = g.slug === 'marinext2100'
    ? 'assets/icon-192.png'
    : (g.media?.icon || g.media?.feature || '').replace(/^\//, '');
  const imgSrcAttr = imgSrc.startsWith('http') ? imgSrc : (basePath === '/' ? imgSrc : `${basePath}/${imgSrc}`);
  const verPillHtml = g.softwareVersion ? `<span class="game-version-pill">v${escapeHtml(g.softwareVersion)}</span>` : '';
  const homeHref = escapeHtml(g.endpoints.home.replace(/^\//, ''));

  const bannerModClass = g.slug === 'folk-games'
    ? 'game-banner--folkgames'
    : g.slug === 'marinext2100'
      ? 'game-banner--marinext'
      : 'game-banner--default';
  const cardModClass = g.slug === 'folk-games' ? ' featured--folk' : '';

  let chipsHtml;
  if (g.slug === 'marinext2100') {
    chipsHtml = `<span class="meta-chip" data-tr="📱 Katlanabilir, Tablet, TV &amp; Web" data-en="📱 Foldable, Tablet, TV &amp; Web">📱 Katlanabilir, Tablet, TV &amp; Web</span>` +
      `<span class="meta-chip">⚡ 120 FPS</span>` +
      `<span class="meta-chip" data-tr="🎮 Gamepad &amp; Telefon Kolu" data-en="🎮 Gamepad &amp; Phone Pad">🎮 Gamepad &amp; Telefon Kolu</span>` +
      `<span class="meta-chip" data-tr="🏆 11 Play Games Başarımı" data-en="🏆 11 Play Games Achievements">🏆 11 Play Games Başarımı</span>` +
      `<span class="meta-chip" data-tr="🗣️ ${g.languages.length} Dil" data-en="🗣️ ${g.languages.length} Languages">🗣️ ${g.languages.length} Dil</span>`;
  } else if (g.slug === 'folk-games') {
    chipsHtml = `<span class="meta-chip" data-tr="🎲 5 Geleneksel Oyun" data-en="🎲 5 Classic Games">🎲 5 Geleneksel Oyun</span>` +
      `<span class="meta-chip" data-tr="🌍 Yöresel Mat &amp; Kurallar" data-en="🌍 Regional Boards &amp; Rules">🌍 Yöresel Mat &amp; Kurallar</span>` +
      `<span class="meta-chip" data-tr="🗣️ ${g.languages.length} Küresel Dil" data-en="🗣️ ${g.languages.length} Global Languages">🗣️ ${g.languages.length} Küresel Dil</span>` +
      `<span class="meta-chip">✨ 2.5D URP + SSAO</span>`;
  } else {
    chipsHtml = `<span class="meta-chip">📱 ${escapeHtml(g.platforms.join(', '))}</span>` +
      `<span class="meta-chip" data-tr="🗣️ ${g.languages.length} Dil" data-en="🗣️ ${g.languages.length} Languages">🗣️ ${g.languages.length} Dil</span>`;
  }

  let actionsHtml;
  if (g.slug === 'marinext2100') {
    actionsHtml = `<a href="${escapeHtml(g.storeUrl)}" target="_blank" rel="noopener" class="btn btn-emerald"><span data-tr="📱 Google Play Store" data-en="📱 Google Play Store">📱 Google Play Store</span></a>` +
      `<button type="button" class="btn btn-primary" onclick="openGameModal()"><span data-i18n="btnPlayNow">🎮 Sayfa İçinde Oyna</span></button>` +
      `<a href="play/" target="_blank" rel="noopener" class="btn btn-gold"><span data-i18n="btnCardFull">🚀 Tam Ekran Oyna</span></a>` +
      `<a href="marinext2100/" class="btn btn-outline"><span data-i18n="btnGuideHub">📘 Oyun Rehberi</span></a>` +
      `<button type="button" class="btn btn-outline" onclick="openAlbum('marinext')"><span data-i18n="btnCardAlbum">🖼️ Albüm</span></button>` +
      `<button type="button" class="btn btn-crimson" onclick="openVideoModal('marinext')"><span data-i18n="btnCardVideo">🎬 Fragman İzle</span></button>`;
  } else if (g.slug === 'folk-games') {
    actionsHtml = `<a href="folk-games/" class="btn btn-gold"><span data-i18n="btnFolkHub">🎲 Tanıtım &amp; Oyunlar</span></a>` +
      `<button type="button" class="btn btn-outline" onclick="openAlbum('folkgames')"><span data-tr="🖼️ Ekran Görüntüleri" data-en="🖼️ Screenshots">🖼️ Ekran Görüntüleri</span></button>` +
      `<a href="folk-games/release-notes.html" class="btn btn-outline"><span data-tr="📋 Sürüm Notları" data-en="📋 Release Notes">📋 Sürüm Notları</span></a>` +
      `<a href="folk-games/privacy-policy.html" class="btn btn-outline"><span data-i18n="btnFolkPrivacy">🔒 Gizlilik Politikası</span></a>` +
      `<a href="folk-games/account-deletion.html" class="btn btn-outline"><span data-i18n="btnFolkDelete">🗑️ Veri Silme</span></a>`;
  } else {
    const parts = [`<a href="${homeHref}" class="btn btn-gold"><span data-tr="🎮 İncele" data-en="🎮 Explore">🎮 İncele</span></a>`];
    if (g.endpoints.releaseNotes) {
      parts.push(`<a href="${escapeHtml(g.endpoints.releaseNotes.replace(/^\//, ''))}" class="btn btn-outline"><span data-tr="📋 Sürüm Notları" data-en="📋 Release Notes">📋 Sürüm Notları</span></a>`);
    }
    if (g.endpoints.privacyPolicy) {
      parts.push(`<a href="${escapeHtml(g.endpoints.privacyPolicy.replace(/^\//, ''))}" class="btn btn-outline"><span data-tr="🔒 Gizlilik Politikası" data-en="🔒 Privacy Policy">🔒 Gizlilik Politikası</span></a>`);
    }
    if (g.endpoints.accountDeletion) {
      parts.push(`<a href="${escapeHtml(g.endpoints.accountDeletion.replace(/^\//, ''))}" class="btn btn-outline"><span data-tr="🗑️ Veri Silme" data-en="🗑️ Data Deletion">🗑️ Veri Silme</span></a>`);
    }
    actionsHtml = parts.join('\n                        ');
  }

  const bannerOpen = g.slug === 'marinext2100'
    ? `<div class="game-banner ${bannerModClass}" onclick="openAlbum('marinext')" role="button" tabindex="0" aria-label="Marinext 2100 Albümü">`
    : g.slug === 'folk-games'
      ? `<div class="game-banner ${bannerModClass}" onclick="openAlbum('folkgames')" role="button" tabindex="0" aria-label="Folk Games Ekran Görüntüleri">`
      : `<a href="${homeHref}" class="game-banner ${bannerModClass}">`;
  const bannerClose = (g.slug === 'marinext2100' || g.slug === 'folk-games') ? '</div>' : '</a>';
  const imgFallback = g.slug === 'marinext2100' ? ` onerror="this.src='assets/icon-512.png'"` : '';
  const statusTagTextTr = g.slug === 'folk-games' && g.softwareVersion ? `🟡 v${escapeHtml(g.softwareVersion)} • DAHİLİ TEST` : badge.tr;
  const statusTagTextEn = g.slug === 'folk-games' && g.softwareVersion ? `🟡 v${escapeHtml(g.softwareVersion)} • INTERNAL TEST` : badge.en;

  return `        <!-- Game Card: ${escapeHtml(g.name)} -->
        <article class="game-card featured${cardModClass}">
            <div class="game-card-layout">
                ${bannerOpen}
                    <img src="${escapeHtml(imgSrcAttr)}" alt="${escapeHtml(g.name)}" class="game-icon-frame"${imgFallback}>
                    <span class="status-tag ${badge.css}" data-tr="${statusTagTextTr}" data-en="${statusTagTextEn}">${statusTagTextTr}</span>
                    <span class="genre-tag" data-tr="${escapeHtml(genreTr)}" data-en="${escapeHtml(genreEn)}">${escapeHtml(genreTr)}</span>
                ${bannerClose}
                <div class="game-body">
                    <h3 class="game-title">${escapeHtml(g.name)} ${verPillHtml}</h3>
                    <p class="game-desc" data-tr="${escapeHtml(summaryTr)}" data-en="${escapeHtml(summaryEn)}">${escapeHtml(summaryTr)}</p>
                    <div class="game-meta">
                        ${chipsHtml}
                    </div>
                    <div class="game-actions">
                        ${actionsHtml}
                    </div>
                </div>
            </div>
        </article>`;
}

export function buildPortal({ portalDir = '.', outDir = '_site', basePath = '/' } = {}) {
  const absPortal = path.resolve(portalDir);
  const absOut = path.resolve(absPortal, outDir);
  const normBase = normalizeBasePath(basePath);

  const contract = JSON.parse(fs.readFileSync(path.join(absPortal, 'portal-contract.json'), 'utf8'));
  const studio = JSON.parse(fs.readFileSync(path.join(absPortal, 'studio.json'), 'utf8'));
  const reservedSlugs = new Set((contract.reservedSlugs || []).map((s) => s.toLowerCase()));

  const siteOrigin = normBase === '/'
    ? (studio.domain.endsWith('/') ? studio.domain : `${studio.domain}/`)
    : `https://cgstudiohome.github.io${normBase}/`;

  // Discover all */game.json cabinets
  const games = [];
  const allDates = [];
  for (const s of studio.staticSitemapUrls || []) {
    if (s.lastmod) allDates.push(s.lastmod);
  }

  for (const ent of fs.readdirSync(absPortal, { withFileTypes: true })) {
    if (!ent.isDirectory() || ent.name.startsWith('.') || ent.name === '_site' || ent.name.startsWith('_site_')) continue;
    if (reservedSlugs.has(ent.name.toLowerCase())) continue;
    const gameJsonPath = path.join(absPortal, ent.name, 'game.json');
    const verJsonPath = path.join(absPortal, ent.name, 'version.json');
    if (!fs.existsSync(gameJsonPath) || !fs.existsSync(verJsonPath)) continue;

    const gj = JSON.parse(fs.readFileSync(gameJsonPath, 'utf8'));
    const vj = JSON.parse(fs.readFileSync(verJsonPath, 'utf8'));
    if (gj.lastUpdated) allDates.push(gj.lastUpdated);
    for (const ex of gj.extraSitemapUrls || []) {
      if (ex.lastmod) allDates.push(ex.lastmod);
    }

    const version = normalizeFourChannels(vj);
    const status = deriveStatus(vj.channels || {});
    const softwareVersion = deriveSoftwareVersion(vj);
    games.push({ ...gj, status, softwareVersion, version });
  }

  games.sort((a, b) => (a.sortOrder - b.sortOrder) || a.slug.localeCompare(b.slug));
  const updatedAt = allDates.length > 0 ? [...allDates].sort().pop() : '2026-01-01';

  // Prepare _site cleanly
  fs.rmSync(absOut, { recursive: true, force: true });
  fs.mkdirSync(absOut, { recursive: true });

  // Copy explicit allowlist root files
  if (normBase === '/' && fs.existsSync(path.join(absPortal, 'CNAME'))) {
    fs.copyFileSync(path.join(absPortal, 'CNAME'), path.join(absOut, 'CNAME'));
  }
  for (const rf of ROOT_COPY_FILES) {
    const s = path.join(absPortal, rf);
    if (fs.existsSync(s)) fs.copyFileSync(s, path.join(absOut, rf));
  }
  // Copy fixed studio/legacy dirs
  for (const dirName of FIXED_COPY_DIRS) {
    copyDirRecursive(path.join(absPortal, dirName), path.join(absOut, dirName));
  }
  // Copy all discovered game cabinets (excluding dotfiles, *.md, *.bak, *.map)
  for (const g of games) {
    copyDirRecursive(
      path.join(absPortal, g.slug),
      path.join(absOut, g.slug),
      shouldExcludeGameFile
    );
  }

  // Rewrite root-relative HTML paths when building for staging base-path
  if (normBase !== '/') {
    rewriteRootRelativeHtml(absOut, normBase);
  }

  // 1. Generate _site/data/games.json
  const gamesJsonOut = {
    schemaVersion: 1,
    studio: {
      name: studio.name,
      domain: studio.domain,
      contactEmail: studio.contactEmail,
      admobPublisherId: studio.admobPublisherId,
      appAdsTxtUrl: studio.appAdsTxtUrl,
      adsTxtUrl: studio.adsTxtUrl,
      ga4MeasurementId: studio.ga4MeasurementId,
      updatedAt
    },
    games: games.map((g) => {
      const ep = {};
      for (const [k, v] of Object.entries(g.endpoints || {})) {
        ep[k] = prefixPath(v, normBase);
      }
      const media = {};
      for (const [k, v] of Object.entries(g.media || {})) {
        media[k] = prefixPath(v, normBase);
      }
      const entry = {
        slug: g.slug,
        name: g.name,
        packageName: g.packageName,
        status: g.status,
        softwareVersion: g.softwareVersion,
        sortOrder: g.sortOrder,
        version: g.version,
        genres: g.genres,
        platforms: g.platforms,
        operatingSystem: g.operatingSystem,
        languages: g.languages,
        storeUrl: g.storeUrl
      };
      if (g.downloadUrl) entry.downloadUrl = g.downloadUrl;
      if (g.internalTestUrl) entry.internalTestUrl = g.internalTestUrl;
      if (g.admobAppId) entry.admobAppId = g.admobAppId;
      entry.media = media;
      entry.endpoints = ep;
      return entry;
    })
  };
  fs.mkdirSync(path.join(absOut, 'data'), { recursive: true });
  fs.writeFileSync(
    path.join(absOut, 'data/games.json'),
    JSON.stringify(gamesJsonOut, null, 2) + '\n',
    'utf8'
  );

  // 2. Generate _site/sitemap.xml (deterministic order, 25 URLs baseline)
  const sitemapEntries = [];
  for (const s of studio.staticSitemapUrls || []) {
    sitemapEntries.push({
      loc: joinUrl(siteOrigin, s.loc),
      lastmod: s.lastmod || updatedAt,
      changefreq: s.changefreq || 'monthly',
      priority: s.priority || '0.7'
    });
  }
  for (const g of games) {
    const excluded = new Set(g.excludeSitemapEndpoints || []);
    for (const [key, epPath] of Object.entries(g.endpoints || {})) {
      if (typeof epPath !== 'string') continue;
      if (epPath.toLowerCase().endsWith('.json')) continue;
      if (excluded.has(key)) continue;
      const def = key === 'home'
        ? { changefreq: 'weekly', priority: g.sortOrder === 10 ? '0.95' : '0.9' }
        : (ENDPOINT_SITEMAP_DEFAULTS[key] || { changefreq: 'monthly', priority: '0.5' });
      sitemapEntries.push({
        loc: joinUrl(siteOrigin, epPath),
        lastmod: g.lastUpdated || updatedAt,
        changefreq: def.changefreq,
        priority: def.priority
      });
    }
    for (const ex of g.extraSitemapUrls || []) {
      sitemapEntries.push({
        loc: joinUrl(siteOrigin, ex.loc),
        lastmod: ex.lastmod || g.lastUpdated || updatedAt,
        changefreq: ex.changefreq || 'weekly',
        priority: ex.priority || '0.8'
      });
    }
  }
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries.map((e) => [
      '  <url>',
      `    <loc>${escapeXml(e.loc)}</loc>`,
      `    <lastmod>${escapeXml(e.lastmod)}</lastmod>`,
      `    <changefreq>${escapeXml(e.changefreq)}</changefreq>`,
      `    <priority>${escapeXml(e.priority)}</priority>`,
      '  </url>'
    ].join('\n')),
    '</urlset>',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(absOut, 'sitemap.xml'), sitemapXml, 'utf8');

  // 3. Generate _site/index.html from portal-src/index.template.html
  const tplPath = path.join(absPortal, 'portal-src/index.template.html');
  let html = fs.readFileSync(tplPath, 'utf8');
  if (!html.includes('<!-- PORTAL:GAMES_JSONLD -->') || !html.includes('<!-- PORTAL:GAME_CARDS -->')) {
    throw new Error('Missing PORTAL:GAMES_JSONLD or PORTAL:GAME_CARDS markers in portal-src/index.template.html');
  }

  const jsonLdBlocks = games.map((g) => {
    const imgRel = g.media?.feature || g.media?.icon || '';
    const block = {
      '@context': 'https://schema.org',
      '@type': 'VideoGame',
      name: g.name,
      url: joinUrl(studio.domain, g.endpoints.home)
    };
    if (g.downloadUrl) block.downloadUrl = g.downloadUrl;
    block.installUrl = g.storeUrl || g.internalTestUrl;
    block.softwareVersion = g.softwareVersion;
    if (imgRel) block.image = imgRel.startsWith('http') ? imgRel : joinUrl(studio.domain, imgRel);
    block.publisher = {
      '@type': 'Organization',
      name: studio.name,
      logo: joinUrl(studio.domain, '/assets/cgstudiohome-logo-512.png')
    };
    block.gamePlatform = g.platforms;
    block.genre = g.genres;
    if (g.operatingSystem) block.operatingSystem = g.operatingSystem;
    block.applicationCategory = 'Game';
    block.offers = {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock'
    };
    block.inLanguage = g.languages;
    return `    <script type="application/ld+json">\n${safeJsonForScript(block).replace(/^/gm, '    ')}\n    </script>`;
  }).join('\n');

  const cardsHtml = games.map((g) => renderCardHtml(g, studio.domain, normBase)).join('\n\n');

  html = html.replace('<!-- PORTAL:GAMES_JSONLD -->', jsonLdBlocks);
  html = html.replace('<!-- PORTAL:GAME_CARDS -->', cardsHtml);
  if (html.includes('<!-- PORTAL:HERO_SHOWCASE -->')) {
    html = html.replace('<!-- PORTAL:HERO_SHOWCASE -->', renderHeroShowcaseHtml(games, normBase));
  }
  if (html.includes('<!-- PORTAL:STUDIO_KPIS -->')) {
    html = html.replace('<!-- PORTAL:STUDIO_KPIS -->', renderStudioKpisHtml(games));
  }
  fs.writeFileSync(path.join(absOut, 'index.html'), html, 'utf8');

  // 4. Denylist safety assertion
  for (const denied of DENYLIST_CHECK) {
    const absDenied = path.join(absOut, denied);
    if (fs.existsSync(absDenied)) {
      throw new Error(`Denylist item leaked into ${outDir}: ${denied}`);
    }
  }
  if (normBase !== '/' && fs.existsSync(path.join(absOut, 'CNAME'))) {
    throw new Error('CNAME must not exist in staging build output');
  }

  return {
    outDir: absOut,
    basePath: normBase,
    gamesCount: games.length,
    sitemapCount: sitemapEntries.length,
    updatedAt
  };
}

function parseArgs(argv) {
  const opts = {};
  for (const arg of argv) {
    if (arg.startsWith('--portal-dir=')) opts.portalDir = arg.slice('--portal-dir='.length);
    else if (arg.startsWith('--out-dir=')) opts.outDir = arg.slice('--out-dir='.length);
    else if (arg.startsWith('--base-path=')) opts.basePath = arg.slice('--base-path='.length);
  }
  return opts;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const res = buildPortal(parseArgs(process.argv.slice(2)));
  console.log(`BUILD_PORTAL_OK basePath=${res.basePath} games=${res.gamesCount} sitemapUrls=${res.sitemapCount} updatedAt=${res.updatedAt}`);
}
