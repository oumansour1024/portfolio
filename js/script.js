const profile = {
  initials: "AO",
  firstName: "Abdellatif",
  lastName: "Oumansour",
  email: "af.oumansour@gmail.com",
  github: "https://github.com/Abdellatif1011",
  linkedin: "https://www.linkedin.com/"
};
profile.fullName = `${profile.firstName} ${profile.lastName}`;

const skills = [
  { icon: "⌘", title: "Data Engineering", tools: "Python · SQL · PostgreSQL · ETL/ELT · Data Warehousing · Airflow · dbt" },
  { icon: "⌁", title: "AI & Machine Learning", tools: "Machine Learning · NLP · RAG · LangChain · Embeddings · Vector Databases" },
  { icon: "⌘", title: "Software Engineering", tools: "Python · Java · JavaScript · TypeScript · FastAPI · Django · Spring" },
  { icon: "▦", title: "Databases & Cloud", tools: "PostgreSQL · Oracle · Redis · Chroma · pgvector · Docker · Git" },
  { icon: "◇", title: "Frontend & Mobile", tools: "HTML · CSS · React · Tailwind CSS · Flutter · Leaflet" },
  { icon: "▤", title: "Analytics & Visualization", tools: "Power BI · Chart.js · Pandas · Matplotlib · Data Storytelling" }
];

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

function renderSkills() {
  const container = document.querySelector('[data-render="skills"]');
  container.replaceChildren();

  skills.forEach((skill) => {
    const card = appendContent(container, "article", "skill-card");
    appendContent(card, "div", "skill-icon", skill.icon);
    appendContent(card, "h3", "", skill.title);
    appendContent(card, "p", "", skill.tools);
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
