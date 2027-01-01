# CG Studio Home — Çoklu Oyun Hosting Portalı Çalışma Kuralları (`GEMINI.md`)

Alan Adı: **`https://cgstudiohome.com/`** · Ortak Yayıncı: **`pub-1366538011855586`** · GA4: **`G-7ER5HLQSNZ`**

Bu depo **oyun kaynak kodlarını barındırmaz**. Tüm stüdyo oyunları için genel tanıtım vitrini, yasal politika sayfaları, istemci sürüm takip uç noktaları (`version.json`), sürüm notları (`release-notes.html`) ve ortak reklam doğrulama dosyalarını (`app-ads.txt`, `ads.txt`) barındıran **alt dolap tabanlı çoklu oyun hosting havuzudur**.

---

## 1. Alt Dolap Sahipliği (`/<slug>/`)

- Her oyun projesi **yalnızca kendi `/<slug>/` alt dolabının** sahibidir:
  - `/marinext2100/` → **Marinext 2100** (`com.cgstudiohome.marinext2100`)
  - `/folk-games/` → **Folk Games: World Board Hub** (`com.cgstudiohome.folkgames`)
  - `/<slug>/` → Gelecek oyunlar
- Standart alt dolap içeriği: `game.json`, `version.json`, `index.html`, `release-notes.html`, `privacy-policy.html`, `account-deletion.html`, `terms.html`, `assets/`.
- `index.html`, `data/games.json` ve `sitemap.xml` dosyaları CI tarafından `*/game.json` + `*/version.json` üzerinden `_site/` içine üretilir; **PR'larda elle oluşturulmaz veya düzenlenmez**.

---

## 2. Korunan ve Yetki Ayrımı Olan Yollar

- **Değiştirilemez kök dosyalar (`immutableRootPaths`):** `/app-ads.txt`, `/ads.txt`, `/CNAME`, `/.nojekyll` — hem `game/*` hem `portal/*` dallarına kilitlidir.
- **Yalnızca `portal/*` dalları (`portalOnlyPaths`):** `portal-contract.json`, `.github/**`, `studio.json`, `robots.txt`, kök `privacy-policy.html`, `terms.html`, `about/**`, `contact/**`, `devlog/**`, `faq/**`, karma `assets/**`, `portal-src/**`, `scripts/**` ve bu yönetim belgeleri.
- **Geçici eski Marinext yolları (`legacyMarinextPaths`):** Kök `/version.json`, `/release-notes.html`, `/play/**`, `/kumanda/**`, `/indir/**`, `/download/**` — yalnızca `game/marinext2100/<konu>` dalıyla güncellenebilir (silme/taşıma engellidir).

---

## 3. Çoklu Bilgisayar (Multi-PC) Eşzamanlama & PR Akışı

- Her PC'de tek ortak yerel klon kullanılır; oyun reposunun içine ayrı portal klonu oluşturulmaz.
- İşlem öncesi ve PR öncesi:
  ```powershell
  git fetch origin
  git checkout main
  git pull --rebase origin main
  git checkout -b game/<slug>/<degisiklik>
  ```
- **`main` dalına doğrudan push veya `git push --force` yasaktır.**
- Birleştirme öncesi `node scripts/validate-portal.mjs --event=local` ve `node --test scripts/validate-portal.test.mjs` çalıştırılır.
- Yeni oyun depoları için şablon: [`GAME_REPO_GEMINI_TEMPLATE.md`](GAME_REPO_GEMINI_TEMPLATE.md). Detaylı akış: [`PORTAL_WORKFLOW.md`](PORTAL_WORKFLOW.md).

---

## 4. Gizli Dosya ve Güvenlik Hijyeni

- Bu depo **herkese açıktır (public)**. `.keystore`, `.jks`, `.p12`, `.p8`, `.pem`, `.key`, `.env*`, `id_rsa`, `id_ed25519`, servis hesabı JSON'ları, `google-services.json`, `GoogleService-Info.plist`, `.aab`, `.apk`, `.ipa` ve kaynak kodlar yüklenemez.
