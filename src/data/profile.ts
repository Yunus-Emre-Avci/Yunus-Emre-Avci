export type Locale = 'tr' | 'en';

export interface FlowStep {
  node: string;
  label: string | null;
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  status: string;
  image: string;
  placeholder: string;
  imageFit?: 'cover' | 'contain';
  imageAlt: string;
  problem: string;
  solution: string;
  contribution: string;
  result: string;
  note?: string;
  tech: string[];
  github: string;
  live: string | null;
  flowSteps: FlowStep[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  date: string;
  context?: string;
  bullets: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  date: string;
  detail?: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface ApproachItem {
  title: string;
  desc: string;
}

export interface ProfileLocale {
  meta: {
    title: string;
    description: string;
  };
  ui: {
    skipLink: string;
    brandAria: string;
    navAria: string;
    langToggleLabel: string;
    langToggleHref: string;
    langToggleAria: string;
    themeDark: string;
    themeLight: string;
    themeToggleAria: string;
    menuLabel: string;
    headerMeta: string;
    nav: {
      projects: string;
      experience: string;
      skills: string;
      approach: string;
      about: string;
      contact: string;
    };
    hero: {
      eyebrow: string;
      statusBadge: string;
      title: string;
      lead: string;
      ctaProjects: string;
      ctaCv: string;
      cvHref: string;
      ctaContact: string;
      metaEduLabel: string;
      metaEduVal: string;
      metaExpLabel: string;
      metaExpVal: string;
      metaLocLabel: string;
      metaLocVal: string;
      metaLinksLabel: string;
      emailText: string;
    };
    sections: {
      projectsTitle: string;
      projectsSub: string;
      experienceTitle: string;
      experienceSub: string;
      expSubheading: string;
      eduSubheading: string;
      certSubheading: string;
      skillsTitle: string;
      skillsSub: string;
      approachTitle: string;
      approachSub: string;
      aboutTitle: string;
      contactTitle: string;
      contactLead: string;
      contactCvLabel: string;
      contactCvText: string;
    };
    labels: {
      problem: string;
      solution: string;
      contribution: string;
      result: string;
      diagram: string;
      github: string;
      live: string;
    };
    footerNote: string;
  };
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certification: string;
  skills: SkillGroup[];
  approach: ApproachItem[];
  about: string[];
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

export const PROFILE: Record<Locale, ProfileLocale> = {
  tr: {
    meta: {
      title: 'Yunus Emre Avcı — Yazılım Stajyeri Adayı · İşletme + Yazılım',
      description:
        '2,5 yılı aşkın tam zamanlı deneyimi ve iki teknoloji şirketinde stajı olan İşletme öğrencisi ve junior full-stack geliştirici. JavaScript, Python, SQL ve Node.js projeleri.'
    },
    ui: {
      skipLink: 'İçeriğe atla',
      brandAria: 'Yunus Emre Avcı Ana Sayfa',
      navAria: 'Ana gezinme',
      langToggleLabel: 'EN',
      langToggleHref: '/en/',
      langToggleAria: 'Switch language to English',
      themeDark: 'Koyu',
      themeLight: 'Açık',
      themeToggleAria: 'Temayı değiştir',
      menuLabel: 'Menü',
      headerMeta: 'Türkiye · Uzaktan staja açık',
      nav: {
        projects: 'Projeler',
        experience: 'Deneyim',
        skills: 'Yetenekler',
        approach: 'Yaklaşım',
        about: 'Hakkımda',
        contact: 'İletişim'
      },
      hero: {
        eyebrow: 'Yazılım Stajyeri Adayı · İşletme + Yazılım',
        statusBadge: 'Uzaktan staja açık',
        title: 'Yunus Emre Avcı',
        lead: 'İş süreçlerini ve kullanıcı ihtiyacını anlayan; bunu JavaScript, Python ve SQL ile çalışan ürünlere dönüştüren İşletme öğrencisi ve junior full-stack geliştirici.',
        ctaProjects: 'Seçilmiş Projeler',
        ctaCv: 'CV İndir (PDF)',
        cvHref: '/cv/Yunus-Emre-Avci-CV-TR.pdf',
        ctaContact: 'İletişim',
        metaEduLabel: 'Eğitim',
        metaEduVal: 'FSMVÜ · İşletme (İngilizce) · Önlisans: Bilgisayar Programcılığı (3,9/4,0)',
        metaExpLabel: 'Deneyim',
        metaExpVal: 'Kora Analitik (RPA) · Kodar Bilişim (Full-Stack)',
        metaLocLabel: 'Konum & Tercih',
        metaLocVal: 'Türkiye · Uzaktan staja açık',
        metaLinksLabel: 'Bağlantılar',
        emailText: 'E-posta'
      },
      sections: {
        projectsTitle: 'Seçilmiş Projeler',
        projectsSub: 'Üzerinde çalıştığım ürünlerden üç örnek: çözülen sorun, teknik yapı ve benim katkım.',
        experienceTitle: 'Deneyim & Eğitim',
        experienceSub: '2,5 yılı aşkın tam zamanlı deneyim ve iki teknoloji şirketinde staj.',
        expSubheading: 'İş Deneyimi',
        eduSubheading: 'Eğitim',
        certSubheading: 'Sertifika',
        skillsTitle: 'Yetenekler',
        skillsSub: 'Projelerimde ve iş deneyimlerimde kullandığım diller, çerçeveler ve araçlar.',
        approachTitle: 'Çalışma Yaklaşımı',
        approachSub: 'İş deneyimlerimden ve projelerimden çıkan dört temel çalışma pratiği.',
        aboutTitle: 'Hakkımda',
        contactTitle: 'İletişim',
        contactLead: 'Türkiye içi uzaktan yazılım geliştirme stajı için görüşmeye hazırım. En hızlı dönüş için e-posta gönderebilirsiniz.',
        contactCvLabel: 'Özgeçmiş (TR)',
        contactCvText: 'Yunus-Emre-Avci-CV-TR.pdf ↓'
      },
      labels: {
        problem: 'Problem',
        solution: 'Yaptığım Şey',
        contribution: 'Benim Katkım',
        result: 'Sonuç / Öğrendiğim',
        diagram: 'Mimari Akış',
        github: 'GitHub Deposu ↗',
        live: 'Canlı Önizleme ↗'
      },
      footerNote: 'Astro ile geliştirildi; çıktısı sade HTML ve CSS.'
    },
    projects: [
      {
        id: 'expense-tracker',
        title: 'Offline-First Expense Tracker',
        role: 'Mobil & Backend Geliştirici',
        status: 'Yalnızca kaynak kodu',
        image: '/projects/expense-tracker-1.webp',
        placeholder: '/projects/expense-tracker.svg',
        imageFit: 'contain',
        imageAlt: 'Offline-First Expense Tracker telefon çerçevesinde iki ekran görünümü',
        problem:
          'İnternet bağlantısının kesildiği durumlarda kişisel harcama kaydı yapılamaması ve verilerin cihazda tutarlı kalamaması.',
        solution:
          'Cihaz içi SQLite veritabanı ile çevrimdışı çalışan, bağlantı geldiğinde Express REST API üzerinden sunucuyla eşleşen bir mobil finans uygulaması.',
        contribution:
          'SQLite tablo şemasını, çevrimdışı CRUD işlemlerini ve Node.js/Express senkronizasyon uç noktalarını uçtan uca yazdım.',
        result:
          'Telefonda internet olmadan çalışan bir harcama takip akışı elde edildi; yerel depolama ile uzak sunucu arasındaki veri çakışmalarını yönetmeyi öğrendim.',
        tech: ['React Native', 'SQLite', 'Node.js', 'Express', 'REST API'],
        github: 'https://github.com/Yunus-Emre-Avci/expense-tracker',
        live: null,
        flowSteps: [
          { node: 'React Native UI', label: 'yerel kayıt' },
          { node: 'Yerel SQLite', label: 'senkronizasyon' },
          { node: 'Express REST API', label: null }
        ]
      },
      {
        id: 'nobetci-eczane',
        title: 'Nöbetçi Eczane Bulma (İstanbul)',
        role: 'Fullstack Geliştirici',
        status: 'Yalnızca kaynak kodu',
        image: '/projects/nobetci-eczane.webp',
        placeholder: '/projects/nobetci-eczane.svg',
        imageAlt: 'Nöbetçi Eczane Bulma ilçe filtreli masaüstü liste görünümü',
        problem:
          'İstanbul ilçelerindeki aktif nöbetçi eczane bilgisine karmaşadan uzak, sade bir arayüzle erişme ihtiyacı.',
        solution:
          'Veri kazıma ile ilçe bazlı nöbetçi eczane verilerini toplayıp PostgreSQL\'de saklayan ve Nuxt 3 arayüzüyle sunan tam yığın web uygulaması.',
        contribution:
          'BeautifulSoup4 veri kazıma hattını, FastAPI + asenkron SQLAlchemy veritabanı modellerini ve Nuxt 3 + Pinia ilçe filtreleme arayüzünü geliştirdim.',
        result:
          'Modüler bir Python/Vue tam yığın yapısı kuruldu; asenkron veritabanı oturumlarını ve dış kaynak bağımlılıklarını yönetmeyi öğrendim.',
        note: 'Veri kaynağı: eczaneler.gen.tr (kamuya açık nöbetçi eczane sayfalarından eğitim/portföy amaçlı scraping).',
        tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Nuxt 3', 'Tailwind CSS'],
        github: 'https://github.com/Yunus-Emre-Avci/Nobetci-Eczane-Bulma',
        live: null,
        flowSteps: [
          { node: 'eczaneler.gen.tr (BS4)', label: 'scraping' },
          { node: 'FastAPI + PostgreSQL', label: 'REST API' },
          { node: 'Nuxt 3 + Pinia', label: null }
        ]
      },
      {
        id: 'lexilearn',
        title: 'LexiLearn (Kelime Öğrenme)',
        role: 'Frontend Geliştirici',
        status: 'Canlı',
        image: '/projects/lexilearn.webp',
        placeholder: '/projects/lexilearn.svg',
        imageAlt: 'LexiLearn kelime kartları ve istatistik grafiği ekranı',
        problem:
          'B1/B2 seviyesindeki İngilizce öğrenenler için ilerlemeyi ölçen ve tarayıcıda kalıcı veri tutan sade bir çalışma aracı eksikliği.',
        solution:
          'Sunucu gerektirmeden tarayıcıda kalıcı veri saklayan, kart ve test modülleriyle kelime tekrarını takip eden bir web uygulaması.',
        contribution:
          'React 19 + TypeScript bileşen mimarisini, Zustand durum yönetimini, Dexie.js (IndexedDB) veri katmanını ve Recharts grafiklerini kodladım.',
        result:
          'Netlify üzerinde yayında olan, sıfır sunucu maliyetli bir öğrenme aracı ortaya çıktı; istemci tarafı kalıcı depolama tasarımını pekiştirdim.',
        tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'Dexie.js'],
        github: 'https://github.com/Yunus-Emre-Avci/kelime-sitesi',
        live: 'https://kelime-ogrenme.netlify.app/',
        flowSteps: [
          { node: 'React 19 + TS', label: 'durum' },
          { node: 'Zustand Store', label: 'kalıcılık' },
          { node: 'Dexie.js (IndexedDB)', label: null }
        ]
      }
    ],
    experience: [
      {
        role: 'Junior RPA Developer',
        company: 'Kora Analitik',
        date: 'Eyl 2023 – Eki 2024',
        // TODO(user): Bağlam cümlesi için: (a) bu iş neden/kim için yapıldı, (b) sonuçta ne değişti, (c) en zor kısım neydi?
        context:
          'Müşteri bilgisayarlarına VPN ile uzaktan bağlanarak Power Automate ve Power Apps üzerinde süreç otomasyonu, hata giderme ve ekip içi web/API geliştirme görevleri üstlendim.',
        bullets: [
          '<strong>6</strong> işletme için <strong>12</strong> zamanlanmış Power Automate iş akışı kurdum; ayrılan bir iş arkadaşımdan <strong>3</strong> ek iş akışının bakımını devraldım.',
          'Mevcut bir Power Apps uygulamasındaki hataları müşteriyle doğrudan konuşarak düzelttim; .NET tabanlı bir sitenin vanilla JS/HTML/CSS ön yüzüne katkı verdim.',
          '<strong>4</strong> kişilik ekiple Python/FastAPI (SQLite) projesini birlikte geliştirdim; Mayıs 2024\'te <strong>23</strong> stajyere haftalık görevler atayıp eğitim verdim.'
        ]
      },
      {
        role: 'Stajyer',
        company: 'Kora Analitik',
        date: 'May 2023 (1 ay)',
        context:
          'Haftalık Power Automate RPA ödevlerinin tamamını gerçekçi örnek verilerle eksiksiz tamamladım.',
        bullets: []
      },
      {
        role: 'Junior Full Stack Developer',
        company: 'Kodar Bilişim',
        date: 'Tem 2018 – Oca 2020',
        // TODO(user): Bağlam cümlesi için: (a) bu iş neden/kim için yapıldı, (b) sonuçta ne değişti, (c) en zor kısım neydi?
        bullets: [
          'Turistik bir tesis için C# ile barkod tabanlı bir biletleme arayüzü geliştirdim; arka plan silme API\'si ve AJAX ile ana siteyle iletişimini kurdum.',
          'Bir belediye kuruluşunun web sitesi için, kimlik doğrulama API\'si dahil, PHP ile arka uç form doğrulaması yazdım.',
          'Eski bir siteyi Angular, HTML, CSS ve JavaScript ile iyileştirdim; MySQL sorguları yazdım.'
        ]
      },
      {
        role: 'Stajyer',
        company: 'Kodar Bilişim',
        date: 'Eyl 2017 – Haz 2018 (haftada 3 gün)',
        // TODO(user): Bağlam cümlesi için: (a) bu iş neden/kim için yapıldı, (b) sonuçta ne değişti, (c) en zor kısım neydi?
        context:
          'Haftada 3 gün katıldığım stajda önce manuel ürün testleri yaptım, ardından kod incelemesi (code review) eşliğinde web geliştirme görevleri aldım.',
        bullets: [
          '<strong>2</strong> ürünü (POS sistemi ve müşteri sadakat platformu) manuel olarak test ettim.',
          'Bootstrap formları, AJAX istekleri ve CodeIgniter kodları yazdım; onaylanana kadar kod incelemesiyle düzelttim.',
          'Staj bitirme projesi olarak kullanıcı girişi, kategoriler ve şehir bazlı yazılar içeren bir blog uygulaması geliştirdim.'
        ]
      }
    ],
    education: [
      {
        school: 'Fatih Sultan Mehmet Vakıf Üniversitesi',
        degree: 'İşletme (İngilizce), Lisans',
        date: '2024 – devam ediyor'
      },
      {
        school: 'Ataşehir Adıgüzel Meslek Yüksekokulu',
        degree: 'Bilgisayar Programcılığı, Önlisans',
        date: '2020 – 2023',
        detail: 'Not ortalaması: 3,9/4,0 ile mezun'
      }
    ],
    certification: 'Udemy – JavaScript ES6+ with Node.js, Express, Angular (18 saatlik kurs), 2019',
    skills: [
      {
        group: 'Programlama',
        items: ['JavaScript', 'TypeScript', 'Python', 'PHP', 'C#']
      },
      {
        group: 'Web ve Backend',
        items: [
          'HTML', 'CSS', 'Bootstrap', 'AJAX', 'React', 'Next.js', 'Angular',
          'Vue / Nuxt 3', 'Tailwind CSS', 'Node.js / Express', 'FastAPI',
          'SQLAlchemy', 'CodeIgniter'
        ]
      },
      {
        group: 'Mobil & Veritabanları',
        items: ['React Native', 'MySQL', 'SQLite', 'PostgreSQL (temel)', 'IndexedDB (Dexie.js)']
      },
      {
        group: 'Araçlar',
        items: [
          'Git', 'GitHub', 'GitKraken', 'Fork', 'VS Code', 'Visual Studio',
          'Power Automate', 'Power Apps', 'Excel', 'Word'
        ]
      },
      {
        group: 'Yabancı Diller',
        items: ['Türkçe (ana dil)', 'İngilizce (Upper-Intermediate, üniversite hazırlık programı)']
      }
    ],
    approach: [
      {
        title: 'Mevcut kodu okuyup üzerine inşa etmek',
        desc: 'Kora Analitik\'te devraldığım 3 iş akışı, düzelttiğim mevcut Power Apps uygulaması ve Kodar Bilişim\'de Angular ile iyileştirdiğim eski site sayesinde var olan yapılara hızlıca uyum sağlıyorum.'
      },
      {
        title: 'Sade ve sunucuya bağımlı olmayan mimari',
        desc: 'Expense Tracker\'da internet kesilse bile çalışması için cihaz içi SQLite\'ı merkeze aldım ve sunucuyu yalnızca senkronizasyona bıraktım; LexiLearn\'ü ise sunucu gerektirmeden tarayıcıda kalıcı çalışacak şekilde kurguladım.'
      },
      {
        title: 'Ekip ve müşteriyle iletişim',
        desc: 'Müşteriyle doğrudan iletişim kurarak hata çözdüm, 4 kişilik ekipte ortak kod yazdım, 23 stajyere görev atadım ve kod incelemeleriyle (code review) teslimatları iyileştirdim.'
      },
      {
        title: 'Sürüm kontrolü, belgeleme ve bilinçli AI kullanımı',
        desc: 'Git, GitKraken ve Fork ile düzenli sürüm takibi yapar, kişisel projelerimde kurulum adımlarını README\'lerde belgelerim. AI araçlarını kopyala-yapıştır için değil, alternatifleri karşılaştırmak ve hata ayıklamak için kullanırım.'
      }
    ],
    about: [
      'Yazılım yolculuğum lisede Bilişim Teknolojileri alanında başladı; ardından Bilgisayar Programcılığı önlisansını tamamladım. Kodar Bilişim ve Kora Analitik\'te junior geliştirici olarak 2,5 yılı aşkın tam zamanlı deneyim edindim; ayrıca bu iki şirkette staj yaptım.',
      'Şu anda Fatih Sultan Mehmet Vakıf Üniversitesi\'nde İşletme (İngilizce) lisans programına devam ediyorum. Hedefim teknik altyapımı işletme ve ürün bakışıyla birleştirerek uzaktan bir yazılım geliştirme stajında değer üretmek.',
      'Kod dışındaki zamanlarımda satranç oynuyor, yapay zeka alanındaki güncel gelişmeleri takip edip bunları küçük uygulamalara dönüştürmeye çalışıyorum.'
    ],
    email: 'emreyunusavcii@gmail.com',
    githubUrl: 'https://github.com/Yunus-Emre-Avci',
    linkedinUrl: 'https://www.linkedin.com/in/yunus-emre-avc%C4%B1/'
  },
  en: {
    meta: {
      title: 'Yunus Emre Avcı — Software Intern Candidate · Business + Software',
      description:
        'Business Administration student and junior full-stack developer with 2.5+ years of full-time experience and two technology internships. JavaScript, Python, SQL, and Node.js.'
    },
    ui: {
      skipLink: 'Skip to content',
      brandAria: 'Yunus Emre Avcı Home',
      navAria: 'Main navigation',
      langToggleLabel: 'TR',
      langToggleHref: '/',
      langToggleAria: 'Dili Türkçeye çevir',
      themeDark: 'Dark',
      themeLight: 'Light',
      themeToggleAria: 'Toggle theme',
      menuLabel: 'Menu',
      headerMeta: 'Turkey · Open to remote internships',
      nav: {
        projects: 'Projects',
        experience: 'Experience',
        skills: 'Skills',
        approach: 'Approach',
        about: 'About',
        contact: 'Contact'
      },
      hero: {
        eyebrow: 'Software Intern Candidate · Business + Software',
        statusBadge: 'Open to remote internships',
        title: 'Yunus Emre Avcı',
        lead: 'Business Administration student and junior full-stack developer who understands business processes and user needs—turning them into working products with JavaScript, Python, and SQL.',
        ctaProjects: 'Selected Projects',
        ctaCv: 'Download CV (PDF)',
        cvHref: '/cv/Yunus-Emre-Avci-CV-EN.pdf',
        ctaContact: 'Contact',
        metaEduLabel: 'Education',
        metaEduVal: 'FSMVU · Business Admin (English) · Assoc.: Computer Programming (3.9/4.0)',
        metaExpLabel: 'Experience',
        metaExpVal: 'Kora Analitik (RPA) · Kodar Bilişim (Full-Stack)',
        metaLocLabel: 'Location & Preference',
        metaLocVal: 'Turkey · Open to remote internships',
        metaLinksLabel: 'Links',
        emailText: 'Email'
      },
      sections: {
        projectsTitle: 'Selected Projects',
        projectsSub: 'Three examples of products I built: the problem, technical structure, and my direct contribution.',
        experienceTitle: 'Experience & Education',
        experienceSub: '2.5+ years of full-time experience and two technology internships.',
        expSubheading: 'Work Experience',
        eduSubheading: 'Education',
        certSubheading: 'Certification',
        skillsTitle: 'Skills',
        skillsSub: 'Languages, frameworks, and tools used across my projects and work experience.',
        approachTitle: 'How I Work',
        approachSub: 'Four core engineering habits grounded in my work experience and projects.',
        aboutTitle: 'About Me',
        contactTitle: 'Contact',
        contactLead: 'Available for remote software development internships in Turkey. Email is the fastest way to reach me.',
        contactCvLabel: 'Resume (EN)',
        contactCvText: 'Yunus-Emre-Avci-CV-EN.pdf ↓'
      },
      labels: {
        problem: 'Problem',
        solution: 'What the Product Does',
        contribution: 'My Contribution',
        result: 'Outcome / Learned',
        diagram: 'Architecture Flow',
        github: 'GitHub Repo ↗',
        live: 'Live Demo ↗'
      },
      footerNote: 'Built with Astro; outputs plain HTML and CSS.'
    },
    projects: [
      {
        id: 'expense-tracker',
        title: 'Offline-First Expense Tracker',
        role: 'Mobile & Backend Developer',
        status: 'Source code only',
        image: '/projects/expense-tracker-1.webp',
        placeholder: '/projects/expense-tracker.svg',
        imageFit: 'contain',
        imageAlt: 'Offline-First Expense Tracker two mobile screens in phone frame',
        problem:
          'Inability to log personal expenses reliably without internet access while keeping device data consistent.',
        solution:
          'A mobile finance app that runs offline using on-device SQLite and syncs with an Express REST API once connectivity returns.',
        contribution:
          'Designed the SQLite schema, implemented offline CRUD operations, and wrote the Node.js/Express synchronization endpoints.',
        result:
          'Delivered a working offline-ready expense flow on mobile and learned how to handle data conflicts between local and remote stores.',
        tech: ['React Native', 'SQLite', 'Node.js', 'Express', 'REST API'],
        github: 'https://github.com/Yunus-Emre-Avci/expense-tracker',
        live: null,
        flowSteps: [
          { node: 'React Native UI', label: 'local write' },
          { node: 'Local SQLite', label: 'sync' },
          { node: 'Express REST API', label: null }
        ]
      },
      {
        id: 'nobetci-eczane',
        title: 'On-Duty Pharmacy Finder (Istanbul)',
        role: 'Fullstack Developer',
        status: 'Source code only',
        image: '/projects/nobetci-eczane.webp',
        placeholder: '/projects/nobetci-eczane.svg',
        imageAlt: 'On-Duty Pharmacy Finder desktop list view with district filter',
        problem:
          'Need for a clutter-free interface to look up active on-duty pharmacies across Istanbul districts.',
        solution:
          'A fullstack web app that collects district-level pharmacy data via scraping, stores it in PostgreSQL, and serves it through a Nuxt 3 UI.',
        contribution:
          'Built the BeautifulSoup4 scraping pipeline, FastAPI + Async SQLAlchemy models, and the Nuxt 3 + Pinia district filtering frontend.',
        result:
          'Established a modular Python/Vue stack and learned how to manage async database sessions and external data source dependencies.',
        note: 'Data source: eczaneler.gen.tr (scraped from public on-duty pharmacy pages for educational/portfolio use).',
        tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Nuxt 3', 'Tailwind CSS'],
        github: 'https://github.com/Yunus-Emre-Avci/Nobetci-Eczane-Bulma',
        live: null,
        flowSteps: [
          { node: 'eczaneler.gen.tr (BS4)', label: 'scraping' },
          { node: 'FastAPI + PostgreSQL', label: 'REST API' },
          { node: 'Nuxt 3 + Pinia', label: null }
        ]
      },
      {
        id: 'lexilearn',
        title: 'LexiLearn (Vocabulary App)',
        role: 'Frontend Developer',
        status: 'Live',
        image: '/projects/lexilearn.webp',
        placeholder: '/projects/lexilearn.svg',
        imageAlt: 'LexiLearn vocabulary cards and progress chart screen',
        problem:
          'Lack of a distraction-free study tool for B1/B2 English learners that tracks progress and persists data locally.',
        solution:
          'A zero-backend web app that stores vocabulary progress in the browser and tracks study metrics with charts and quizzes.',
        contribution:
          'Coded the React 19 + TypeScript component architecture, Zustand store, Dexie.js (IndexedDB) persistence layer, and Recharts views.',
        result:
          'Launched live on Netlify with zero server cost; strengthened my understanding of client-side persistent state.',
        tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'Dexie.js'],
        github: 'https://github.com/Yunus-Emre-Avci/kelime-sitesi',
        live: 'https://kelime-ogrenme.netlify.app/',
        flowSteps: [
          { node: 'React 19 + TS', label: 'state' },
          { node: 'Zustand Store', label: 'persistence' },
          { node: 'Dexie.js (IndexedDB)', label: null }
        ]
      }
    ],
    experience: [
      {
        role: 'Junior RPA Developer',
        company: 'Kora Analitik',
        date: 'Sep 2023 – Oct 2024',
        // TODO(user): Context: (a) why/for whom was this built, (b) what changed as a result, (c) what was the hardest part?
        context:
          'Worked remotely via VPN on client computers to build Power Automate and Power Apps automations, troubleshoot existing workflows, and contribute to team web/API projects.',
        bullets: [
          'Built <strong>12</strong> scheduled Power Automate workflows for <strong>6</strong> businesses and took over maintenance of <strong>3</strong> more from a departing colleague.',
          'Fixed bugs in an existing Power Apps app through direct client communication and contributed to the vanilla JS/HTML/CSS front end of a .NET-based site.',
          'Co-developed a Python/FastAPI (SQLite) project in a team of <strong>4</strong> and trained/assigned weekly tasks to <strong>23</strong> interns in May 2024.'
        ]
      },
      {
        role: 'Intern',
        company: 'Kora Analitik',
        date: 'May 2023 (1 month)',
        context:
          'Completed every weekly Power Automate RPA assignment using realistic sample data.',
        bullets: []
      },
      {
        role: 'Junior Full Stack Developer',
        company: 'Kodar Bilişim',
        date: 'Jul 2018 – Jan 2020',
        // TODO(user): Context: (a) why/for whom was this built, (b) what changed as a result, (c) what was the hardest part?
        bullets: [
          'Developed a C# barcode-based ticketing interface for a tourist site, using a background-removal API and AJAX to communicate with the main website.',
          'Built PHP backend form validation, including an identity-verification API, for a municipal organisation website.',
          'Improved a legacy site with Angular, HTML, CSS and JavaScript and wrote SQL queries in MySQL.'
        ]
      },
      {
        role: 'Intern',
        company: 'Kodar Bilişim',
        date: 'Sep 2017 – Jun 2018 (3 days/week)',
        // TODO(user): Context: (a) why/for whom was this built, (b) what changed as a result, (c) what was the hardest part?
        context:
          'Joined 3 days a week, starting with manual product testing before moving into web development tasks reviewed through code review.',
        bullets: [
          'Tested <strong>2</strong> products manually (a POS system and a customer-loyalty platform).',
          'Built Bootstrap forms, AJAX requests, and CodeIgniter code, revising it through code review until approved.',
          'Built a blog application (user login, categories, city-based posts) as the internship capstone project.'
        ]
      }
    ],
    education: [
      {
        school: 'Fatih Sultan Mehmet Vakıf University',
        degree: 'BA Business Administration (English)',
        date: '2024 – present'
      },
      {
        school: 'Ataşehir Adıgüzel Vocational School',
        degree: 'Associate Degree, Computer Programming',
        date: '2020 – 2023',
        detail: 'Graduated with GPA 3.9/4.0'
      }
    ],
    certification: 'Udemy – JavaScript ES6+ with Node.js, Express, Angular (18-hour course), 2019',
    skills: [
      {
        group: 'Programming',
        items: ['JavaScript', 'TypeScript', 'Python', 'PHP', 'C#']
      },
      {
        group: 'Web & Backend',
        items: [
          'HTML', 'CSS', 'Bootstrap', 'AJAX', 'React', 'Next.js', 'Angular',
          'Vue / Nuxt 3', 'Tailwind CSS', 'Node.js / Express', 'FastAPI',
          'SQLAlchemy', 'CodeIgniter'
        ]
      },
      {
        group: 'Mobile & Databases',
        items: ['React Native', 'MySQL', 'SQLite', 'PostgreSQL (basic)', 'IndexedDB (Dexie.js)']
      },
      {
        group: 'Tools',
        items: [
          'Git', 'GitHub', 'GitKraken', 'Fork', 'VS Code', 'Visual Studio',
          'Power Automate', 'Power Apps', 'Excel', 'Word'
        ]
      },
      {
        group: 'Spoken Languages',
        items: ['Turkish (native)', 'English (Upper-Intermediate, university preparatory programme)']
      }
    ],
    approach: [
      {
        title: 'Reading and building on existing codebases',
        desc: 'Taking over 3 workflows and fixing an existing Power Apps app at Kora Analitik, plus improving a legacy Angular site at Kodar Bilişim, taught me to adapt quickly to established architectures.'
      },
      {
        title: 'Simple, low-dependency architecture',
        desc: 'In Expense Tracker, I centered the app on on-device SQLite so it keeps working offline and left the server for sync only; LexiLearn runs without a backend using browser persistence.'
      },
      {
        title: 'Team & client communication',
        desc: 'I resolved bugs directly with clients, co-developed in a 4-person team, mentored 23 interns with weekly tasks, and iterated through code reviews.'
      },
      {
        title: 'Version control, documentation & intentional AI use',
        desc: 'I use Git, GitKraken, and Fork for clean version history and document setup steps in READMEs. I use AI tools to compare approaches and debug faster—not for blind copy-pasting.'
      }
    ],
    about: [
      'My software journey started in high school in Information Technologies; I then completed an associate degree in Computer Programming. I gained 2.5+ years of full-time experience as a junior developer at Kodar Bilişim and Kora Analitik, and also interned at both companies.',
      'I am currently pursuing a BA in Business Administration (English) at Fatih Sultan Mehmet Vakıf University, aiming to combine my technical background with business and product thinking in a remote software internship.',
      'Outside of coding, I play chess and follow developments in AI, trying to turn new ideas into small practical applications.'
    ],
    email: 'emreyunusavcii@gmail.com',
    githubUrl: 'https://github.com/Yunus-Emre-Avci',
    linkedinUrl: 'https://www.linkedin.com/in/yunus-emre-avc%C4%B1/'
  }
};
