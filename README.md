# Yunus Emre Avcı — Kişisel Portfolio

İşletme öğrencisi ve junior full-stack geliştirici **Yunus Emre Avcı** için Astro ile geliştirilmiş statik, çift dilli (`TR` / `EN`) kişisel portfolio sitesi.

## Teknoloji Seçimi
Bu projede **Astro (statik çıktı) + TypeScript + düz CSS** tercih edildi:
- Tüm içerik build sırasında statik HTML'e dönüştürülür; JS çalıştırmayan botlar ve ATS/İK araçları sayfayı eksiksiz okur.
- `/`(TR) ve `/en/`(EN) ayrı statik URL'ler olarak üretilir (`hreflang` ve `sitemap` destekli).
- Fontlar (`@fontsource-variable/*`) self-host edilir; harici ağ isteği yoktur.
- İstemciye yalnızca tema ön-betiği (`public/theme-init.js`) ve tema/menü etkileşimi (`public/main.js`) için iki küçük harici JS dosyası gider; `script-src 'self'` CSP kuralıyla uyumludur.

## Klasör Yapısı
```text
src/
  data/profile.ts      # Tek doğruluk kaynağı (TR ve EN tipli içerik)
  layouts/Base.astro   # <head>, meta, hreflang, JSON-LD, tema ön-betiği
  components/          # Header, Hero, ProjectCard, Experience, Skills, Approach, About, Contact, Footer
  pages/index.astro    # Türkçe (/)
  pages/en/index.astro # İngilizce (/en/)
  pages/404.astro      # 404 sayfası
  styles/              # tokens.css, global.css
public/
  cv/                  # Yunus-Emre-Avci-CV-TR.pdf, Yunus-Emre-Avci-CV-EN.pdf
  og/                  # og-tr.png, og-en.png (1200x630)
  projects/            # Proje ekran görüntüleri (expense-tracker-1.webp, nobetci-eczane.webp, lexilearn.webp — maks. 1600px, <200 KB; yoksa otomatik .svg yer tutucuya düşer)
```

## İçerik Nasıl Güncellenir?
Tüm metinler, projeler, deneyimler, eğitim bilgileri ve yetenekler tek bir dosyada toplanmıştır:
- `src/data/profile.ts` dosyasını düzenleyip `npm run build` çalıştırmanız yeterlidir.

## Nasıl Çalıştırılır?
```bash
npm install
npm run dev
```

Üretim derlemesi için:
```bash
npm run build
```

## Netlify ile Yayına Alma
1. `redesign` dalını `main` ile birleştirip GitHub'a push'layın.
2. `netlify.toml` yapılandırması (`npm run build`, `publish = "dist"`, güvenlik başlıkları ve immutable cache) otomatik olarak uygulanır.

## Veri Kaynağı Notu
`Nobetci-Eczane-Bulma` projesi, kamuya açık `eczaneler.gen.tr` nöbetçi eczane sayfalarından eğitim ve portföy amaçlı veri kazıma (scraping) yapmaktadır.
