# CG Studio Home — Çoklu Oyun Hosting Portalı Anayasası (`GEMINI.md`)

Alan Adı: **`https://cgstudiohome.com/`** · Ortak Yayıncı: **`pub-1366538011855586`** · GA4: **`G-7ER5HLQSNZ`**

Bu depo **oyun kaynak kodlarını barındırmaz**. Yalnızca **CG Studio Home**'un tüm oyunları için genel tanıtım/ürün vitrini, yasal politika sayfaları, istemci sürüm takip uç noktaları (`version.json`), sürüm notları (`release-notes.html`) ve ortak reklam doğrulama dosyalarını (`app-ads.txt`, `ads.txt`) barındıran **çoklu oyun hosting havuzudur**.

---

## 1. Klasör Sahipliği ve Sıfır Çapraz Etki (ZORUNLU)

- Her oyun projesi **yalnızca kendi `/<oyun-slug>/` alt klasörünün** sahibidir:
  - `/marinext2100/` → **Marinext 2100** (`com.cgstudiohome.marinext2100`)
  - `/folk-games/` → **Folk Games: World Board Hub** (`com.cgstudiohome.folkgames`)
  - `/<yeni-oyun-slug>/` → Gelecek oyunlar
- Bir oyun projesinden gelen ajan **asla** başka bir oyunun alt klasörünü düzenlemez, taşımaz veya silmez.
- Yeni her oyun alt klasörü şu standart yapıyı izler: `index.html`, `version.json`, `release-notes.html`, `privacy-policy.html`, `account-deletion.html`, `terms.html`, `assets/`.

---

## 2. Dokunulmaz Kök ve Eski (Legacy) Dosyalar

Aşağıdaki dosyalar canlı oyunları ve alan adını doğrudan etkilediğinden **asla silinmez, yeniden adlandırılmaz veya ezilmez**:

- **`/version.json`** — **Marinext 2100**'ün canlı istemci sürüm/remote-config uç noktasıdır (yeni oyunlar yalnızca kendi `/<slug>/version.json` dosyasını kullanır).
- **`/marinext2100/*`** — Yalnızca Marinext 2100 güncellemeleri dokunur.
- **`/app-ads.txt` & `/ads.txt`** — Tüm stüdyo oyunlarının ortak AdMob/AdSense doğrulama kaydı (`pub-1366538011855586`).
- **`/CNAME` & `/.nojekyll`** — `cgstudiohome.com` alan adı ve statik GitHub Pages yayını.
- Kök **`/privacy-policy.html`**, **`/release-notes.html`**, **`/play/`**, **`/kumanda/`** ve `index.html` içindeki mevcut Marinext 2100 / CG Labs bölümleri.

---

## 3. Çoklu Bilgisayar (Multi-PC) Eşzamanlama, Dal + PR Akışı ve İzolasyon Kapısı

- **Farklı PC Farkındalığı:** Diğer oyun projeleri (`Marinext 2100`, `Folk Games`, gelecekteki oyunlar) **farklı bilgisayarlarda** yürütülüp aynı `cgstudiohome/cgstudiohome.github.io` havuzuna eşzamanlı güncellemeler gönderebilir.
- **Yol Bağımsızlık & Tek Yerel Kopya:** Her PC'de yerel klasör yolu farklı olabilir (örn. `Y:\Github\cgstudiohome.github.io`, `D:\Projects\cgstudiohome.github.io`). Bu depoyu hiçbir oyun projesinin içine ayrı ayrı klonlamayın; her PC'de tek ortak yerel klasör kullanın.
- **Zorunlu Tazelik & Çakışma Kapısı (Düzenleme ÖNCESİ ve Merge/Push ÖNCESİ):**
  ```powershell
  git fetch origin
  git checkout main
  git pull --rebase origin main
  git checkout -b game/<oyun-slug>-<degisiklik>
  ```
  - Çalışırken başka bir PC `origin/main` dalına güncelleme attıysa, birleştirmeden önce `git rebase origin/main` çalıştırılır.
  - **`main` dalına `git push --force` KESİNLİKLE YASAKTIR.**
- **Birleştirme Öncesi Denetim (ZORUNLU):** `git status --short` ve `git diff --stat origin/main` çıktılarında **yalnızca hedeflenen oyunun `/<oyun-slug>/` klasörü** (+ gerekirse eklemeli `/data/games.json`, `/sitemap.xml` veya ana sayfa kartı) görünmelidir.
- **Birleştirme & Temizlik:** Değişiklikler PR (veya doğrudan yerel `--no-ff` merge) ile `main` dalına alınır ve kısa ömürlü dal silinir.
- **`/data/games.json` & `/sitemap.xml`:** Yalnızca **eklemeli (additive)** güncellenir; başka oyun kayıtları silinmez veya değiştirilmez.
- **Yeni Oyun / Başka PC Şablonu:** Diğer oyun depolarının kendi kök `GEMINI.md` dosyasına [`GAME_REPO_GEMINI_TEMPLATE.md`](GAME_REPO_GEMINI_TEMPLATE.md) içeriğini yapıştırın; böylece kurallar Git ile her PC'ye otomatik taşınır.

---

## 4. Gizli Dosya ve Güvenlik Hijyeni

- Bu depo **herkese açık (public)** bir hosting alanıdır. `.keystore`, `.jks`, `.env`, API anahtarı, servis hesabı JSON'u, `google-services.json`, `.aab` veya kaynak kodları **asla** bu depoya yüklenmez.
- Detaylı rehber: [`PORTAL_WORKFLOW.md`](PORTAL_WORKFLOW.md).
