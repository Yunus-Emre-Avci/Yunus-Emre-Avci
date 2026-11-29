# Yunus Emre Avcı — Kişisel Portfolio

İşletme 2. sınıf öğrencisi, Bilgisayar Programcılığı mezunu ve yazılım stajyeri adayı **Yunus Emre Avcı** için tasarlanmış, sıfır bağımlılıklı, editoryal estetikli kişisel portfolio sitesi.

## Teknoloji Seçimi
Bu projede **düz HTML + CSS + Vanilla JS** tercih edildi; çünkü sıfır build adımı ve sıfır harici kütüphane ile en hızlı yükleme süresini (Lighthouse 95+) ve en kolay bakımı sağlar.

## Klasör Yapısı
- `index.html`: Semantik HTML5 yapısı, erişilebilirlik (skip-link, tek `h1`), Open Graph ve JSON-LD (`Person`) şeması.
- `styles.css`: CSS değişkenleri ile açık/koyu tema, 4/8px boşluk ölçeği ve responsive grid.
- `content.js`: Tüm Türkçe ve İngilizce metinlerin, projelerin, eğitim ve deneyimlerin bulunduğu tek veri dosyası.
- `app.js`: Dil (TR/EN) ve tema geçişi ile `content.js` verilerini sayfaya işleyen script.
- `Yunus-Emre-Avci-CV.pdf`: İndirilebilir özgeçmiş dosyası.

## Veri Kaynağı Notu
`Nobetci-Eczane-Bulma` projesi, kamuya açık `eczaneler.gen.tr` nöbetçi eczane sayfalarından eğitim ve portföy amaçlı veri kazıma (scraping) yapmaktadır.

## Nasıl Çalıştırılır?
1. Herhangi bir kurulum gerekmez. `index.html` dosyasını tarayıcıda açabilir veya VS Code **Live Server** eklentisiyle çalıştırabilirsiniz.
2. İçerik veya proje eklemek/düzenlemek için yalnızca `content.js` dosyasını güncelleyin.

## GitHub ve Netlify ile Yayına Alma
1. GitHub'da yeni bir depo (ör. `portfolio`) oluşturun ve dosyaları push'layın:
   ```bash
   git init
   git add .
   git commit -m "feat: initial portfolio"
   git branch -M main
   git remote add origin https://github.com/Yunus-Emre-Avci/portfolio.git
   git push -u origin main
   ```
2. [Netlify](https://app.netlify.com/) hesabınıza giriş yapın → **Add new site** → **Import an existing project** → GitHub deponuzu seçin.
3. Build command alanını **boş bırakın**, Publish directory olarak `.` (veya boş) bırakıp **Deploy site** butonuna tıklayın.
