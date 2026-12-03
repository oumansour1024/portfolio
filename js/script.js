const translations = {
  en: {
    navAbout:"About",navSkills:"Skills",navProjects:"Projects",navEducation:"Education",navContact:"Contact",
    available:"Open to PFE opportunities",hello:"Hello, I'm",role:"Data Engineer · Software Engineer · AI Enthusiast",
    intro:"I design and build data-driven applications, intelligent systems and reliable software solutions. Currently pursuing a Master's degree in Information Systems and Intelligent Systems at INSEA.",
    viewProjects:"Explore my work",getInTouch:"Get in touch",coding:"Turning ideas into solutions",scroll:"Scroll to discover",
    aboutLabel:"01 / ABOUT",aboutTitle:"Curious mind.<br><span>Builder's mindset.</span>",aboutLead:"I enjoy transforming complex problems into useful, well-engineered digital products.",
    aboutText:"My interests sit at the intersection of data engineering, software development and artificial intelligence. Through academic and personal projects, I have worked on data platforms, recommendation systems and document-based AI assistants — from backend design and databases to user-facing interfaces.",
    factSchool:"Rabat, Morocco",factDegree:"Master's programme",factDuration:"Months · PFE target",
    skillsLabel:"02 / TOOLKIT",skillsTitle:"Skills & technologies",skillsIntro:"Tools I use to design, develop and deliver end-to-end solutions.",
    skillsNote:"Note: Update this list to reflect the tools you can confidently discuss in an interview.",
    projectsLabel:"03 / SELECTED WORK",projectsTitle:"Projects that solve problems.",projectsIntro:"A selection of academic and personal projects combining engineering, data and AI.",
    sdDesc:"A socio-demographic analysis platform for Marrakech, combining public data, geospatial visualization and interactive dashboards to explore local indicators.",
    cineDesc:"An AI-powered movie and series recommendation platform with conversational discovery, semantic search and personalized suggestions.",
    docDesc:"A document question-answering assistant using retrieval-augmented generation, semantic search and reranking to help users explore PDF content.",
    sourceCode:"View source code ↗",teamProject:"Team project · Add repository link",teamProject2:"Project · Add repository link",
    educationLabel:"04 / BACKGROUND",educationTitle:"Education & journey",masterDesc:"Information Systems and Intelligent Systems. Focus areas include data, software engineering, databases, machine learning and business intelligence.",
    licenceDate:"Previous studies",licenceTitle:"Licence — SMI",licenceDesc:"Mathematics and Computer Science, with a foundation in algorithms, programming, databases and software development.",
    baccalaureateDate:"Earlier studies",baccalaureateTitle:"Baccalauréat — Sciences Mathématiques B",baccalaureateDesc:"Scientific and mathematical foundation.",
    ctaTitle:"Have a data or AI challenge<br>in mind?",ctaText:"I'm interested in meaningful projects, internships and opportunities to learn and contribute.",contactMe:"Contact me ↗",
    footerText:"Building useful things with data, software and AI.",backTop:"Back to top ↑"
  },
  fr: {
    navAbout:"À propos",navSkills:"Compétences",navProjects:"Projets",navEducation:"Formation",navContact:"Contact",
    available:"Ouvert aux opportunités de PFE",hello:"Bonjour, je suis",role:"Data Engineer · Software Engineer · Passionné d'IA",
    intro:"Je conçois et développe des applications orientées données, des systèmes intelligents et des solutions logicielles fiables. Je poursuis actuellement un Master en Systèmes d'Information et Systèmes Intelligents à l'INSEA.",
    viewProjects:"Découvrir mes projets",getInTouch:"Me contacter",coding:"Transformer les idées en solutions",scroll:"Défiler pour découvrir",
    aboutLabel:"01 / À PROPOS",aboutTitle:"Esprit curieux.<br><span>Culture du concret.</span>",aboutLead:"J'aime transformer des problèmes complexes en produits numériques utiles et bien conçus.",
    aboutText:"Mes centres d'intérêt se situent à l'intersection du Data Engineering, du développement logiciel et de l'intelligence artificielle. À travers mes projets académiques et personnels, j'ai travaillé sur des plateformes de données, des systèmes de recommandation et des assistants IA documentaires — du backend et des bases de données aux interfaces utilisateur.",
    factSchool:"Rabat, Maroc",factDegree:"Programme Master",factDuration:"Mois · Objectif PFE",
    skillsLabel:"02 / BOÎTE À OUTILS",skillsTitle:"Compétences & technologies",skillsIntro:"Les outils que j'utilise pour concevoir et réaliser des solutions de bout en bout.",
    skillsNote:"Note : adaptez cette liste aux technologies que vous maîtrisez et pouvez présenter en entretien.",
    projectsLabel:"03 / PROJETS SÉLECTIONNÉS",projectsTitle:"Des projets pour résoudre des problèmes.",projectsIntro:"Une sélection de projets académiques et personnels mêlant ingénierie, données et IA.",
    sdDesc:"Une plateforme d'analyse socio-démographique de Marrakech qui combine données publiques, visualisation géospatiale et tableaux de bord interactifs pour explorer les indicateurs locaux.",
    cineDesc:"Une plateforme de recommandation de films et séries basée sur l'IA, avec découverte conversationnelle, recherche sémantique et suggestions personnalisées.",
    docDesc:"Un assistant de questions-réponses sur des documents, basé sur le RAG, la recherche sémantique et le reranking pour explorer le contenu des PDF.",
    sourceCode:"Voir le code source ↗",teamProject:"Projet en équipe · Ajouter le lien GitHub",teamProject2:"Projet · Ajouter le lien GitHub",
    educationLabel:"04 / PARCOURS",educationTitle:"Formation & parcours",masterDesc:"Systèmes d'Information et Systèmes Intelligents. Axes d'étude : données, génie logiciel, bases de données, machine learning et business intelligence.",
    licenceDate:"Études précédentes",licenceTitle:"Licence — SMI",licenceDesc:"Sciences Mathématiques et Informatiques, avec des bases en algorithmique, programmation, bases de données et développement logiciel.",
    baccalaureateDate:"Études antérieures",baccalaureateTitle:"Baccalauréat — Sciences Mathématiques B",baccalaureateDesc:"Formation scientifique et mathématique.",
    ctaTitle:"Vous avez un défi en data<br>ou en intelligence artificielle ?",ctaText:"Je suis intéressé par les projets porteurs de sens, les stages et les opportunités d'apprendre et de contribuer.",contactMe:"Me contacter ↗",
    footerText:"Créer des solutions utiles grâce aux données, au logiciel et à l'IA.",backTop:"Retour en haut ↑"
  }
};

let currentLanguage = "en";
const languageToggle = document.getElementById("languageToggle");
languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "fr" : "en";
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[currentLanguage][key]) element.innerHTML = translations[currentLanguage][key];
  });
  languageToggle.textContent = currentLanguage === "en" ? "FR" : "EN";
  languageToggle.setAttribute("aria-label", currentLanguage === "en" ? "Passer en français" : "Switch to English");
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
