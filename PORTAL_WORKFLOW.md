# CG Studio Home — Çoklu Oyun Portalı Çalışma Düzeni (`PORTAL_WORKFLOW.md`)

Bu depo **kaynak kod deposu değildir**; alt dolap (`/<slug>/`) mimarisi ve sıfır bağımlılıklı Node.js 22 konteyner derleyicisi (`scripts/build-portal.mjs`) ile çalışan çoklu oyun hosting portalıdır.

---

## 1. Alt Dolap Sahipliği

| Oyun | Klasör | Paket Adı | Durum |
|---|---|---|---|
| **Marinext 2100** | `/marinext2100/` | `com.cgstudiohome.marinext2100` | Yayında (`production: 1.8.24`, `internal: 1.8.28`) |
| **Folk Games: World Board Hub** | `/folk-games/` | `com.cgstudiohome.folkgames` | Dahili Test (`v1.3.0`, 13 dil) |
| *Yeni Oyunlar* | `/<slug>/` | `com.cgstudiohome.<slug>` | Gelecek sürümler |

Standart alt dolap dosyaları: `game.json`, `version.json`, `index.html`, `release-notes.html`, `privacy-policy.html`, `account-deletion.html`, `terms.html` ve `assets/`.

---

## 2. Otomatik Üretilen ve Korunan Yollar

- **Otomatik üretilen (`generatedPaths`, *artifact-only*):** `index.html`, `data/games.json` ve `sitemap.xml` yalnızca CI derlemesinde `_site/` altında üretilir; PR'larda elle eklenmez veya düzenlenmez.
- **Değiştirilemez kök dosyalar (`immutableRootPaths`):** `/app-ads.txt`, `/ads.txt`, `/CNAME`, `/.nojekyll`.
- **Geçici `marinext2100` kök yolları (`legacyMarinextPaths`):** `/version.json`, `/release-notes.html`, `/play/**`, `/kumanda/**`, `/indir/**`, `/download/**`.
- **Ortak stüdyo ve altyapı (`portalOnlyPaths`):** `portal-contract.json`, `.github/**`, `studio.json`, `robots.txt`, kök `privacy-policy.html` / `terms.html`, `about/`, `contact/`, `devlog/`, `faq/`, karma `assets/`, `portal-src/`, `scripts/`.

---

## 3. Çoklu-PC Dal & Pull Request Akışı

1. **Güncel `main` çekin:**
   ```powershell
   git fetch origin
   git checkout main
   git pull --rebase origin main
   ```
2. **Oyun veya portal dalı açın:**
   - Oyun güncellemesi: `git checkout -b game/folk-games/v1.3.1` (`^game/([a-z0-9-]+)/[a-z0-9._-]+$`)
   - Stüdyo/altyapı güncellemesi: `git checkout -b portal/update-about`
3. **Yalnızca izinli klasörde çalışın ve yerel doğrulama yapın:**
   ```powershell
   node scripts/validate-portal.mjs --event=local
   node --test scripts/validate-portal.test.mjs
   node scripts/build-portal.mjs --out-dir=_site
   node scripts/validate-portal.mjs --check-built=_site
   ```
4. **Commit → Push → PR → `validate-portal` yeşil → Merge.** `main` dalına doğrudan push veya `--force` yasaktır.
5. Diğer oyun depolarının kök `GEMINI.md` dosyasına [`GAME_REPO_GEMINI_TEMPLATE.md`](GAME_REPO_GEMINI_TEMPLATE.md) bloğunu ekleyin.

<!-- ci-check-pass -->
