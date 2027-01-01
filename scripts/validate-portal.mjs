import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ZERO_SHA = '0000000000000000000000000000000000000000';
const SKIP_DIRS = new Set(['.git', '_site', 'node_modules']);
const SLUG_REGEX = /^[a-z0-9-]+$/;

function toPosix(p) {
  return p.replace(/\\/g, '/').replace(/^\.\/+/, '').replace(/\/+$/, '');
}

function globToRegex(pattern) {
  const norm = toPosix(pattern);
  let re = '^';
  for (let i = 0; i < norm.length; i++) {
    const ch = norm[i];
    if (ch === '*') {
      if (norm[i + 1] === '*') {
        if (norm[i + 2] === '/') {
          re += '(?:.*/)?';
          i += 2;
        } else {
          re += '.*';
          i += 1;
        }
      } else {
        re += '[^/]*';
      }
    } else if (ch === '?') {
      re += '[^/]';
    } else {
      re += ch.replace(/[.+^${}()|[\]\\]/g, '\\$&');
    }
  }
  re += '$';
  return new RegExp(re, 'i');
}

function matchesAny(relPath, patterns) {
  const norm = toPosix(relPath);
  return patterns.some((pat) => globToRegex(pat).test(norm));
}

function matchesForbidden(relPath, patterns) {
  const norm = toPosix(relPath);
  const base = path.posix.basename(norm);
  return patterns.some((pat) => {
    const rx = globToRegex(pat);
    return rx.test(base) || rx.test(norm);
  });
}

function isUnderSlug(relPath, slug) {
  const norm = toPosix(relPath);
  return norm === slug || norm.startsWith(`${slug}/`);
}

function collectRepoEntries(rootDir, opts = { includeSymlinks: true }) {
  const files = [];
  const symlinks = [];

  function walk(absDir, relDir) {
    let entries;
    try {
      entries = fs.readdirSync(absDir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of entries) {
      if (relDir === '' && SKIP_DIRS.has(ent.name)) continue;
      if (relDir === '' && ent.name.startsWith('_site_')) continue;
      const abs = path.join(absDir, ent.name);
      const rel = relDir ? `${relDir}/${ent.name}` : ent.name;
      if (ent.isSymbolicLink()) {
        if (opts.includeSymlinks) symlinks.push(rel);
        continue;
      }
      if (ent.isDirectory()) {
        walk(abs, rel);
      } else if (ent.isFile()) {
        files.push(rel);
      }
    }
  }

  walk(rootDir, '');
  return { files, symlinks };
}

function runGit(portalDir, args) {
  return execFileSync('git', args, {
    cwd: portalDir,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe']
  }).trimEnd();
}

function parseNameStatus(output) {
  const result = [];
  if (!output) return result;
  for (const rawLine of output.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    const parts = line.split('\t');
    const code = parts[0] || '';
    const status = code[0];
    if (status === 'R' && parts.length >= 3) {
      result.push({ status: 'R', oldPath: toPosix(parts[1]), path: toPosix(parts[2]) });
    } else if (parts.length >= 2) {
      result.push({ status, path: toPosix(parts[1]) });
    }
  }
  return result;
}

function parsePorcelain(output) {
  const result = [];
  if (!output) return result;
  for (const rawLine of output.split(/\r?\n/)) {
    if (!rawLine || rawLine.length < 4) continue;
    const xy = rawLine.slice(0, 2);
    let filePart = rawLine.slice(3).trim();
    if (filePart.startsWith('"') && filePart.endsWith('"')) {
      filePart = filePart.slice(1, -1);
    }
    if (xy === '??') {
      result.push({ status: 'A', path: toPosix(filePart) });
    } else if (xy.includes('R')) {
      const [oldP, newP] = filePart.split(' -> ');
      result.push({ status: 'R', oldPath: toPosix(oldP), path: toPosix(newP || oldP) });
    } else if (xy.includes('D')) {
      result.push({ status: 'D', path: toPosix(filePart) });
    } else if (xy.includes('A')) {
      result.push({ status: 'A', path: toPosix(filePart) });
    } else {
      result.push({ status: 'M', path: toPosix(filePart) });
    }
  }
  return result;
}

function readBeforeShaFromEvent() {
  const eventPath = process.env.GITHUB_EVENT_PATH;
  if (!eventPath || !fs.existsSync(eventPath)) return undefined;
  try {
    const evt = JSON.parse(fs.readFileSync(eventPath, 'utf8'));
    return typeof evt.before === 'string' ? evt.before : undefined;
  } catch {
    return undefined;
  }
}

function getCurrentBranch(portalDir) {
  try {
    return runGit(portalDir, ['rev-parse', '--abbrev-ref', 'HEAD']);
  } catch {
    return '';
  }
}

function normalizeBasePath(bp) {
  if (!bp || bp === '/') return '/';
  let out = bp.trim();
  if (!out.startsWith('/')) out = '/' + out;
  out = out.replace(/\/+$/, '');
  return out === '' ? '/' : out;
}

function checkLocalHtmlLinks(rootDir, htmlFiles, basePath, errors, virtualPaths = null) {
  const normBase = normalizeBasePath(basePath);
  for (const relHtml of htmlFiles) {
    const absHtml = path.join(rootDir, ...relHtml.split('/'));
    if (!fs.existsSync(absHtml)) continue;
    const raw = fs.readFileSync(absHtml, 'utf8');
    // Remove HTML comments and inline script bodies to avoid matching string literals
    const stripped = raw
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (m) => {
        const openTag = m.match(/^<script\b[^>]*>/i);
        return openTag ? openTag[0] + '</script>' : '';
      });
    const attrRegex = /\b(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
    let m;
    while ((m = attrRegex.exec(stripped)) !== null) {
      const val = (m[1] !== undefined ? m[1] : m[2]).trim();
      if (
        !val ||
        val.startsWith('#') ||
        val.startsWith('//') ||
        /^(?:https?:|mailto:|tel:|data:|javascript:|blob:)/i.test(val)
      ) {
        continue;
      }
      // Strip query and hash
      let clean = val.split('#')[0].split('?')[0].trim();
      if (!clean) continue;

      let candidateRel;
      if (clean.startsWith('/')) {
        if (normBase !== '/') {
          if (clean === normBase || clean.startsWith(`${normBase}/`)) {
            clean = clean.slice(normBase.length) || '/';
          }
        }
        candidateRel = clean.slice(1);
      } else {
        const htmlDir = path.posix.dirname(toPosix(relHtml));
        candidateRel = path.posix.normalize(htmlDir === '.' ? clean : `${htmlDir}/${clean}`);
      }

      if (candidateRel.startsWith('..')) {
        errors.push({ rule: 'BROKEN_LINK', path: relHtml, message: `Parent-escaping link: ${val}` });
        continue;
      }

      // In source-repo mode, artifact-only generated paths (e.g. /, index.html, data/games.json, sitemap.xml) are valid virtual targets
      const virtualKey = (candidateRel === '' || clean.endsWith('/')) ? `${candidateRel}index.html` : candidateRel;
      if (virtualPaths && virtualPaths.has(virtualKey.toLowerCase())) {
        continue;
      }

      let targetAbs = path.join(rootDir, ...candidateRel.split('/').filter(Boolean));
      if (clean.endsWith('/') || candidateRel === '') {
        targetAbs = path.join(targetAbs, 'index.html');
      } else if (fs.existsSync(targetAbs) && fs.statSync(targetAbs).isDirectory()) {
        targetAbs = path.join(targetAbs, 'index.html');
      }

      if (!fs.existsSync(targetAbs)) {
        errors.push({ rule: 'BROKEN_LINK', path: relHtml, message: `Missing local target: ${val}` });
      }
    }
  }
}

export function validatePortal(options = {}) {
  const portalDir = path.resolve(options.portalDir || '.');
  const mode = options.mode === 'warn' ? 'warn' : 'enforce';
  const eventName = options.eventName || 'local';
  const basePath = normalizeBasePath(options.basePath || '/');
  const errors = [];
  const warnings = [];
  const secretErrors = [];

  function addViolation(rule, filePath, message, { forceHardFail = false } = {}) {
    const item = { rule, path: filePath, message };
    if (forceHardFail) {
      secretErrors.push(item);
      errors.push(item);
    } else if (mode === 'warn') {
      warnings.push(item);
    } else {
      errors.push(item);
    }
  }

  // 1. Load portal-contract.json
  const contractPath = path.join(portalDir, 'portal-contract.json');
  if (!fs.existsSync(contractPath)) {
    return { ok: false, exitCode: 1, errors: [{ rule: 'MISSING_CONTRACT', path: 'portal-contract.json', message: 'portal-contract.json not found' }], warnings: [] };
  }
  let contract;
  try {
    contract = JSON.parse(fs.readFileSync(contractPath, 'utf8'));
  } catch (err) {
    return { ok: false, exitCode: 1, errors: [{ rule: 'INVALID_CONTRACT', path: 'portal-contract.json', message: err.message }], warnings: [] };
  }

  // Relax portalRepo check on staging repo or when explicitly overridden
  const currentRepo = options.portalRepoOverride || process.env.GITHUB_REPOSITORY || '';
  if (
    currentRepo &&
    currentRepo !== 'cgstudiohome/portal-staging' &&
    contract.portalRepo &&
    currentRepo !== contract.portalRepo
  ) {
    addViolation('PORTAL_REPO_MISMATCH', 'portal-contract.json', `Expected portalRepo ${contract.portalRepo}, got ${currentRepo}`);
  }

  const reservedSlugs = new Set((contract.reservedSlugs || []).map((s) => s.toLowerCase()));
  const forbiddenPatterns = contract.forbiddenFilePatterns || [];
  const immutableRootPaths = contract.immutableRootPaths || [];
  const portalOnlyPaths = contract.portalOnlyPaths || [];
  const legacyMarinextPaths = contract.legacyMarinextPaths || [];
  const generatedPaths = contract.generatedPaths || [];

  // 2. Collect repo entries (symlinks + files)
  const scanned = collectRepoEntries(portalDir);
  const allFiles = options.allRepoFiles ? options.allRepoFiles.map(toPosix) : scanned.files;
  for (const sym of scanned.symlinks) {
    addViolation('SYMLINK_FORBIDDEN', sym, 'Symlinks are forbidden inside the portal repository');
  }

  // 3. Determine branch and changedFiles
  let branch = options.branch;
  if (!branch) {
    if (eventName === 'pull_request') {
      branch = process.env.GITHUB_HEAD_REF || getCurrentBranch(portalDir);
    } else {
      branch = process.env.GITHUB_REF_NAME || getCurrentBranch(portalDir);
    }
  }

  let changedFiles = Array.isArray(options.changedFiles) ? options.changedFiles.map((f) => ({
    status: f.status || 'M',
    path: toPosix(f.path),
    oldPath: f.oldPath ? toPosix(f.oldPath) : undefined
  })) : null;

  let fullRepoScan = false;
  if (changedFiles === null) {
    if (eventName === 'pull_request') {
      const baseRef = options.base || process.env.GITHUB_BASE_REF || 'main';
      try {
        const diffOut = runGit(portalDir, ['diff', '--name-status', '--no-renames', `origin/${baseRef}...HEAD`]);
        changedFiles = parseNameStatus(diffOut);
      } catch {
        changedFiles = [];
      }
    } else if (eventName === 'push') {
      const beforeSha = options.before || readBeforeShaFromEvent();
      if (!beforeSha || beforeSha === ZERO_SHA) {
        fullRepoScan = true;
        changedFiles = allFiles.map((p) => ({ status: 'A', path: p }));
      } else {
        try {
          const diffOut = runGit(portalDir, ['diff', '--name-status', '--no-renames', `${beforeSha}..HEAD`]);
          changedFiles = parseNameStatus(diffOut);
        } catch {
          fullRepoScan = true;
          changedFiles = allFiles.map((p) => ({ status: 'A', path: p }));
        }
      }
    } else {
      try {
        const stOut = runGit(portalDir, ['status', '--porcelain']);
        changedFiles = parsePorcelain(stOut);
      } catch {
        changedFiles = [];
      }
    }
  }

  // 4. Case-insensitive duplicate path collision detection (across repo files + changedFiles)
  const seenLower = new Map();
  const collisionCandidates = new Set(allFiles);
  for (const cf of changedFiles) {
    if (cf.status !== 'D') collisionCandidates.add(cf.path);
  }
  for (const rel of collisionCandidates) {
    const low = rel.toLowerCase();
    if (seenLower.has(low) && seenLower.get(low) !== rel) {
      addViolation('CASE_COLLISION', rel, `Case-insensitive collision with ${seenLower.get(low)}`);
    } else {
      seenLower.set(low, rel);
    }
  }

  // 5. Forbidden file patterns (ALWAYS hard-fail even in warn mode)
  const forbiddenCheckSet = new Set(allFiles);
  for (const cf of changedFiles) {
    if (cf.status !== 'D') forbiddenCheckSet.add(cf.path);
  }
  for (const rel of forbiddenCheckSet) {
    if (matchesForbidden(rel, forbiddenPatterns)) {
      addViolation('FORBIDDEN_SECRET_FILE', rel, `Matches forbidden file pattern`, { forceHardFail: true });
    }
  }

  // 6. Branch regex and default-deny path ownership (ONLY on PR or non-main local)
  const shouldCheckOwnership =
    eventName === 'pull_request' ||
    (eventName === 'local' && branch && branch !== 'main' && branch !== 'HEAD');

  if (shouldCheckOwnership && !options.checkBuiltDir) {
    const gameRx = new RegExp(contract.branchPatterns.game);
    const portalRx = new RegExp(contract.branchPatterns.portal);
    const gameMatch = branch ? branch.match(gameRx) : null;
    const portalMatch = branch ? branch.match(portalRx) : null;

    if (!gameMatch && !portalMatch) {
      addViolation('INVALID_BRANCH_NAME', branch || '(empty)', `Branch does not match game/<slug>/<change> or portal/<change>`);
    } else {
      const activeSlug = gameMatch ? gameMatch[1] : null;
      if (activeSlug && reservedSlugs.has(activeSlug.toLowerCase())) {
        addViolation('RESERVED_SLUG', activeSlug, `Slug "${activeSlug}" is reserved`);
      }

      for (const cf of changedFiles) {
        const pathsToCheck = cf.oldPath ? [cf.oldPath, cf.path] : [cf.path];
        for (const target of pathsToCheck) {
          // Generated paths: A/M/R always forbidden; D allowed ONLY in warn mode on portal/*
          if (matchesAny(target, generatedPaths)) {
            if (cf.status === 'D' && portalMatch && mode === 'warn') {
              warnings.push({ rule: 'GENERATED_PATH_DELETE_WARN', path: target, message: 'Deleting tracked generated file during warn-mode migration' });
              continue;
            }
            addViolation('GENERATED_PATH_FORBIDDEN', target, `Generated path cannot be modified via PR (status=${cf.status})`);
            continue;
          }

          // Immutable root paths: blocked for BOTH game/* and portal/*
          if (matchesAny(target, immutableRootPaths)) {
            addViolation('IMMUTABLE_ROOT_PATH', target, `Immutable root path is locked for both game/* and portal/* branches`);
            continue;
          }

          if (portalMatch) {
            if (!matchesAny(target, portalOnlyPaths)) {
              addViolation('PORTAL_OWNERSHIP_VIOLATION', target, `portal/* branch may only modify portalOnlyPaths`);
            }
          } else if (gameMatch && activeSlug) {
            if (isUnderSlug(target, activeSlug)) {
              continue;
            }
            if (activeSlug === 'marinext2100' && matchesAny(target, legacyMarinextPaths)) {
              if (cf.status === 'D' || cf.status === 'R') {
                addViolation('LEGACY_PATH_DELETE_FORBIDDEN', target, `Deleting or renaming legacyMarinextPaths is forbidden (status=${cf.status})`);
              }
              continue;
            }
            addViolation('GAME_OWNERSHIP_VIOLATION', target, `game/${activeSlug}/* branch cannot touch ${target}`);
          }
        }
      }
    }
  }

  // 7. Full-tree cabinet discovery & schema validation (game.json, version.json, required files/dirs)
  const topEntries = fs.existsSync(portalDir)
    ? fs.readdirSync(portalDir, { withFileTypes: true })
    : [];
  const discoveredSlugs = [];
  const seenPackages = new Map();
  const gameHtmlFiles = [];

  for (const ent of topEntries) {
    if (!ent.isDirectory()) continue;
    if (ent.name.startsWith('.') || SKIP_DIRS.has(ent.name) || ent.name.startsWith('_site_')) continue;
    const gameJsonAbs = path.join(portalDir, ent.name, 'game.json');
    if (!fs.existsSync(gameJsonAbs)) continue;

    const slug = ent.name;
    if (reservedSlugs.has(slug.toLowerCase())) {
      addViolation('RESERVED_SLUG_DIR', `${slug}/game.json`, `game.json found inside reserved directory "${slug}"`);
      continue;
    }
    if (!SLUG_REGEX.test(slug)) {
      addViolation('INVALID_SLUG', `${slug}/game.json`, `Directory name "${slug}" must match ^[a-z0-9-]+$`);
      continue;
    }
    discoveredSlugs.push(slug);

    const overrides = (contract.legacyGameOverrides && contract.legacyGameOverrides[slug]) || {};
    const optionalFiles = new Set(overrides.optionalFiles || []);
    const optionalVersionFields = new Set(overrides.allowMissingVersionFields || []);

    // Required files
    for (const reqFile of contract.requiredGameFiles || []) {
      if (optionalFiles.has(reqFile)) continue;
      const absReq = path.join(portalDir, slug, reqFile);
      if (!fs.existsSync(absReq)) {
        addViolation('MISSING_REQUIRED_FILE', `${slug}/${reqFile}`, `Missing required game file`);
      }
    }

    // Required dirs
    for (const reqDir of contract.requiredGameDirs || []) {
      if (reqDir === 'assets' && overrides.allowMissingAssetsDir) continue;
      const absDir = path.join(portalDir, slug, reqDir);
      if (!fs.existsSync(absDir) || !fs.statSync(absDir).isDirectory()) {
        addViolation('MISSING_REQUIRED_DIR', `${slug}/${reqDir}`, `Missing required game directory`);
      }
    }

    // Validate game.json
    let gameJson;
    try {
      gameJson = JSON.parse(fs.readFileSync(gameJsonAbs, 'utf8'));
    } catch (err) {
      addViolation('INVALID_GAME_JSON', `${slug}/game.json`, `Invalid JSON: ${err.message}`);
      continue;
    }

    if (gameJson.schemaVersion !== 1) addViolation('INVALID_GAME_SCHEMA', `${slug}/game.json`, 'schemaVersion must be 1');
    if (gameJson.slug !== slug) addViolation('SLUG_MISMATCH', `${slug}/game.json`, `slug "${gameJson.slug}" does not match directory "${slug}"`);
    if (typeof gameJson.name !== 'string' || !gameJson.name.trim()) addViolation('INVALID_GAME_SCHEMA', `${slug}/game.json`, 'name is required');
    if (typeof gameJson.packageName !== 'string' || !gameJson.packageName.startsWith('com.cgstudiohome.')) {
      addViolation('INVALID_PACKAGE_NAME', `${slug}/game.json`, 'packageName must start with com.cgstudiohome.');
    } else if (seenPackages.has(gameJson.packageName)) {
      addViolation('DUPLICATE_PACKAGE_NAME', `${slug}/game.json`, `Duplicate packageName ${gameJson.packageName} (also in ${seenPackages.get(gameJson.packageName)})`);
    } else {
      seenPackages.set(gameJson.packageName, slug);
    }
    if (typeof gameJson.sortOrder !== 'number') addViolation('INVALID_GAME_SCHEMA', `${slug}/game.json`, 'sortOrder must be a number');
    if (!Array.isArray(gameJson.languages) || gameJson.languages.length === 0) addViolation('INVALID_GAME_SCHEMA', `${slug}/game.json`, 'languages must be non-empty array');
    if (!gameJson.endpoints || typeof gameJson.endpoints.home !== 'string' || typeof gameJson.endpoints.versionJson !== 'string') {
      addViolation('INVALID_GAME_SCHEMA', `${slug}/game.json`, 'endpoints.home and endpoints.versionJson are required');
    }

    // Check media & extraSitemapUrls exist on disk
    if (gameJson.media && typeof gameJson.media === 'object') {
      for (const [k, v] of Object.entries(gameJson.media)) {
        if (typeof v === 'string' && v.startsWith('/')) {
          const absMedia = path.join(portalDir, ...v.slice(1).split('/'));
          if (!fs.existsSync(absMedia)) {
            addViolation('MISSING_MEDIA_ASSET', `${slug}/game.json`, `media.${k} target missing: ${v}`);
          }
        }
      }
    }
    if (Array.isArray(gameJson.extraSitemapUrls)) {
      for (const entry of gameJson.extraSitemapUrls) {
        if (!entry || typeof entry.loc !== 'string' || !entry.loc.startsWith('/')) {
          addViolation('INVALID_EXTRA_SITEMAP', `${slug}/game.json`, 'extraSitemapUrls[].loc must start with /');
          continue;
        }
        const relLoc = entry.loc.slice(1);
        let absTarget = path.join(portalDir, ...relLoc.split('/').filter(Boolean));
        if (entry.loc.endsWith('/') || (fs.existsSync(absTarget) && fs.statSync(absTarget).isDirectory())) {
          absTarget = path.join(absTarget, 'index.html');
        }
        if (!fs.existsSync(absTarget)) {
          addViolation('MISSING_SITEMAP_TARGET', `${slug}/game.json`, `extraSitemapUrls target missing: ${entry.loc}`);
        }
      }
    }

    // Validate version.json
    const versionAbs = path.join(portalDir, slug, 'version.json');
    if (fs.existsSync(versionAbs)) {
      let ver;
      try {
        ver = JSON.parse(fs.readFileSync(versionAbs, 'utf8'));
        if (!optionalVersionFields.has('packageName') && (typeof ver.packageName !== 'string' || !ver.packageName.trim())) {
          addViolation('INVALID_VERSION_SCHEMA', `${slug}/version.json`, 'packageName is required');
        }
        if (!Number.isInteger(ver.versionCode) || ver.versionCode < 0) {
          addViolation('INVALID_VERSION_SCHEMA', `${slug}/version.json`, 'versionCode must be integer >= 0');
        }
        if (typeof ver.versionName !== 'string') {
          addViolation('INVALID_VERSION_SCHEMA', `${slug}/version.json`, 'versionName must be string');
        }
        if (typeof ver.storeUrl !== 'string' || !ver.storeUrl.startsWith('https://')) {
          addViolation('INVALID_VERSION_SCHEMA', `${slug}/version.json`, 'storeUrl must be https URL');
        }
        if (!ver.channels || typeof ver.channels !== 'object') {
          addViolation('INVALID_VERSION_SCHEMA', `${slug}/version.json`, 'channels object is required');
        } else {
          for (const ch of ['production', 'beta', 'alpha', 'internal']) {
            if (ch === 'beta' && optionalVersionFields.has('channels.beta') && !(ch in ver.channels)) continue;
            if (!Number.isInteger(ver.channels[ch]) || ver.channels[ch] < 0) {
              addViolation('INVALID_VERSION_SCHEMA', `${slug}/version.json`, `channels.${ch} must be integer >= 0`);
            }
          }
        }
      } catch (err) {
        addViolation('INVALID_VERSION_JSON', `${slug}/version.json`, `Invalid JSON: ${err.message}`);
      }
    }

    // Collect HTML files inside this game cabinet for local link checks
    const gameHtml = collectRepoEntries(path.join(portalDir, slug), { includeSymlinks: false }).files
      .filter((f) => f.toLowerCase().endsWith('.html'))
      .map((f) => `${slug}/${f}`);
    gameHtmlFiles.push(...gameHtml);
  }

  // 8. HTML local link check (repo game HTMLs or built _site/)
  if (options.checkBuiltDir) {
    const builtAbs = path.resolve(portalDir, options.checkBuiltDir);
    if (!fs.existsSync(builtAbs)) {
      addViolation('MISSING_BUILT_DIR', options.checkBuiltDir, 'Built directory does not exist');
    } else {
      const builtHtml = collectRepoEntries(builtAbs, { includeSymlinks: false }).files
        .filter((f) => f.toLowerCase().endsWith('.html'));
      const linkErrors = [];
      checkLocalHtmlLinks(builtAbs, builtHtml, basePath, linkErrors);
      for (const e of linkErrors) addViolation(e.rule, e.path, e.message);
    }
  } else if (gameHtmlFiles.length > 0 && options.checkLinks !== false) {
    const virtualPaths = new Set(generatedPaths.map((p) => toPosix(p).toLowerCase()));
    const linkErrors = [];
    checkLocalHtmlLinks(portalDir, gameHtmlFiles, '/', linkErrors, virtualPaths);
    for (const e of linkErrors) addViolation(e.rule, e.path, e.message);
  }

  const exitCode = (secretErrors.length > 0 || errors.length > 0) ? 1 : 0;
  return {
    ok: exitCode === 0,
    exitCode,
    mode,
    eventName,
    branch,
    fullRepoScan,
    discoveredSlugs: discoveredSlugs.sort(),
    errors,
    warnings
  };
}

function parseArgs(argv) {
  const opts = {};
  for (const arg of argv) {
    if (arg.startsWith('--portal-dir=')) opts.portalDir = arg.slice('--portal-dir='.length);
    else if (arg.startsWith('--branch=')) opts.branch = arg.slice('--branch='.length);
    else if (arg.startsWith('--base=')) opts.base = arg.slice('--base='.length);
    else if (arg.startsWith('--before=')) opts.before = arg.slice('--before='.length);
    else if (arg.startsWith('--event=')) opts.eventName = arg.slice('--event='.length);
    else if (arg.startsWith('--mode=')) opts.mode = arg.slice('--mode='.length);
    else if (arg.startsWith('--check-built=')) opts.checkBuiltDir = arg.slice('--check-built='.length);
    else if (arg.startsWith('--base-path=')) opts.basePath = arg.slice('--base-path='.length);
    else if (arg.startsWith('--changed-files=')) {
      const raw = arg.slice('--changed-files='.length);
      const txt = raw === '-' ? fs.readFileSync(0, 'utf8') : raw;
      opts.changedFiles = JSON.parse(txt);
    }
  }
  return opts;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const cliOpts = parseArgs(process.argv.slice(2));
  if (!cliOpts.mode) cliOpts.mode = process.env.VALIDATION_MODE || 'enforce';
  const res = validatePortal(cliOpts);
  for (const w of res.warnings) {
    console.log(`::warning file=${w.path}::[${w.rule}] ${w.message}`);
  }
  for (const e of res.errors) {
    console.error(`::error file=${e.path}::[${e.rule}] ${e.message}`);
  }
  console.log(`VALIDATE_PORTAL ok=${res.ok} mode=${res.mode} event=${res.eventName} slugs=[${(res.discoveredSlugs || []).join(',')}] errors=${res.errors.length} warnings=${res.warnings.length}`);
  process.exit(res.exitCode);
}
