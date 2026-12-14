/* =========================================================
   LANGUAGE (EN / ES)
   ---------------------------------------------------------
   Fixed texts of both pages live here. In the HTML, any
   element with data-i18n="key" gets the text for that key.
   Project texts live in js/projects.js ({ en, es } objects).
   ========================================================= */

(() => {
  const STRINGS = {
    en: {
      // shared
      "meta.title.index": "Mariana Puigbo — UX/UI & Brand Designer",
      "meta.title.info": "Info — Mariana Puigbo",
      "header.role": "UX/UI &amp; Brand Designer",
      "nav.index": "Portfolio",
      "nav.info": "Info",
      "footer.top": "Back to top ↑",
      "footer.work": "← See work",

      // home
      "hero.intro":
        "Product &amp; brand designer based in Pamplona, Spain. UX/UI with roots in branding and graphic design: digital products and identities that are clear, useful and full of character.",
      "works.title": "Selected Works",
      "filter.all": "All",
      "filter.ux": "UX/UI",
      "filter.branding": "Branding",
      "filter.graphic": "Graphic",

      // project panel
      "p.client": "Client",
      "p.year": "Year",
      "p.discipline": "Discipline",
      "p.role": "Role",
      "p.services": "Skills",
      "p.description": "Description",
      "p.hide": "Hide",
      "p.back": "Back to projects",
      "p.prev": "Previous images",
      "p.nextImg": "Next images",
      "p.next": "Next project",
      "p.view": "View project:",
      "p.options": "Design options",
      "p.scrollHint": "Hover to scroll ↓",
      "p.scrollHintTouch": "Tap to scroll ↓",
      "p.scrollHintBack": "Tap to go back ↑",

      // info
      "info.statement":
        "Digital products, brands, experiences, things you can hold. Design takes many forms, but my goal is always the same: finding the right solution.",
      "info.about": "About",
      "info.bio1":
        "I'm a product designer based in Pamplona, Spain, and a Product Design graduate from the University of Navarra. I started out in branding, packaging and graphic design, and that visual eye still shapes how I think about digital products: every screen is also part of the brand.",
      "info.bio2":
        "Today I'm the UX/UI Digital Brand Designer at Apothékary, a US herbal wellness brand, where I work across UX research, the website redesign, campaigns and Noriko, an internal wellness app.",
      "info.bio3":
        "Alongside that, I work independently on projects for small businesses. Staying close to them keeps me connected to what they really need, and lets me shape solutions that are custom-made for each one, from a brand identity to a website or a campaign. I love working closely with different teams, on projects where strategy and aesthetics go hand in hand.",
      "info.skills": "Skills",
      "info.skillsList":
        "<li>UX/UI &amp; Product Design</li><li>User Research &amp; Testing</li><li>Wireframing &amp; Prototyping</li><li>Design Systems</li><li>Brand Identity &amp; Packaging</li><li>Graphic Design &amp; Campaigns</li><li>AI-Assisted Design</li>",
      "info.tools": "Tools",
      "info.toolsList":
        "<li>Figma, Sketch, Adobe XD</li><li>Illustrator, Photoshop, InDesign</li><li>Premiere, After Effects</li><li>Shopify, WordPress</li><li>AI image &amp; video tools</li>",
      "info.soft": "Soft skills",
      "info.softList":
        "<li>Client Management</li><li>Organization &amp; Task Flow</li><li>Cross-Team Collaboration</li><li>Clear Communication</li><li>Problem Solving</li>",
      "info.languages": "Languages",
      "info.languagesList": "<li>Spanish</li><li>English</li>",
      "info.experience": "Experience",
      "info.experienceList":
        "<li><span>2024 — Present · US Remote</span>UX/UI Digital Brand Designer, Apothékary</li>" +
        "<li><span>Ongoing</span>Independent Designer, projects for small businesses</li>" +
        "<li><span>2022 — 2024 · Bogotá</span>UX/UI Brand Designer, Tuily / Koombea</li>" +
        "<li><span>2021 · Madrid</span>Brand &amp; Packaging Designer, Lacía</li>" +
        "<li><span>2020 — 2021 · Madrid</span>Multimedia Designer, Bienal Iberoamericana de Diseño</li>" +
        "<li><span>2020 · Barcelona</span>Junior UX/UI Designer, Nagare Design Studio</li>" +
        "<li><span>2019 — 2021 · Pamplona</span>Graphic &amp; Product Designer, University of Navarra</li>",
      "info.education": "Education",
      "info.educationList":
        "<li><span>University of Navarra</span>Product Design</li>" +
        "<li><span>Certifications</span>Adobe CC (ARTS) · Design Accessibility, Mobile Design, HTML for Designers (Uxcel)</li>",
      "info.contact": "Contact",
      "info.cv": "Download CV ↓",
      "info.cvFile": "assets/cv-en.pdf",
      "info.portraitAlt": "Portrait of Mariana Puigbo",
    },

    es: {
      "meta.title.index": "Mariana Puigbo — Diseñadora UX/UI y de marca",
      "meta.title.info": "Info — Mariana Puigbo",
      "header.role": "Diseñadora UX/UI y de marca",
      "nav.index": "Portafolio",
      "nav.info": "Info",
      "footer.top": "Volver arriba ↑",
      "footer.work": "← Ver proyectos",

      "hero.intro":
        "Diseñadora de producto y de marca, actualmente en Pamplona, España. UX/UI con raíces en el branding y el diseño gráfico: productos digitales e identidades claras, útiles y con carácter.",
      "works.title": "Proyectos",
      "filter.all": "Todos",
      "filter.ux": "UX/UI",
      "filter.branding": "Branding",
      "filter.graphic": "Gráfico",

      "p.client": "Cliente",
      "p.year": "Año",
      "p.discipline": "Disciplina",
      "p.role": "Rol",
      "p.services": "Habilidades",
      "p.description": "Descripción",
      "p.hide": "Ocultar",
      "p.back": "Volver a proyectos",
      "p.prev": "Imágenes anteriores",
      "p.nextImg": "Imágenes siguientes",
      "p.next": "Siguiente proyecto",
      "p.view": "Ver proyecto:",
      "p.options": "Opciones de diseño",
      "p.scrollHint": "Pasa el cursor ↓",
      "p.scrollHintTouch": "Toca para ver más ↓",
      "p.scrollHintBack": "Toca para volver ↑",

      "info.statement":
        "Productos digitales, marcas, experiencias, piezas impresas. El diseño tiene muchas formas, pero mi objetivo siempre es el mismo: encontrar la solución adecuada.",
      "info.about": "Sobre mí",
      "info.bio1":
        "Soy diseñadora de producto, actualmente en Pamplona, España, y graduada en Diseño de Producto por la Universidad de Navarra. Empecé en el branding, el packaging y el diseño gráfico, y esa mirada visual sigue marcando cómo pienso los productos digitales: cada pantalla también es parte de la marca.",
      "info.bio2":
        "Hoy soy UX/UI Digital Brand Designer en Apothékary, una marca estadounidense de bienestar herbal, donde trabajo en UX research, el rediseño de la web, las campañas y Noriko, una app interna de bienestar.",
      "info.bio3":
        "Además, trabajo de forma independiente en proyectos para pequeñas empresas. Estar cerca de ellas me mantiene conectada con lo que de verdad necesitan y me permite crear soluciones hechas a medida para cada una, desde una identidad de marca hasta una web o una campaña. Me encanta trabajar de cerca con equipos distintos y en proyectos donde la estrategia y la estética van de la mano.",
      "info.skills": "Habilidades",
      "info.skillsList":
        "<li>Diseño UX/UI y de producto</li><li>Investigación y testing con usuarios</li><li>Wireframes y prototipado</li><li>Design systems</li><li>Identidad de marca y packaging</li><li>Diseño gráfico y campañas</li><li>Diseño asistido con IA</li>",
      "info.tools": "Herramientas",
      "info.toolsList":
        "<li>Figma, Sketch, Adobe XD</li><li>Illustrator, Photoshop, InDesign</li><li>Premiere, After Effects</li><li>Shopify, WordPress</li><li>Herramientas de IA para imagen y vídeo</li>",
      "info.soft": "Habilidades blandas",
      "info.softList":
        "<li>Gestión de clientes</li><li>Organización y flujo de tareas</li><li>Colaboración entre equipos</li><li>Comunicación clara</li><li>Resolución de problemas</li>",
      "info.languages": "Idiomas",
      "info.languagesList": "<li>Español</li><li>Inglés</li>",
      "info.experience": "Experiencia",
      "info.experienceList":
        "<li><span>2024 — Actualidad · Remoto, EE. UU.</span>UX/UI Digital Brand Designer, Apothékary</li>" +
        "<li><span>En curso</span>Diseñadora independiente, proyectos para pequeñas empresas</li>" +
        "<li><span>2022 — 2024 · Bogotá</span>Diseñadora UX/UI y de marca, Tuily / Koombea</li>" +
        "<li><span>2021 · Madrid</span>Diseñadora de marca y packaging, Lacía</li>" +
        "<li><span>2020 — 2021 · Madrid</span>Diseñadora multimedia, Bienal Iberoamericana de Diseño</li>" +
        "<li><span>2020 · Barcelona</span>Diseñadora UX/UI junior, Nagare Design Studio</li>" +
        "<li><span>2019 — 2021 · Pamplona</span>Diseñadora gráfica y de producto, Universidad de Navarra</li>",
      "info.education": "Formación",
      "info.educationList":
        "<li><span>Universidad de Navarra</span>Diseño de Producto</li>" +
        "<li><span>Certificaciones</span>Adobe CC (ARTS) · Design Accessibility, Mobile Design, HTML for Designers (Uxcel)</li>",
      "info.contact": "Contacto",
      "info.cv": "Descargar CV ↓",
      "info.cvFile": "assets/cv-es.pdf",
      "info.portraitAlt": "Retrato de Mariana Puigbo",
    },
  };

  const KEY = "portfolio-lang";
  const listeners = [];

  function initialLang() {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "en" || saved === "es") return saved;
    } catch (e) {}
    return (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
  }

  let lang = initialLang();

  const s = (key) => STRINGS[lang][key] ?? STRINGS.en[key] ?? key;

  // Pick the right language from a project value: "text" or { en, es }
  const t = (v) => (v && typeof v === "object" && !Array.isArray(v) && "en" in v ? v[lang] ?? v.en : v);

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.innerHTML = s(el.dataset.i18n)));
    document.querySelectorAll("[data-i18n-href]").forEach((el) => (el.href = s(el.dataset.i18nHref)));
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => (el.alt = s(el.dataset.i18nAlt)));
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", s(el.dataset.i18nAria)));
    const page = document.body.dataset.page;
    if (page) document.title = s("meta.title." + page);
    const root = document.documentElement.style;
    root.setProperty("--scroll-hint", JSON.stringify(s("p.scrollHint")));
    root.setProperty("--scroll-hint-touch", JSON.stringify(s("p.scrollHintTouch")));
    root.setProperty("--scroll-hint-back", JSON.stringify(s("p.scrollHintBack")));
    document.querySelectorAll("[data-lang]").forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on);
    });
  }

  function set(next) {
    if (next === lang || !STRINGS[next]) return;
    lang = next;
    try {
      localStorage.setItem(KEY, lang);
    } catch (e) {}
    apply();
    listeners.forEach((fn) => fn(lang));
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-lang]");
    if (btn) set(btn.dataset.lang);
  });

  window.I18N = {
    get lang() {
      return lang;
    },
    s,
    t,
    set,
    onChange: (fn) => listeners.push(fn),
  };

  apply();
})();
