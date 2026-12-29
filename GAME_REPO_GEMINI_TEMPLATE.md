# Başka Oyun Depoları İçin `GEMINI.md` Şablonu (`cgstudiohome.com` Havuz Kuralı)

Aşağıdaki bloğu **Marinext 2100** veya gelecekteki herhangi bir oyun deposunun kök `GEMINI.md` dosyasına yapıştırın. Böylece proje **hangi bilgisayarda** açılırsa açılsın, Antigravity bu kuralları Git üzerinden otomatik olarak okur ve diğer oyunların dosyalarını asla bozmaz.

---

```markdown
## CG Studio Home — Çoklu Oyun & Çoklu PC Hosting Portalı (`cgstudiohome.com`)

- `https://github.com/cgstudiohome/cgstudiohome.github.io` deposu **kaynak kod deposu değildir**; tüm stüdyo oyunlarının ürün vitrini, yasal politika sayfaları (`privacy-policy.html`, `account-deletion.html`, `terms.html`), istemci sürüm takip dosyaları (`version.json`), sürüm notları (`release-notes.html`) ve ortak reklam doğrulama dosyalarını (`app-ads.txt`, `ads.txt`) barındıran **public hosting havuzudur**.
- **Farklı PC Farkındalığı:** Stüdyonun diğer oyunları farklı bilgisayarlarda geliştirilip aynı portala eşzamanlı güncelleme gönderebilir. Her PC'de tek ortak yerel kopya kullanılır (yol PC'ye göre değişebilir); oyun reposunun içine ayrı portal klonu oluşturulmaz.
- **Zorunlu Eşzamanlama & Dal/PR Kapısı:**
  1. Düzenleme öncesi ve merge/push öncesi: `git fetch origin; git checkout main; git pull --rebase origin main`
  2. Kısa ömürlü dal aç: `git checkout -b game/<bu-oyun-slug>-<degisiklik>`
  3. Merge öncesi başka PC `main`'e push attıysa `git rebase origin/main` yap. **`main` dalına `git push --force` KESİNLİKLE YASAKTIR.**
  4. `git status --short` ve `git diff --stat origin/main` çıktısında **yalnızca `/<bu-oyun-slug>/`** (+ gerekirse eklemeli `/data/games.json`, `/sitemap.xml`, ana sayfa kartı) olmalıdır.
- **Dokunulmaz Dosyalar:** Diğer oyun klasörleri (`/marinext2100/*`, `/folk-games/*` vb.), kök `/version.json` (Marinext 2100 canlı uç noktası), `/app-ads.txt`, `/ads.txt` (`pub-1366538011855586`), `/CNAME`, `/.nojekyll`, `/privacy-policy.html`, `/release-notes.html`, `/play/`, `/kumanda/` dosyalarına dokunulmaz.
- **Gizli Dosya Yasağı:** `.keystore`, `.jks`, `.env`, API anahtarı, servis hesabı JSON'u, `google-services.json`, `.aab` veya kaynak kodlar asla public portal deposuna eklenmez.
- **Güncel Ortak Anayasa:** `https://github.com/cgstudiohome/cgstudiohome.github.io/blob/main/GEMINI.md`
```
