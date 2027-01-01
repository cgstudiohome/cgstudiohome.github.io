# Başka Oyun Depoları İçin `GEMINI.md` Şablonu (`cgstudiohome.com` Havuz Kuralı)

Aşağıdaki bloğu **Marinext 2100** veya gelecekteki herhangi bir oyun deposunun kök `GEMINI.md` dosyasına ekleyin.

---

```markdown
## CG Studio Home Portal Kuralları (Otomatik Keşif)
- Portal deposu: `cgstudiohome/cgstudiohome.github.io` (her bilgisayarda tek ortak yerel klon; oyun reposu içine klonlanmaz).
- İşlem öncesi: `git fetch origin; git checkout main; git pull --rebase origin main` ve kısa ömürlü `game/<slug>/<konu>` dalı aç.
- Yalnızca `/<slug>/` alt dolabındaki dosyaları (`game.json`, `version.json`, yasal/sürüm sayfaları, `assets/`) değiştir; `index.html`, `data/games.json` ve `sitemap.xml` CI tarafından üretilir, elle düzenlenmez.
- Değişiklik öncesi `portal-contract.json` kurallarını oku; `main` dalına doğrudan push veya `--force` yasaktır, tüm değişiklikler PR ile `validate-portal` kontrolünden geçer.
```
