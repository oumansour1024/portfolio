const profile = {
  initials: "AO",
  firstName: "Abdellatif",
  lastName: "Oumansour",
  email: "af.oumansour@gmail.com",
  github: "https://github.com/oumansour1024",
  linkedin: "https://www.linkedin.com/in/abdellatifoumansour/"
};
profile.fullName = `${profile.firstName} ${profile.lastName}`;

const skills = [
  { icon: "data", title: "Data Engineering", tools: "Python · SQL · PostgreSQL · ETL/ELT · Data Warehousing · Airflow · dbt · PySpark " },
  { icon: "ai", title: "AI & Machine Learning", tools: "Machine Learning · NLP · RAG · LangChain · Embeddings · Vector Databases" },
  { icon: "software", title: "Software Engineering", tools: "Python · Java · JavaScript · TypeScript · FastAPI · Django · Spring" },
  { icon: "database", title: "Databases & Cloud", tools: "PostgreSQL · Oracle · Redis · Chroma · pgvector · Docker · Git" },
  { icon: "frontend", title: "Frontend & Mobile", tools: "HTML · CSS · React · Tailwind CSS · Flutter · Leaflet" },
  { icon: "analytics", title: "Analytics & Visualization", tools: "Power BI · Chart.js · Pandas · Matplotlib · Data Storytelling" }
];

const deviconCdn = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/";
const toolLogoFiles = {
  Python: "python/python-original.svg",
  PostgreSQL: "postgresql/postgresql-original.svg",
  Airflow: "apacheairflow/apacheairflow-original.svg",
  dbt: "https://devicons.io/devicons/icons/dbt.svg",
  PySpark: "apachespark/apachespark-original.svg",
  LangChain: "https://devicons.io/devicons/icons/langchain.svg",
  Java: "java/java-original.svg",
  JavaScript: "javascript/javascript-original.svg",
  TypeScript: "typescript/typescript-original.svg",
  FastAPI: "fastapi/fastapi-original.svg",
  Django: "django/django-plain.svg",
  Spring: "spring/spring-original.svg",
  Oracle: "oracle/oracle-original.svg",
  Redis: "redis/redis-original.svg",
  Chroma: "https://devicons.io/devicons/icons/chroma.svg",
  Docker: "docker/docker-original.svg",
  Git: "git/git-original.svg",
  HTML: "html5/html5-original.svg",
  CSS: "css3/css3-original.svg",
  React: "react/react-original.svg",
  "Tailwind CSS": "tailwindcss/tailwindcss-original.svg",
  Flutter: "flutter/flutter-original.svg",
  "Chart.js": "chartjs/chartjs-original.svg",
  Pandas: "pandas/pandas-original.svg",
  Matplotlib: "matplotlib/matplotlib-original.svg"
};

const genericToolIconPaths = {
  database: ["M3 6c0-1.7 4-3 9-3s9 1.3 9 3-4 3-9 3-9-1.3-9-3Z", "M3 6v12c0 1.7 4 3 9 3s9-1.3 9-3V6", "M3 12c0 1.7 4 3 9 3s9-1.3 9-3"],
  pipeline: ["M4 7h5l2 3h9M4 17h5l2-3h9", "m17 7 3 3-3 3M17 11l3 3-3 3"],
  warehouse: ["M3 10 12 4l9 6M5 10v10h14V10M9 20v-6h6v6"],
  brain: ["M12 5a3 3 0 0 0-5.8 1A3.5 3.5 0 0 0 5 12a3.5 3.5 0 0 0 2 6.3A3 3 0 0 0 12 17M12 5a3 3 0 0 1 5.8 1A3.5 3.5 0 0 1 19 12a3.5 3.5 0 0 1-2 6.3A3 3 0 0 1 12 17M12 5v14"],
  text: ["M4 5h16M4 10h12M4 15h16M4 20h9"],
  search: ["M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15ZM16 16l5 5"],
  vector: ["M5 5h.01M12 5h.01M19 5h.01M5 12h.01M12 12h.01M19 12h.01M5 19h.01M12 19h.01M19 19h.01", "M5 5l7 7 7-7M5 12l7 7 7-7"],
  map: ["M3 6 8 3l8 3 5-3v15l-5 3-8-3-5 3V6Z", "M8 3v15M16 6v15"],
  chart: ["M4 20V4M4 20h17M8 16v-4h3v4M14 16V8h3v8"],
  presentation: ["M3 4h18v12H3zM12 16v5M8 21h8M7 12l3-3 3 2 4-4"]
};

const skillIconPaths = {
  data: [
    "M4 5.5c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Z",
    "M4 5.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6",
    "M4 11.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"
  ],
  ai: [
    "M12 3v18M5 7l7 5 7-5M5 17l7-5 7 5",
    "M5 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM21.5 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM13.5 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM5 18.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM21.5 18.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"
  ],
  software: [
    "m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"
  ],
  database: [
    "M4 5.5c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Z",
    "M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"
  ],
  frontend: [
    "M3 5.5A1.5 1.5 0 0 1 4.5 4h15A1.5 1.5 0 0 1 21 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5v-13Z",
    "M3 9h18M7 6.5h.01M10 6.5h.01M8 13l-2 2 2 2M12 17l2-4"
  ],
  analytics: [
    "M4 19V5M4 19h17",
    "m7 15 4-4 3 2 5-6M16 7h3v3"
  ]
};

const projects = [
  {
    number: "01",
    category: { en: "Data Platform · GIS", fr: "Plateforme de données · SIG" },
    title: "SD-KECH",
    descriptionKey: "sdDesc",
    tags: ["Python", "Django", "PostgreSQL", "PostGIS", "Leaflet"],
    visual: {
      type: "map",
      labelKey: "mapVisualLabel",
      title: "MARRAKECH",
      subtitle: "SD-KECH"
    },
    repository: "https://github.com/Abdellatif1011/sd_kech",
    linkKey: "sourceCode",
    featured: true
  },
  {
    number: "02",
    category: { en: "AI · Recommender", fr: "IA · Recommandation" },
    title: "CineMatch AI",
    descriptionKey: "cineDesc",
    tags: ["React", "FastAPI", "LangChain", "pgvector", "Redis"],
    visual: {
      type: "cinema",
      labelKey: "cinemaVisualLabel",
      title: "CINEMATCH",
      subtitleKey: "cinemaVisualSubtitle"
    },
    linkKey: "teamProject"
  },
  {
    number: "03",
    category: { en: "AI · Document Assistant", fr: "IA · Assistant documentaire" },
    title: "IntelliDoc",
    descriptionKey: "docDesc",
    tags: ["FastAPI", "React", "Chroma", "PostgreSQL", "RAG"],
    visual: {
      type: "document",
      labelKey: "docVisualLabel",
      title: "INTELLIDOC",
      subtitleKey: "docVisualSubtitle"
    },
    linkKey: "teamProject2"
  }
];

const education = [
  {
    date: "2025 — 2027",
    titleKey: "masterTitle",
    institutionKey: "masterInstitution",
    descriptionKey: "masterDesc"
  },
  {
    dateKey: "licenceDate",
    titleKey: "licenceTitle",
    institutionKey: "licenceInstitution",
    descriptionKey: "licenceDesc"
  },
  {
    dateKey: "baccalaureateDate",
    titleKey: "baccalaureateTitle",
    descriptionKey: "baccalaureateDesc"
  }
];

const translations = {
  en: {
    navAbout: "About", navSkills: "Skills", navProjects: "Projects", navEducation: "Education", navContact: "Contact",
    available: "Open to PFE opportunities", hello: "Hello, I'm", role: "Data Engineer · Software Engineer · AI Enthusiast",
    intro: "I design and build data-driven applications, intelligent systems and reliable software solutions. Currently pursuing a Master's degree in Information Systems and Intelligent Systems at INSEA.",
    viewProjects: "Explore my work", getInTouch: "Get in touch", coding: "Turning ideas into solutions", scroll: "Scroll to discover",
    codeFile: "building_the_future.py", dataChip: "DATA", aiChip: "AI",
    aboutLabel: "01 / ABOUT", aboutTitle: "Curious mind.<br><span>Builder's mindset.</span>", aboutLead: "I enjoy transforming complex problems into useful, well-engineered digital products.",
    aboutText: "My interests sit at the intersection of data engineering, software development and artificial intelligence. Through academic and personal projects, I have worked on data platforms, recommendation systems and document-based AI assistants — from backend design and databases to user-facing interfaces.",
    factSchool: "Rabat, Morocco", factDegree: "Master's programme", factDuration: "Months · PFE target",
    skillsLabel: "02 / TOOLKIT", skillsTitle: "Skills & technologies", skillsIntro: "Tools I use to design, develop and deliver end-to-end solutions.",
    skillsNote: "Note: Update this list to reflect the tools you can confidently discuss in an interview.",
    projectsLabel: "03 / SELECTED WORK", projectsTitle: "Projects that solve problems.", projectsIntro: "A selection of academic and personal projects combining engineering, data and AI.",
    sdDesc: "A socio-demographic analysis platform for Marrakech, combining public data, geospatial visualization and interactive dashboards to explore local indicators.",
    cineDesc: "An AI-powered movie and series recommendation platform with conversational discovery, semantic search and personalized suggestions.",
    docDesc: "A document question-answering assistant using retrieval-augmented generation, semantic search and reranking to help users explore PDF content.",
    mapVisualLabel: "DATA · GIS", cinemaVisualLabel: "AI · RECOMMENDATION", cinemaVisualSubtitle: "DISCOVER YOUR NEXT STORY",
    docVisualLabel: "GENERATIVE AI · RAG", docVisualSubtitle: "ASK. RETRIEVE. UNDERSTAND.",
    sourceCode: "View source code ↗", teamProject: "Team project · Add repository link", teamProject2: "Project · Add repository link",
    educationLabel: "04 / BACKGROUND", educationTitle: "Education & journey", masterTitle: "Master — M2SI",
    masterInstitution: "INSEA · Rabat, Morocco",
    masterDesc: "Information Systems and Intelligent Systems. Focus areas include data, software engineering, databases, machine learning and business intelligence.",
    licenceDate: "Previous studies", licenceTitle: "Licence — SMI", licenceInstitution: "Faculté des Sciences Semlalia · Marrakech",
    licenceDesc: "Mathematics and Computer Science, with a foundation in algorithms, programming, databases and software development.",
    baccalaureateDate: "Earlier studies", baccalaureateTitle: "Baccalauréat — Sciences Mathématiques B",
    baccalaureateDesc: "Scientific and mathematical foundation.",
    ctaTitle: "Have a data or AI challenge<br>in mind?", ctaText: "I'm interested in meaningful projects, internships and opportunities to learn and contribute.", contactMe: "Contact me ↗",
    footerText: "Building useful things with data, software and AI.", backTop: "Back to top ↑",
    github: "GitHub", linkedin: "LinkedIn", email: "Email"
  },
  fr: {
    navAbout: "À propos", navSkills: "Compétences", navProjects: "Projets", navEducation: "Formation", navContact: "Contact",
    available: "Ouvert aux opportunités de PFE", hello: "Bonjour, je suis", role: "Data Engineer · Software Engineer · Passionné d'IA",
    intro: "Je conçois et développe des applications orientées données, des systèmes intelligents et des solutions logicielles fiables. Je poursuis actuellement un Master en Systèmes d'Information et Systèmes Intelligents à l'INSEA.",
    viewProjects: "Découvrir mes projets", getInTouch: "Me contacter", coding: "Transformer les idées en solutions", scroll: "Défiler pour découvrir",
    codeFile: "construire_le_futur.py", dataChip: "DATA", aiChip: "IA",
    aboutLabel: "01 / À PROPOS", aboutTitle: "Esprit curieux.<br><span>Culture du concret.</span>", aboutLead: "J'aime transformer des problèmes complexes en produits numériques utiles et bien conçus.",
    aboutText: "Mes centres d'intérêt se situent à l'intersection du Data Engineering, du développement logiciel et de l'intelligence artificielle. À travers mes projets académiques et personnels, j'ai travaillé sur des plateformes de données, des systèmes de recommandation et des assistants IA documentaires — du backend et des bases de données aux interfaces utilisateur.",
    factSchool: "Rabat, Maroc", factDegree: "Programme Master", factDuration: "Mois · Objectif PFE",
    skillsLabel: "02 / BOÎTE À OUTILS", skillsTitle: "Compétences & technologies", skillsIntro: "Les outils que j'utilise pour concevoir et réaliser des solutions de bout en bout.",
    skillsNote: "Note : adaptez cette liste aux technologies que vous maîtrisez et pouvez présenter en entretien.",
    projectsLabel: "03 / PROJETS SÉLECTIONNÉS", projectsTitle: "Des projets pour résoudre des problèmes.", projectsIntro: "Une sélection de projets académiques et personnels mêlant ingénierie, données et IA.",
    sdDesc: "Une plateforme d'analyse socio-démographique de Marrakech qui combine données publiques, visualisation géospatiale et tableaux de bord interactifs pour explorer les indicateurs locaux.",
    cineDesc: "Une plateforme de recommandation de films et séries basée sur l'IA, avec découverte conversationnelle, recherche sémantique et suggestions personnalisées.",
    docDesc: "Un assistant de questions-réponses sur des documents, basé sur le RAG, la recherche sémantique et le reranking pour explorer le contenu des PDF.",
    mapVisualLabel: "DONNÉES · SIG", cinemaVisualLabel: "IA · RECOMMANDATION", cinemaVisualSubtitle: "DÉCOUVREZ VOTRE PROCHAINE HISTOIRE",
    docVisualLabel: "IA GÉNÉRATIVE · RAG", docVisualSubtitle: "DEMANDER. RETROUVER. COMPRENDRE.",
    sourceCode: "Voir le code source ↗", teamProject: "Projet en équipe · Ajouter le lien GitHub", teamProject2: "Projet · Ajouter le lien GitHub",
    educationLabel: "04 / PARCOURS", educationTitle: "Formation & parcours", masterTitle: "Master — M2SI",
    masterInstitution: "INSEA · Rabat, Maroc",
    masterDesc: "Systèmes d'Information et Systèmes Intelligents. Axes d'étude : données, génie logiciel, bases de données, machine learning et business intelligence.",
    licenceDate: "Études précédentes", licenceTitle: "Licence — SMI", licenceInstitution: "Faculté des Sciences Semlalia · Marrakech",
    licenceDesc: "Sciences Mathématiques et Informatiques, avec des bases en algorithmique, programmation, bases de données et développement logiciel.",
    baccalaureateDate: "Études antérieures", baccalaureateTitle: "Baccalauréat — Sciences Mathématiques B",
    baccalaureateDesc: "Formation scientifique et mathématique.",
    ctaTitle: "Vous avez un défi en data<br>ou en intelligence artificielle ?", ctaText: "Je suis intéressé par les projets porteurs de sens, les stages et les opportunités d'apprendre et de contribuer.", contactMe: "Me contacter ↗",
    footerText: "Créer des solutions utiles grâce aux données, au logiciel et à l'IA.", backTop: "Retour en haut ↑",
    github: "GitHub", linkedin: "LinkedIn", email: "E-mail"
  }
};

let currentLanguage = document.documentElement.lang === "fr" ? "fr" : "en";
const languageToggle = document.getElementById("languageToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function appendContent(parent, tagName, className, text) {
  const element = createElement(tagName, className, text);
  parent.appendChild(element);
  return element;
}

function makeExternalLink(label, href) {
  const link = createElement("a", "", label);
  link.href = href;
  link.target = "_blank";
  link.rel = "noreferrer";
  return link;
}

function addSvgIcon(container, paths, className) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  if (className) svg.setAttribute("class", className);
  paths.forEach((pathData) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", pathData);
    svg.appendChild(path);
  });
  container.appendChild(svg);
}

function renderToolIcon(container, tool) {
  const logoFile = toolLogoFiles[tool];
  if (logoFile) {
    const image = document.createElement("img");
    image.src = logoFile.startsWith("https://") ? logoFile : `${deviconCdn}${logoFile}`;
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    container.appendChild(image);
    return;
  }

  const iconType = {
    SQL: "database",
    "ETL/ELT": "pipeline",
    "Data Warehousing": "warehouse",
    "Machine Learning": "brain",
    NLP: "text",
    RAG: "search",
    Embeddings: "vector",
    "Vector Databases": "database",
    pgvector: "vector",
    Leaflet: "map",
    "Power BI": "chart",
    "Data Storytelling": "presentation"
  }[tool];
  addSvgIcon(container, genericToolIconPaths[iconType], "skill-tool-svg");
}

function renderSkills() {
  const container = document.querySelector('[data-render="skills"]');
  container.replaceChildren();

  skills.forEach((skill) => {
    const card = appendContent(container, "article", "skill-card");
    const icon = appendContent(card, "div", "skill-icon");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    skillIconPaths[skill.icon].forEach((pathData) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", pathData);
      svg.appendChild(path);
    });
    icon.appendChild(svg);
    appendContent(card, "h3", "", skill.title);
    const toolList = appendContent(card, "div", "skill-tools");
    skill.tools.split("·").map((tool) => tool.trim()).filter(Boolean).forEach((tool) => {
      const item = appendContent(toolList, "span", "skill-tool", "");
      const icon = appendContent(item, "span", "skill-tool-icon");
      renderToolIcon(icon, tool);
      item.appendChild(document.createTextNode(tool));
    });
  });
}

function renderFacts(copy) {
  const facts = [
    { value: "INSEA", label: copy.factSchool },
    { value: "M2SI", label: copy.factDegree },
    { value: "4–6", label: copy.factDuration }
  ];
  const container = document.querySelector('[data-render="facts"]');
  container.replaceChildren();

  facts.forEach((fact) => {
    const item = appendContent(container, "div", "");
    appendContent(item, "strong", "", fact.value);
    appendContent(item, "span", "", fact.label);
  });
}

function renderProjectVisual(project, copy) {
  const visual = createElement("div", `project-visual visual-${project.visual.type}`);
  appendContent(visual, "span", "visual-tag", copy[project.visual.labelKey]);

  if (project.visual.type === "map") {
    visual.appendChild(createElement("div", "map-grid"));
    ["pin-a", "pin-b", "pin-c"].forEach((className) => {
      visual.appendChild(createElement("div", `map-pin ${className}`));
    });
    const label = appendContent(visual, "div", "map-label", project.visual.title);
    label.appendChild(document.createElement("br"));
    appendContent(label, "b", "", project.visual.subtitle);
  } else if (project.visual.type === "cinema") {
    const stack = appendContent(visual, "div", "movie-stack");
    ["✦", "▶", "✧"].forEach((icon) => appendContent(stack, "span", "", icon));
    const caption = appendContent(visual, "div", "cinema-caption", project.visual.title);
    caption.appendChild(document.createElement("br"));
    appendContent(caption, "b", "", copy[project.visual.subtitleKey]);
  } else {
    const sheet = appendContent(visual, "div", "doc-sheet");
    for (let index = 0; index < 4; index += 1) appendContent(sheet, "div", "");
    appendContent(sheet, "b", "", "PDF");
    appendContent(visual, "div", "doc-spark", "✳");
    const caption = appendContent(visual, "div", "doc-caption", project.visual.title);
    caption.appendChild(document.createElement("br"));
    appendContent(caption, "b", "", copy[project.visual.subtitleKey]);
  }

  return visual;
}

function renderProjects(copy) {
  const container = document.querySelector('[data-render="projects"]');
  container.replaceChildren();

  projects.forEach((project) => {
    const card = createElement("article", project.featured ? "project-card project-featured" : "project-card");
    card.appendChild(renderProjectVisual(project, copy));
    const info = appendContent(card, "div", "project-info");
    const meta = appendContent(info, "div", "project-meta");
    appendContent(meta, "span", "", project.number);
    appendContent(meta, "span", "", project.category[currentLanguage]);
    appendContent(info, "h3", "", project.title);
    appendContent(info, "p", "", copy[project.descriptionKey]);

    const tags = appendContent(info, "div", "tags");
    project.tags.forEach((tag) => appendContent(tags, "span", "", tag));

    if (project.repository) {
      const link = appendContent(info, "a", "text-link", copy[project.linkKey]);
      link.href = project.repository;
      link.target = "_blank";
      link.rel = "noreferrer";
    } else {
      appendContent(info, "span", "text-link muted", copy[project.linkKey]);
    }

    container.appendChild(card);
  });
}

function renderEducation(copy) {
  const container = document.querySelector('[data-render="education"]');
  container.replaceChildren();

  education.forEach((item) => {
    const entry = appendContent(container, "article", "timeline-item");
    appendContent(entry, "span", "timeline-dot");
    appendContent(entry, "p", "timeline-date", item.date || copy[item.dateKey]);
    appendContent(entry, "h3", "", copy[item.titleKey]);
    if (item.institutionKey) appendContent(entry, "h4", "", copy[item.institutionKey]);
    appendContent(entry, "p", "", copy[item.descriptionKey]);
  });
}

function renderSocialLinks(copy) {
  const container = document.querySelector('[data-render="social-links"]');
  container.replaceChildren();
  container.appendChild(makeExternalLink(`${copy.github} ↗`, profile.github));
  container.appendChild(makeExternalLink(`${copy.linkedin} ↗`, profile.linkedin));
  const emailLink = appendContent(container, "a", "", `${copy.email} ↗`);
  emailLink.href = `mailto:${profile.email}`;
}

function renderFooterContact(copy) {
  const container = document.querySelector('[data-render="footer-contact"]');
  container.replaceChildren();
  const emailLink = appendContent(container, "a", "", profile.email);
  emailLink.href = `mailto:${profile.email}`;
  container.appendChild(makeExternalLink(`${copy.github} ↗`, profile.github));
  container.appendChild(makeExternalLink(`${copy.linkedin} ↗`, profile.linkedin));
}

function renderPage() {
  const copy = translations[currentLanguage];

  document.documentElement.lang = currentLanguage;
  document.title = `${profile.fullName} — Portfolio`;
  document.querySelector('meta[name="description"]').content = copy.intro;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translation = copy[element.dataset.i18n];
    if (translation !== undefined) element.innerHTML = translation;
  });
  document.querySelectorAll("[data-content]").forEach((element) => {
    element.textContent = copy[element.dataset.content] || profile[element.dataset.content] || "";
  });

  document.querySelector("header .brand").setAttribute("aria-label", `${profile.fullName} home`);
  renderFacts(copy);
  renderSkills();
  renderProjects(copy);
  renderEducation(copy);
  renderSocialLinks(copy);
  renderFooterContact(copy);

  languageToggle.textContent = currentLanguage === "en" ? "FR" : "EN";
  languageToggle.setAttribute("aria-label", currentLanguage === "en" ? "Passer en français" : "Switch to English");
}

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "fr" : "en";
  renderPage();
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

renderPage();
document.getElementById("year").textContent = new Date().getFullYear();
