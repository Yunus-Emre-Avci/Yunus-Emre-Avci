/**
 * Portfolio İçerik Dosyası (TR / EN)
 * Metinleri, projeleri veya deneyimleri koda dokunmadan buradan güncelleyebilirsiniz.
 */
window.PORTFOLIO_CONTENT = {
  tr: {
    meta: {
      title: "Yunus Emre Avcı — İşletme & Yazılım Geliştirici",
      description:
        "Yunus Emre Avcı — İşletme 2. sınıf öğrencisi, Bilgisayar Programcılığı mezunu, Junior Fullstack & RPA deneyimli yazılım stajyeri adayı."
    },
    ui: {
      skipLink: "İçeriğe atla",
      headerMeta: "Türkiye · Uzaktan staja açık",
      navProjects: "Projeler",
      navSkills: "Yetenekler",
      navBusiness: "İş Bakışı",
      navAbout: "Hakkımda",
      navContact: "İletişim",
      themeDark: "Koyu",
      themeLight: "Açık",
      heroEyebrow: "Junior-Yeni Başlayan · İşletme + Yazılım",
      heroTitle: "Yunus Emre Avcı",
      heroLead:
        "İş süreçlerini, maliyeti ve kullanıcı ihtiyacını anlayan; bunu JavaScript, SQL ve Python ile çalışan ürünlere dönüştüren İşletme 2. sınıf öğrencisi.",
      heroCtaProjects: "Seçilmiş Projeler",
      heroCtaCv: "CV İndir (PDF)",
      metaEduLabel: "Eğitim",
      metaEduVal: "FSMVÜ · İşletme (2. Sınıf) · Önlisans: Bilgisayar Programcılığı",
      metaExpLabel: "Deneyim",
      metaExpVal: "Kodar Bilişim (Fullstack) · Kora Analitik (RPA)",
      metaLocLabel: "Konum & Tercih",
      metaLocVal: "Türkiye · Uzaktan staja açık",
      metaLinksLabel: "Bağlantılar",
      emailLinkText: "E-posta",
      projectsTitle: "Seçilmiş Projeler",
      projectsSub: "Üzerinde çalıştığım ürünlerden üç örnek: çözülen sorun, teknik yapı ve benim katkım.",
      skillsTitle: "Teknik Yetkinlikler",
      skillsSub: "Projelerimde ve iş deneyimlerimde kullandığım diller, çerçeveler ve araçlar.",
      businessTitle: "İşletme Bakışının Koda Katkısı",
      businessSub: "Teknik kararları ürün maliyeti, süreç verimliliği ve kullanıcı ihtiyacıyla birleştirmek.",
      workflowTitle: "Nasıl Çalışırım",
      workflowSub: "Kod kalitesi, sürüm kontrolü ve ekip içi iletişim alışkanlıklarım.",
      aboutTitle: "Hakkımda",
      eduHeading: "Eğitim",
      expHeading: "Geçmiş İş Deneyimi",
      contactTitle: "İletişim",
      contactLead:
        "Türkiye içi uzaktan yazılım geliştirme stajı için görüşmeye hazırım. En hızlı dönüş için e-posta gönderebilirsiniz.",
      contactCta: "yunusemre.avci@stu.fsm.edu.tr",
      contactCvLabel: "Özgeçmiş",
      contactCvLink: "Yunus-Emre-Avci-CV.pdf ↓",
      footerNote: "Sade HTML, CSS ve Vanilla JS ile geliştirildi.",
      labels: {
        problem: "Problem",
        solution: "Yaptığım Şey",
        contribution: "Benim Katkım",
        result: "Sonuç / Öğrendiğim",
        diagram: "Mimari Akış",
        github: "GitHub Deposu ↗",
        live: "Canlı Önizleme ↗"
      }
    },
    projects: [
      {
        id: "expense-tracker",
        title: "Offline-First Expense Tracker",
        role: "Mobil & Backend Geliştirici",
        problem:
          "İnternet bağlantısının kesildiği durumlarda kişisel harcama kaydı yapılamaması ve verilerin cihazda tutarlı kalamaması.",
        solution:
          "Cihaz içi SQLite veritabanı ile çevrimdışı çalışan, bağlantı geldiğinde Express REST API üzerinden sunucuyla eşleşen bir mobil finans uygulaması.",
        contribution:
          "SQLite tablo şemasını, çevrimdışı CRUD işlemlerini ve Node.js/Express senkronizasyon uç noktalarını uçtan uca yazdım.",
        result:
          "Telefonda internet olmadan çalışan bir harcama takip akışı elde edildi; yerel depolama ile uzak sunucu arasındaki veri çakışmalarını yönetmeyi öğrendim.",
        tech: ["React Native", "SQLite", "Node.js", "Express", "REST API"],
        github: "https://github.com/Yunus-Emre-Avci/expense-tracker",
        live: null,
        flowSteps: [
          { node: "React Native UI", label: "yerel kayıt" },
          { node: "Yerel SQLite", label: "senkronizasyon" },
          { node: "Express REST API", label: null }
        ]
      },
      {
        id: "nobetci-eczane",
        title: "Nöbetçi Eczane Bulma",
        role: "Fullstack Geliştirici",
        problem:
          "İstanbul ilçelerindeki aktif nöbetçi eczane bilgisine karmaşadan uzak, sade bir arayüzle erişme ihtiyacı.",
        solution:
          "Veri kazıma ile ilçe bazlı nöbetçi eczane verilerini toplayıp PostgreSQL'de saklayan ve Nuxt 3 arayüzüyle sunan tam yığın web uygulaması.",
        contribution:
          "BeautifulSoup4 veri kazıma hattını, FastAPI + Async SQLAlchemy veritabanı modellerini ve Nuxt 3 + Pinia ilçe filtreleme arayüzünü geliştirdim.",
        result:
          "Modüler bir Python/Vue tam yığın yapısı kuruldu; asenkron veritabanı oturumlarını ve dış kaynak bağımlılıklarını yönetmeyi öğrendim.",
        note: "Veri kaynağı: eczaneler.gen.tr (kamuya açık nöbetçi eczane sayfalarından eğitim/portföy amaçlı scraping).",
        tech: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Nuxt 3", "Tailwind CSS"],
        github: "https://github.com/Yunus-Emre-Avci/Nobetci-Eczane-Bulma",
        live: null,
        flowSteps: [
          { node: "eczaneler.gen.tr (BS4)", label: "scraping" },
          { node: "FastAPI + PostgreSQL", label: "REST API" },
          { node: "Nuxt 3 + Pinia", label: null }
        ]
      },
      {
        id: "lexilearn",
        title: "LexiLearn (Kelime Öğrenme)",
        role: "Frontend Geliştirici",
        problem:
          "B1/B2 seviyesindeki İngilizce öğrenenler için ilerlemeyi ölçen ve tarayıcıda kalıcı veri tutan sade bir çalışma aracı eksikliği.",
        solution:
          "Sunucu gerektirmeden tarayıcıda kalıcı veri saklayan, kart ve test modülleriyle kelime tekrarını takip eden bir web uygulaması.",
        contribution:
          "React 19 + TypeScript bileşen mimarisini, Zustand durum yönetimini, Dexie.js (IndexedDB) veri katmanını ve Recharts grafiklerini kodladım.",
        result:
          "Netlify üzerinde yayında olan, sıfır sunucu maliyetli bir öğrenme aracı ortaya çıktı; istemci tarafı kalıcı depolama tasarımını pekiştirdim.",
        tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "Dexie.js"],
        github: "https://github.com/Yunus-Emre-Avci/kelime-sitesi",
        live: "https://kelime-ogrenme.netlify.app/",
        flowSteps: [
          { node: "React 19 + TS", label: "durum" },
          { node: "Zustand Store", label: "kalıcılık" },
          { node: "Dexie.js (IndexedDB)", label: null }
        ]
      }
    ],
    skills: [
      {
        group: "Günlük Kullandığım",
        items: ["JavaScript", "HTML5 & CSS3", "Git & GitHub", "SQL (PostgreSQL / MySQL)", "Python"]
      },
      {
        group: "Projede Kullandığım",
        items: [
          "Node.js & Express",
          "React & React Native",
          "TypeScript",
          "Vue / Nuxt 3",
          "FastAPI & SQLAlchemy",
          "SQLite",
          "Tailwind CSS, Zustand & Dexie.js",
          "PHP (CodeIgniter, Laravel)",
          "Microsoft Power Automate"
        ]
      },
      {
        group: "Öğreniyorum / Temel Seviye",
        items: ["C# (.NET)", "Java", "Birim & Entegrasyon Testi", "Docker Temelleri"]
      }
    ],
    business: [
      {
        title: "Maliyet ve Önceliklendirme",
        desc: "Expense Tracker'da sunucu maliyetini sıfırlamak için önce cihaz içi SQLite'ı merkeze aldım; bir özelliği geliştirirken bakım ve altyapı maliyetini baştan hesaplarım."
      },
      {
        title: "Veriyi İş Sorusuna Çevirmek",
        desc: "Kodar Bilişim'deki işletme yazılımlarında SQL sorgularını yalnızca veri çekmek için değil, operasyonel darboğazları ve satış raporlarını görünür kılmak için kullandım."
      },
      {
        title: "Süreç Otomasyonu ve Empati",
        desc: "Kora Analitik'te RPA ile tekrar eden manuel Excel ve veri girişi süreçlerini otomatikleştirerek ekiplerin günlük iş yükünü azalttım."
      }
    ],
    workflow: [
      {
        title: "Mevcut Kodu Analiz Etme",
        desc: "Var olan bir kod tabanını okuyup mimarisini kavradıktan sonra mevcut yapıya uyumlu yeni özellikler eklemeye odaklanırım."
      },
      {
        title: "Git & Sürüm Kontrolü",
        desc: "Kişisel projelerimde ve şirket içi çalışmalarda düzenli commit geçmişi ve dal (branch) yapısıyla ilerlerim."
      },
      {
        title: "Scrum, Jira & Dokümantasyon",
        desc: "Geçmiş iş deneyimlerimde Scrum ve Jira süreçlerinde yer aldım; kurulum adımlarını ve teknik kararları README'lerde açıkça belgelerim."
      },
      {
        title: "Bilinçli AI Kullanımı",
        desc: "Yapay zeka kodlama araçlarını kopyala-yapıştır için değil, alternatif çözümleri karşılaştırmak ve hata ayıklamak için bilinçli kullanırım."
      }
    ],
    about: [
      "Yazılım yolculuğum lisede Bilişim Teknolojileri alanında başladı; ardından Bilgisayar Programcılığı önlisans eğitimini tamamladım ve iki farklı şirkette stajla başlayıp tam zamanlı çalışmaya dönüşen toplam yaklaşık dört yıllık deneyim edindim.",
      "Şu anda Fatih Sultan Mehmet Vakıf Üniversitesi'nde ikinci üniversite olarak İşletme 2. sınıfta okuyorum. Hedefim teknik altyapımı işletme ve ürün bakışıyla birleştirerek uzaktan yazılım geliştirme stajında değer üretmek.",
      "Kod dışındaki zamanlarımda satranç oynuyor, yapay zeka alanındaki güncel gelişmeleri takip edip bunları küçük uygulamalara dönüştürmeye çalışıyorum."
    ],
    education: [
      {
        school: "Fatih Sultan Mehmet Vakıf Üniversitesi — İşletme (Lisans)",
        date: "Devam ediyor (2. Sınıf)",
        desc: "İkinci üniversite kapsamında işletme, finans ve süreç yönetimi eğitimi."
      },
      {
        school: "Ataşehir Adıgüzel Meslek Yüksekokulu — Bilgisayar Programcılığı (Önlisans)",
        date: "2019 – 2022",
        desc: "1 dönem hazırlık dahil 3 yıllık program. Son yarım dönemdeki zorunlu staj Kora Analitik'te tamamlandı."
      },
      {
        school: "Yakacık Anadolu Meslek Lisesi — Bilişim Teknolojileri Alanı",
        date: "Mezuniyet: 2018",
        desc: "Son sınıftaki 1 yıllık zorunlu staj Kodar Bilişim'de tamamlandı."
      }
    ],
    experience: [
      {
        role: "Junior RPA Developer — Kora Analitik",
        date: "2022 – 2024",
        desc: "MYO son dönem zorunlu stajıyla başlayıp tam zamanlı devam ettim. Microsoft Power Automate, Power Platform, Excel ve Python ile şirketlere özel iş akışı otomasyonları geliştirdim."
      },
      {
        role: "Junior Fullstack Developer — Kodar Bilişim",
        date: "2017 – 2019",
        desc: "2017–2018'de lise zorunlu stajyeri, mezuniyet sonrası 2018–2019'da tam zamanlı olarak HTML, CSS, JavaScript, PHP, C#, MySQL ve Python ile işletme yazılımları geliştirdim."
      }
    ]
  },
  en: {
    meta: {
      title: "Yunus Emre Avcı — Business & Software Developer",
      description:
        "Yunus Emre Avcı — Business Administration sophomore, Computer Programming graduate, Junior Fullstack & RPA experienced software intern candidate."
    },
    ui: {
      skipLink: "Skip to content",
      headerMeta: "Turkey · Open to remote internship",
      navProjects: "Projects",
      navSkills: "Skills",
      navBusiness: "Business Lens",
      navAbout: "About",
      navContact: "Contact",
      themeDark: "Dark",
      themeLight: "Light",
      heroEyebrow: "Junior-Entry · Business + Software",
      heroTitle: "Yunus Emre Avcı",
      heroLead:
        "Business Administration sophomore who understands operations, cost, and user needs—translating them into working software with JavaScript, SQL, and Python.",
      heroCtaProjects: "Selected Projects",
      heroCtaCv: "Download CV (PDF)",
      metaEduLabel: "Education",
      metaEduVal: "FSMVU · Business Admin (2nd Year) · Assoc.: Computer Programming",
      metaExpLabel: "Experience",
      metaExpVal: "Kodar Bilişim (Fullstack) · Kora Analitik (RPA)",
      metaLocLabel: "Location & Preference",
      metaLocVal: "Turkey · Open to remote internship",
      metaLinksLabel: "Links",
      emailLinkText: "Email",
      projectsTitle: "Selected Projects",
      projectsSub: "Three examples of products I built: the problem, technical structure, and my direct contribution.",
      skillsTitle: "Technical Skills",
      skillsSub: "Languages, frameworks, and tools used across my projects and work experience.",
      businessTitle: "How Business Thinking Improves My Code",
      businessSub: "Connecting technical decisions with product cost, process efficiency, and user needs.",
      workflowTitle: "How I Work",
      workflowSub: "Code quality, version control, and team communication habits.",
      aboutTitle: "About Me",
      eduHeading: "Education",
      expHeading: "Work Experience",
      contactTitle: "Contact",
      contactLead:
        "Available for remote software development internships in Turkey. Email is the fastest way to reach me.",
      contactCta: "yunusemre.avci@stu.fsm.edu.tr",
      contactCvLabel: "Resume",
      contactCvLink: "Yunus-Emre-Avci-CV.pdf ↓",
      footerNote: "Built with plain HTML, CSS, and Vanilla JS.",
      labels: {
        problem: "Problem",
        solution: "What the Product Does",
        contribution: "My Contribution",
        result: "Outcome / Learned",
        diagram: "Architecture Flow",
        github: "GitHub Repo ↗",
        live: "Live Demo ↗"
      }
    },
    projects: [
      {
        id: "expense-tracker",
        title: "Offline-First Expense Tracker",
        role: "Mobile & Backend Developer",
        problem:
          "Inability to log personal expenses reliably without internet access while keeping device data consistent.",
        solution:
          "A mobile finance app that runs offline using on-device SQLite and syncs with an Express REST API once connectivity returns.",
        contribution:
          "Designed the SQLite schema, implemented offline CRUD operations, and wrote the Node.js/Express synchronization endpoints.",
        result:
          "Delivered a working offline-ready expense flow on mobile and learned how to handle data conflicts between local and remote stores.",
        tech: ["React Native", "SQLite", "Node.js", "Express", "REST API"],
        github: "https://github.com/Yunus-Emre-Avci/expense-tracker",
        live: null,
        flowSteps: [
          { node: "React Native UI", label: "local write" },
          { node: "Local SQLite", label: "sync" },
          { node: "Express REST API", label: null }
        ]
      },
      {
        id: "nobetci-eczane",
        title: "On-Duty Pharmacy Finder (Istanbul)",
        role: "Fullstack Developer",
        problem:
          "Need for a clutter-free interface to look up active on-duty pharmacies across Istanbul districts.",
        solution:
          "A fullstack web app that collects district-level pharmacy data via scraping, stores it in PostgreSQL, and serves it through a Nuxt 3 UI.",
        contribution:
          "Built the BeautifulSoup4 scraping pipeline, FastAPI + Async SQLAlchemy models, and the Nuxt 3 + Pinia district filtering frontend.",
        result:
          "Established a modular Python/Vue stack and learned how to manage async database sessions and external data source dependencies.",
        note: "Data source: eczaneler.gen.tr (scraped from public on-duty pharmacy pages for educational/portfolio use).",
        tech: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Nuxt 3", "Tailwind CSS"],
        github: "https://github.com/Yunus-Emre-Avci/Nobetci-Eczane-Bulma",
        live: null,
        flowSteps: [
          { node: "eczaneler.gen.tr (BS4)", label: "scraping" },
          { node: "FastAPI + PostgreSQL", label: "REST API" },
          { node: "Nuxt 3 + Pinia", label: null }
        ]
      },
      {
        id: "lexilearn",
        title: "LexiLearn (Vocabulary App)",
        role: "Frontend Developer",
        problem:
          "Lack of a distraction-free study tool for B1/B2 English learners that tracks progress and persists data locally.",
        solution:
          "A zero-backend web app that stores vocabulary progress in the browser and tracks study metrics with charts and quizzes.",
        contribution:
          "Coded the React 19 + TypeScript component architecture, Zustand store, Dexie.js (IndexedDB) persistence layer, and Recharts views.",
        result:
          "Launched live on Netlify with zero server cost; strengthened my understanding of client-side persistent state.",
        tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "Dexie.js"],
        github: "https://github.com/Yunus-Emre-Avci/kelime-sitesi",
        live: "https://kelime-ogrenme.netlify.app/",
        flowSteps: [
          { node: "React 19 + TS", label: "state" },
          { node: "Zustand Store", label: "persistence" },
          { node: "Dexie.js (IndexedDB)", label: null }
        ]
      }
    ],
    skills: [
      {
        group: "Daily Use",
        items: ["JavaScript", "HTML5 & CSS3", "Git & GitHub", "SQL (PostgreSQL / MySQL)", "Python"]
      },
      {
        group: "Used in Projects",
        items: [
          "Node.js & Express",
          "React & React Native",
          "TypeScript",
          "Vue / Nuxt 3",
          "FastAPI & SQLAlchemy",
          "SQLite",
          "Tailwind CSS, Zustand & Dexie.js",
          "PHP (CodeIgniter, Laravel)",
          "Microsoft Power Automate"
        ]
      },
      {
        group: "Learning / Fundamentals",
        items: ["C# (.NET)", "Java", "Unit & Integration Testing", "Docker Basics"]
      }
    ],
    business: [
      {
        title: "Cost & Prioritization",
        desc: "In Expense Tracker, I prioritized on-device SQLite to keep server costs at zero—I always weigh maintenance and infrastructure cost when designing features."
      },
      {
        title: "Turning Data into Business Answers",
        desc: "In business software projects at Kodar Bilişim, I wrote SQL queries not just to fetch records, but to surface operational bottlenecks and sales reports."
      },
      {
        title: "Process Automation & Empathy",
        desc: "At Kora Analitik, I automated repetitive manual Excel and data-entry workflows with RPA, reducing daily operational workload."
      }
    ],
    workflow: [
      {
        title: "Analyzing Existing Codebases",
        desc: "I focus on reading an existing codebase, understanding its architecture, and shipping new features that fit the established patterns."
      },
      {
        title: "Git & Version Control",
        desc: "I maintain clean commit histories and branch workflows across both personal projects and company repositories."
      },
      {
        title: "Scrum, Jira & Documentation",
        desc: "I have worked with Scrum and Jira in past roles, and I document setup steps and technical decisions clearly in READMEs."
      },
      {
        title: "Intentional AI Use",
        desc: "I use AI coding tools thoughtfully to compare approaches and debug faster—never for blind copy-pasting."
      }
    ],
    about: [
      "My software journey started in vocational high school in Information Technologies, continued with an associate degree in Computer Programming, and grew through roughly four years of combined experience across two companies—starting as an intern at both.",
      "I am currently a second-year Business Administration student at Fatih Sultan Mehmet Vakıf University, aiming to combine my technical background with business thinking in a remote software internship.",
      "Outside of coding, I play chess and follow developments in AI, trying to turn new ideas into small practical applications."
    ],
    education: [
      {
        school: "Fatih Sultan Mehmet Vakıf Üniversitesi — Business Administration (B.A.)",
        date: "Ongoing (2nd Year)",
        desc: "Second degree focusing on business operations, finance, and management."
      },
      {
        school: "Ataşehir Adıgüzel Vocational School — Computer Programming (Associate)",
        date: "2019 – 2022",
        desc: "3-year program including 1 prep semester. Final-semester mandatory internship completed at Kora Analitik."
      },
      {
        school: "Yakacık Vocational High School — Information Technologies",
        date: "Graduated: 2018",
        desc: "Completed 1-year mandatory senior internship at Kodar Bilişim."
      }
    ],
    experience: [
      {
        role: "Junior RPA Developer — Kora Analitik",
        date: "2022 – 2024",
        desc: "Started as a final-semester intern and continued full-time. Built custom workflow automations using Microsoft Power Automate, Power Platform, Excel, and Python."
      },
      {
        role: "Junior Fullstack Developer — Kodar Bilişim",
        date: "2017 – 2019",
        desc: "Worked as a high school intern (2017–2018) and full-time developer (2018–2019), building business software with HTML, CSS, JavaScript, PHP, C#, MySQL, and Python."
      }
    ]
  }
};
