(function () {
  const content = window.PORTFOLIO_CONTENT;

  function safeGetStorage(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch {
      return fallback;
    }
  }

  function safeSetStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Depolama erişimi kısıtlıysa sessizce geç
    }
  }

  let currentLang = safeGetStorage("lang", "tr");
  if (!content[currentLang]) currentLang = "tr";

  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const langBtn = document.getElementById("lang-toggle");

  function getInitialTheme() {
    const saved = safeGetStorage("theme", "");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    safeSetStorage("theme", theme);
    const ui = content[currentLang].ui;
    const label = themeBtn.querySelector(".theme-label");
    if (label) {
      label.textContent = theme === "dark" ? ui.themeLight : ui.themeDark;
    }
  }

  function createFlowDiagram(steps) {
    return `
      <div class="flow-diagram" role="img" aria-label="${steps.map((s) => s.node).join(" -> ")}">
        ${steps
          .map(
            (step) => `
          <div class="flow-node">${step.node}</div>
          ${
            step.label
              ? `<div class="flow-arrow"><span class="flow-arrow-icon" aria-hidden="true">↓</span><span>${step.label}</span></div>`
              : ""
          }
        `
          )
          .join("")}
      </div>
    `;
  }

  function render(lang) {
    const data = content[lang];
    root.lang = lang;
    document.title = data.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", data.meta.description);

    langBtn.textContent = lang === "tr" ? "EN" : "TR";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (data.ui[key]) el.textContent = data.ui[key];
    });

    // Projeler
    const projectsEl = document.getElementById("projects-list");
    projectsEl.innerHTML = data.projects
      .map((p) => {
        const l = data.ui.labels;
        return `
          <article class="project-card reveal is-visible">
            <div class="project-visual">
              <div class="project-diagram-label">${l.diagram}</div>
              ${createFlowDiagram(p.flowSteps)}
            </div>
            <div class="project-body">
              <div class="project-header">
                <h3 class="project-title">${p.title}</h3>
                <span class="project-role">${p.role}</span>
              </div>
              <div class="project-details">
                <div class="detail-row">
                  <span class="detail-label">${l.problem}</span>
                  <p class="detail-text">${p.problem}</p>
                </div>
                <div class="detail-row">
                  <span class="detail-label">${l.solution}</span>
                  <p class="detail-text">${p.solution}</p>
                </div>
                <div class="detail-row">
                  <span class="detail-label">${l.contribution}</span>
                  <p class="detail-text">${p.contribution}</p>
                </div>
                <div class="detail-row">
                  <span class="detail-label">${l.result}</span>
                  <p class="detail-text">${p.result}</p>
                </div>
              </div>
              ${p.note ? `<p class="project-note">${p.note}</p>` : ""}
              <ul class="tech-list">
                ${p.tech.map((t) => `<li>${t}</li>`).join("")}
              </ul>
              <div class="project-links">
                <a href="${p.github}" target="_blank" rel="noopener noreferrer">${l.github}</a>
                ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer">${l.live}</a>` : ""}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Yetenekler
    document.getElementById("skills-grid").innerHTML = data.skills
      .map(
        (g) => `
        <div class="skill-group">
          <h3>${g.group}</h3>
          <ul class="skill-items">
            ${g.items.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
      `
      )
      .join("");

    // İş Bakışı (Editoryal Liste)
    document.getElementById("business-list").innerHTML = data.business
      .map(
        (b) => `
        <li class="editorial-item">
          <h3 class="editorial-item-title">${b.title}</h3>
          <p class="editorial-item-desc">${b.desc}</p>
        </li>
      `
      )
      .join("");

    // Nasıl Çalışırım (Editoryal Liste)
    document.getElementById("workflow-list").innerHTML = data.workflow
      .map(
        (w) => `
        <li class="editorial-item">
          <h3 class="editorial-item-title">${w.title}</h3>
          <p class="editorial-item-desc">${w.desc}</p>
        </li>
      `
      )
      .join("");

    // Hakkımda
    document.getElementById("about-paragraphs").innerHTML = data.about
      .map((p) => `<p>${p}</p>`)
      .join("");

    // Eğitim
    document.getElementById("education-list").innerHTML = data.education
      .map(
        (ed) => `
        <li class="exp-item">
          <div class="exp-top">
            <span>${ed.school}</span>
            <span class="exp-date">${ed.date}</span>
          </div>
          <p class="exp-desc">${ed.desc}</p>
        </li>
      `
      )
      .join("");

    // Deneyim
    document.getElementById("experience-list").innerHTML = data.experience
      .map(
        (e) => `
        <li class="exp-item">
          <div class="exp-top">
            <span>${e.role}</span>
            <span class="exp-date">${e.date}</span>
          </div>
          <p class="exp-desc">${e.desc}</p>
        </li>
      `
      )
      .join("");

    applyTheme(root.getAttribute("data-theme") || getInitialTheme());
  }

  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  langBtn.addEventListener("click", () => {
    currentLang = currentLang === "tr" ? "en" : "tr";
    safeSetStorage("lang", currentLang);
    render(currentLang);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  document.getElementById("current-year").textContent = new Date().getFullYear();

  applyTheme(getInitialTheme());
  render(currentLang);
})();
