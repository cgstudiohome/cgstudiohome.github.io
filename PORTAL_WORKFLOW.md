# CG Studio Home — Çoklu Oyun Portalı Çalışma Düzeni (`PORTAL_WORKFLOW.md`)

Bu depo **kaynak kod deposu değildir**; yalnızca **CG Studio Home** stüdyo tanıtım portalını, tüm oyunların alt klasör bazlı vitrin/politika/sürüm takip dosyalarını (`version.json`, `release-notes.html`, `privacy-policy.html`, `account-deletion.html`, `terms.html`) ve ortak reklam doğrulama dosyalarını (`app-ads.txt`, `ads.txt`) barındırır.

---

## 1. Klasör Sahipliği ve İzolasyon (Strict Subfolder Ownership)

Her oyun projesi **yalnızca kendi alt klasörünü** yönetir:

| Oyun | Klasör | Paket Adı | Durum |
|---|---|---|---|
| **Marinext 2100** | `/marinext2100/` | `com.cgstudiohome.marinext2100` | Yayında (Production) |
| **Folk Games: World Board Hub** | `/folk-games/` | `com.cgstudiohome.folkgames` | Dahili Test (`v1.0.0`) |
| *Yeni Oyunlar* | `/<oyun-slug>/` | `com.cgstudiohome.<slug>` | Gelecek sürümler |

Her oyun alt klasörünün standart yapısı:
- `index.html` — Tanıtım / rehber sayfası
- `version.json` — İstemci tarafı sürüm takibi ve remote config değerleri
- `release-notes.html` — Resmi sürüm notları (Changelog)
- `privacy-policy.html` — Google Play uyumlu gizlilik politikası
- `account-deletion.html` — Veri / hesap silme talep sayfası
- `terms.html` — Kullanım koşulları
- `assets/` — Web için optimize edilmiş ikon, kapak ve ekran görüntüleri

---

## 2. Korunan Kök Dosyalar (ASLA Ezilmez / Silinmez)

- **`/version.json`** — **Marinext 2100**'ün mevcut canlı istemci sürüm takip uç noktasıdır. Yeni oyunlar kök `version.json` yerine **kendi `/<oyun-slug>/version.json`** dosyasını kullanır.
- **`/app-ads.txt` & `/ads.txt`** — Tek AdMob yayıncı kimliği (`pub-1366538011855586`) tüm oyunları ortak kapsar.
- **`/CNAME` & `/.nojekyll`** — `cgstudiohome.com` alan adı ve statik GitHub Pages yayını.
- **`/marinext2100/`** — Yalnızca Marinext 2100 güncellemeleri dokunur.
- **`/data/games.json` & `/sitemap.xml`** — Yalnızca **eklemeli (additive)** güncellenir; başka oyun kayıtları silinmez.

---

## 3. Önerilen Git Dal (Branch) & Pull Request Akışı

1. **Tek Yerel Kopya Kullanın:** Bu depoyu her oyun projesinin içine kopyalamayın; tek bir ortak dizinde (`Y:\Github\cgstudiohome.github.io`) tutun.
2. **Her Güncellemeden Önce `main` Güncelleyin:**
   ```powershell
   Set-Location "Y:\Github\cgstudiohome.github.io"
   git checkout main
   git pull --rebase origin main
   ```
3. **Kısa Ömürlü Oyun Dalı Açın:**
   ```powershell
   git checkout -b game/folk-games-v1.0.1
   ```
4. **Sadece Kendi Klasörünüzü (+ gerekirse `data/games.json` & `sitemap.xml`) Düzenleyin ve Doğrulayın:**
   ```powershell
   git status --short
   git diff --stat
   ```
5. **Commit → Push → PR → Squash & Merge:**
   - GitHub'da PR açıp **Files changed** sekmesinde başka bir oyunun klasörünün değişmediğini kontrol edin ve birleştirin.
   - Birleştirme sonrası kısa ömürlü dalı silin.

---

## 4. GitHub Branch Protection (10 Saniyede Koruma Açma)

Yanlışlıkla doğrudan `main` dalına push edilmesini veya başka oyunun ezilmesini önlemek için GitHub'da:
1. `https://github.com/cgstudiohome/cgstudiohome.github.io/settings/branches` adresini açın.
2. **Add branch protection rule** → Branch name pattern: **`main`**.
3. **Require a pull request before merging** seçeneğini işaretleyin ve kaydedin.

---

## English Summary
This repository hosts **CG Studio Home's** public portal, per-game showcases, legal/policy URLs, client `version.json` endpoints, and shared `app-ads.txt` (`pub-1366538011855586`). Never place game source code here. Each game owns its own `/<slug>/` subfolder, uses a short-lived `game/<slug>-<change>` branch, keeps root `version.json` intact for legacy Marinext 2100 clients, and updates `data/games.json` / `sitemap.xml` additively only.
