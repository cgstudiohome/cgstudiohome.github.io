import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validatePortal } from './validate-portal.mjs';

const CONTRACT = {
  contractVersion: '2.1.0',
  portalRepo: 'cgstudiohome/cgstudiohome.github.io',
  branchPatterns: {
    game: '^game/([a-z0-9-]+)/[a-z0-9._-]+$',
    portal: '^portal/[a-z0-9._-]+$'
  },
  reservedSlugs: [
    'assets', 'about', 'contact', 'devlog', 'faq', 'play', 'kumanda',
    'indir', 'download', 'data', 'portal-src', 'scripts', '_site', '.github'
  ],
  requiredGameFiles: [
    'game.json', 'index.html', 'version.json', 'release-notes.html',
    'privacy-policy.html', 'account-deletion.html', 'terms.html'
  ],
  requiredGameDirs: ['assets'],
  legacyGameOverrides: {
    marinext2100: {
      optionalFiles: ['account-deletion.html'],
      allowMissingAssetsDir: true,
      allowMissingVersionFields: ['packageName', 'channels.beta']
    }
  },
  immutableRootPaths: ['app-ads.txt', 'ads.txt', 'CNAME', '.nojekyll'],
  legacyMarinextPaths: ['version.json', 'release-notes.html', 'play/**', 'kumanda/**', 'indir/**', 'download/**'],
  portalOnlyPaths: [
    'portal-contract.json', '.github/**', 'robots.txt', 'studio.json',
    'privacy-policy.html', 'terms.html', 'assets/**', 'about/**', 'contact/**',
    'devlog/**', 'faq/**', 'portal-src/**', 'scripts/**', 'GEMINI.md',
    'PORTAL_WORKFLOW.md', 'GAME_REPO_GEMINI_TEMPLATE.md'
  ],
  generatedPaths: ['index.html', 'data/games.json', 'sitemap.xml'],
  forbiddenFilePatterns: [
    '*.keystore', '*.jks', '*.p12', '*.p8', '*.pem', '*.key', '*.pfx', '*.cer',
    '*.crt', '*.mobileprovision', '*.ipa', '*.aab', '*.apk', 'id_rsa', 'id_ed25519',
    '.env', '.env.*', 'google-services.json', 'GoogleService-Info.plist',
    'service-account*.json', 'service_account*.json', '*-service-account*.json',
    'firebase-adminsdk-*.json', 'client_secret*.json', 'credentials.json'
  ]
};

function writeJson(abs, obj) {
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, JSON.stringify(obj, null, 2) + '\n', 'utf8');
}

function writeText(abs, txt) {
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, txt, 'utf8');
}

function createFixture() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'portal-val-test-'));
  writeJson(path.join(dir, 'portal-contract.json'), CONTRACT);
  writeText(path.join(dir, 'app-ads.txt'), 'google.com, pub-1366538011855586, DIRECT\n');
  writeText(path.join(dir, 'ads.txt'), 'google.com, pub-1366538011855586, DIRECT\n');
  writeText(path.join(dir, '.nojekyll'), '');
  writeText(path.join(dir, 'about/index.html'), '<html><body>About</body></html>');

  // folk-games (full standard cabinet)
  writeJson(path.join(dir, 'folk-games/game.json'), {
    schemaVersion: 1,
    slug: 'folk-games',
    name: 'Folk Games',
    packageName: 'com.cgstudiohome.folkgames',
    sortOrder: 20,
    languages: ['tr', 'en'],
    endpoints: { home: '/folk-games/', versionJson: '/folk-games/version.json' }
  });
  writeJson(path.join(dir, 'folk-games/version.json'), {
    packageName: 'com.cgstudiohome.folkgames',
    versionCode: 6,
    versionName: '1.3.0',
    channels: { production: 0, beta: 0, alpha: 0, internal: 6 },
    storeUrl: 'https://play.google.com/store/apps/details?id=com.cgstudiohome.folkgames'
  });
  for (const f of ['index.html', 'release-notes.html', 'privacy-policy.html', 'account-deletion.html', 'terms.html']) {
    writeText(path.join(dir, 'folk-games', f), '<html><body>ok</body></html>');
  }
  fs.mkdirSync(path.join(dir, 'folk-games/assets'), { recursive: true });

  // marinext2100 (legacy overrides: no packageName, no channels.beta, no account-deletion.html, no assets/)
  writeJson(path.join(dir, 'marinext2100/game.json'), {
    schemaVersion: 1,
    slug: 'marinext2100',
    name: 'Marinext 2100',
    packageName: 'com.cgstudiohome.marinext2100',
    sortOrder: 10,
    languages: ['tr', 'en'],
    endpoints: { home: '/marinext2100/', versionJson: '/marinext2100/version.json' }
  });
  writeJson(path.join(dir, 'marinext2100/version.json'), {
    versionCode: 101,
    versionName: '1.8.24',
    channels: { production: 101, alpha: 105, internal: 105 },
    storeUrl: 'https://play.google.com/store/apps/details?id=com.cgstudiohome.marinext2100'
  });
  for (const f of ['index.html', 'release-notes.html', 'privacy-policy.html', 'terms.html']) {
    writeText(path.join(dir, 'marinext2100', f), '<html><body>ok</body></html>');
  }
  writeJson(path.join(dir, 'version.json'), { versionCode: 101, versionName: '1.8.24' });
  return dir;
}

test('1. game/folk-games/v1.3.1 updating folk-games/version.json passes', () => {
  const dir = createFixture();
  try {
    const res = validatePortal({
      portalDir: dir,
      eventName: 'pull_request',
      branch: 'game/folk-games/v1.3.1',
      changedFiles: [{ status: 'M', path: 'folk-games/version.json' }],
      mode: 'enforce'
    });
    assert.equal(res.ok, true, JSON.stringify(res.errors));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('2. game/folk-games/bad modifying marinext2100/index.html fails', () => {
  const dir = createFixture();
  try {
    const res = validatePortal({
      portalDir: dir,
      eventName: 'pull_request',
      branch: 'game/folk-games/bad',
      changedFiles: [{ status: 'M', path: 'marinext2100/index.html' }],
      mode: 'enforce'
    });
    assert.equal(res.ok, false);
    assert.ok(res.errors.some((e) => e.rule === 'GAME_OWNERSHIP_VIOLATION'));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('3. game/folk-games/del deleting app-ads.txt fails', () => {
  const dir = createFixture();
  try {
    const res = validatePortal({
      portalDir: dir,
      eventName: 'pull_request',
      branch: 'game/folk-games/del',
      changedFiles: [{ status: 'D', path: 'app-ads.txt' }],
      mode: 'enforce'
    });
    assert.equal(res.ok, false);
    assert.ok(res.errors.some((e) => e.rule === 'IMMUTABLE_ROOT_PATH'));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('4. secret/forbidden files always fail even in warn mode', () => {
  for (const secret of ['.ENV', 'keys/test.pem', 'ssh/id_rsa', 'firebase-adminsdk-x.json', 'folk-games/google-services.json']) {
    const dir = createFixture();
    try {
      const res = validatePortal({
        portalDir: dir,
        eventName: 'pull_request',
        branch: 'game/folk-games/secret',
        changedFiles: [{ status: 'A', path: secret }],
        mode: 'warn'
      });
      assert.equal(res.ok, false, `Expected ${secret} to hard-fail in warn mode`);
      assert.equal(res.exitCode, 1);
      assert.ok(res.errors.some((e) => e.rule === 'FORBIDDEN_SECRET_FILE'));
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
});

test('5. generated paths (index.html, data/games.json, sitemap.xml) cannot be added/modified', () => {
  for (const gen of ['index.html', 'data/games.json', 'sitemap.xml']) {
    const dir = createFixture();
    try {
      const res = validatePortal({
        portalDir: dir,
        eventName: 'pull_request',
        branch: 'game/folk-games/gen',
        changedFiles: [{ status: 'M', path: gen }],
        mode: 'enforce'
      });
      assert.equal(res.ok, false);
      assert.ok(res.errors.some((e) => e.rule === 'GENERATED_PATH_FORBIDDEN'));
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
});

test('6. game/marinext2100/1.8.29 may modify legacyMarinextPaths but cannot delete them', () => {
  const dir = createFixture();
  try {
    const passRes = validatePortal({
      portalDir: dir,
      eventName: 'pull_request',
      branch: 'game/marinext2100/1.8.29',
      changedFiles: [{ status: 'M', path: 'version.json' }],
      mode: 'enforce'
    });
    assert.equal(passRes.ok, true, JSON.stringify(passRes.errors));

    const failRes = validatePortal({
      portalDir: dir,
      eventName: 'pull_request',
      branch: 'game/marinext2100/1.8.29',
      changedFiles: [{ status: 'D', path: 'version.json' }],
      mode: 'enforce'
    });
    assert.equal(failRes.ok, false);
    assert.ok(failRes.errors.some((e) => e.rule === 'LEGACY_PATH_DELETE_FORBIDDEN'));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('7. live marinext2100 legacy shape passes without packageName, beta, account-deletion.html, assets/', () => {
  const dir = createFixture();
  try {
    const res = validatePortal({
      portalDir: dir,
      eventName: 'push',
      branch: 'main',
      changedFiles: [],
      mode: 'enforce'
    });
    assert.equal(res.ok, true, JSON.stringify(res.errors));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('8. folk-games version.json missing channels.internal fails', () => {
  const dir = createFixture();
  try {
    writeJson(path.join(dir, 'folk-games/version.json'), {
      packageName: 'com.cgstudiohome.folkgames',
      versionCode: 6,
      versionName: '1.3.0',
      channels: { production: 0, beta: 0, alpha: 0 },
      storeUrl: 'https://play.google.com/store/apps/details?id=com.cgstudiohome.folkgames'
    });
    const res = validatePortal({
      portalDir: dir,
      eventName: 'push',
      branch: 'main',
      changedFiles: [],
      mode: 'enforce'
    });
    assert.equal(res.ok, false);
    assert.ok(res.errors.some((e) => e.rule === 'INVALID_VERSION_SCHEMA'));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('9. game/newgame/init adds a new 3rd game cabinet without touching portal-contract.json', () => {
  const dir = createFixture();
  try {
    writeJson(path.join(dir, 'newgame/game.json'), {
      schemaVersion: 1,
      slug: 'newgame',
      name: 'New Game',
      packageName: 'com.cgstudiohome.newgame',
      sortOrder: 30,
      languages: ['en'],
      endpoints: { home: '/newgame/', versionJson: '/newgame/version.json' }
    });
    writeJson(path.join(dir, 'newgame/version.json'), {
      packageName: 'com.cgstudiohome.newgame',
      versionCode: 1,
      versionName: '0.1.0',
      channels: { production: 0, beta: 0, alpha: 0, internal: 1 },
      storeUrl: 'https://play.google.com/store/apps/details?id=com.cgstudiohome.newgame'
    });
    for (const f of ['index.html', 'release-notes.html', 'privacy-policy.html', 'account-deletion.html', 'terms.html']) {
      writeText(path.join(dir, 'newgame', f), '<html><body>ok</body></html>');
    }
    fs.mkdirSync(path.join(dir, 'newgame/assets'), { recursive: true });
    const res = validatePortal({
      portalDir: dir,
      eventName: 'pull_request',
      branch: 'game/newgame/init',
      changedFiles: [{ status: 'A', path: 'newgame/game.json' }],
      mode: 'enforce'
    });
    assert.equal(res.ok, true, JSON.stringify(res.errors));
    assert.ok(res.discoveredSlugs.includes('newgame'));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('10. portal/* may edit about/ and portal-contract.json but not folk-games/ or app-ads.txt', () => {
  const dir = createFixture();
  try {
    const okRes = validatePortal({
      portalDir: dir,
      eventName: 'pull_request',
      branch: 'portal/update-about',
      changedFiles: [
        { status: 'M', path: 'about/index.html' },
        { status: 'M', path: 'portal-contract.json' }
      ],
      mode: 'enforce'
    });
    assert.equal(okRes.ok, true, JSON.stringify(okRes.errors));

    const badGame = validatePortal({
      portalDir: dir,
      eventName: 'pull_request',
      branch: 'portal/update-about',
      changedFiles: [{ status: 'M', path: 'folk-games/index.html' }],
      mode: 'enforce'
    });
    assert.equal(badGame.ok, false);
    assert.ok(badGame.errors.some((e) => e.rule === 'PORTAL_OWNERSHIP_VIOLATION'));

    const badImm = validatePortal({
      portalDir: dir,
      eventName: 'pull_request',
      branch: 'portal/update-about',
      changedFiles: [{ status: 'M', path: 'app-ads.txt' }],
      mode: 'enforce'
    });
    assert.equal(badImm.ok, false);
    assert.ok(badImm.errors.some((e) => e.rule === 'IMMUTABLE_ROOT_PATH'));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('11. invalid branch name and reserved slug fail', () => {
  const dir = createFixture();
  try {
    const badBranch = validatePortal({
      portalDir: dir,
      eventName: 'pull_request',
      branch: 'feature/test',
      changedFiles: [{ status: 'M', path: 'about/index.html' }],
      mode: 'enforce'
    });
    assert.equal(badBranch.ok, false);
    assert.ok(badBranch.errors.some((e) => e.rule === 'INVALID_BRANCH_NAME'));

    const badSlug = validatePortal({
      portalDir: dir,
      eventName: 'pull_request',
      branch: 'game/assets/init',
      changedFiles: [{ status: 'A', path: 'assets/game.json' }],
      mode: 'enforce'
    });
    assert.equal(badSlug.ok, false);
    assert.ok(badSlug.errors.some((e) => e.rule === 'RESERVED_SLUG'));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('12. case-insensitive path collision (NTFS-safe mock) and symlink rejection fail', () => {
  const dir = createFixture();
  try {
    const colRes = validatePortal({
      portalDir: dir,
      eventName: 'pull_request',
      branch: 'game/marinext2100/case',
      allRepoFiles: ['marinext2100/index.html', 'Marinext2100/index.html'],
      changedFiles: [{ status: 'A', path: 'Marinext2100/index.html' }],
      mode: 'enforce'
    });
    assert.equal(colRes.ok, false);
    assert.ok(colRes.errors.some((e) => e.rule === 'CASE_COLLISION'));

    let symlinkCreated = false;
    try {
      fs.symlinkSync(path.join(dir, 'app-ads.txt'), path.join(dir, 'folk-games/bad-link.txt'));
      symlinkCreated = true;
    } catch {
      // Windows non-elevated environment may block symlink creation with EPERM
    }
    if (symlinkCreated) {
      const symRes = validatePortal({
        portalDir: dir,
        eventName: 'push',
        branch: 'main',
        changedFiles: [],
        mode: 'enforce'
      });
      assert.equal(symRes.ok, false);
      assert.ok(symRes.errors.some((e) => e.rule === 'SYMLINK_FORBIDDEN'));
    }
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
