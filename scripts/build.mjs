import { cp, lstat, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { disciplineIcon, toolIcon } from "./tool-icons.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (path) => readFile(join(root, path), "utf8");
const json = async (path) => JSON.parse(await read(path));
const [template, fr, en, profile, projects, skills, education] = await Promise.all([
  read("templates/index.html"), json("locales/fr.json"), json("locales/en.json"),
  json("data/profile.json"), json("data/projects.json"), json("data/skills.json"), json("data/education.json")
]);

const projectImages = [...new Set(projects.flatMap((project) =>
  [project.image, ...(project.gallery ?? [])]).filter(Boolean))];
const projectImagePath = /^(?:images\/projects|data\/images)(?:\/[\p{L}\p{N}_-]+)*\/[\p{L}\p{N}_. -]+\.(?:avif|jpe?g|png|svg|webp)$/iu;
await Promise.all(projectImages.map(async (path) => {
  if (typeof path !== "string" || !projectImagePath.test(path)) {
    throw new Error("Project images must be local files under images/projects/ or data/images/.");
  }
  const file = await lstat(join(root, path));
  if (!file.isFile()) throw new Error("Project image must be a regular file: " + path);
}));

const escape = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const tags = (items, assetBase) => items.map((item) =>
  '<li>' + toolIcon(item, assetBase) + '<span>' + escape(item) + '</span></li>').join("");
const svg = (path) => '<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" ' +
  'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
  '<path d="' + path + '"></path></svg>';
const icons = {
  external: svg("M7 17 17 7M8 7h9v9"),
  down: svg("M12 5v14m-6-6 6 6 6-6"),
  up: svg("M12 19V5m-6 6 6-6 6 6"),
  chevron: svg("m6 9 6 6 6-6"),
  play: svg("M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM10 8l6 4-6 4V8Z"),
  previous: svg("m15 18-6-6 6-6"),
  next: svg("m9 18 6-6-6-6"),
  close: svg("m6 6 12 12M18 6 6 18")
};
const link = (href, text, icon = "") => '<a href="' + escape(href) + '">' + escape(text) + icon + '</a>';
const assetUrl = (assetBase, path) => assetBase + path.split("/").map(encodeURIComponent).join("/");
const cv = profile.cv;
const cvFile = typeof cv === "string" && /^documents\/([^/\\<>:"|?*\r\n]+\.pdf)$/i.exec(cv)?.[1];
const cvUrl = typeof cv === "string" && !cvFile ? URL.parse(cv) : null;
if (cv && !cvFile && (cvUrl?.protocol !== "https:" || cvUrl.username || cvUrl.password)) {
  throw new Error("Set cv in data/profile.json to an HTTPS URL, a PDF path under documents/, or null.");
}
if (cvFile) {
  const file = await lstat(join(root, "documents", cvFile));
  if (!file.isFile()) throw new Error("CV must be a regular PDF file: " + cv);
}
const palette = profile.palette ?? "orange";
if (!["blue", "orange"].includes(palette)) {
  throw new Error('Set "palette" to "blue" or "orange" in data/profile.json.');
}
const config = process.env.PORTFOLIO_SITE_URL;
const base = config ? new URL(config) : null;
if (base && (base.protocol !== "https:" || base.username || base.password || base.search || base.hash)) {
  throw new Error("PORTFOLIO_SITE_URL must be an HTTPS website URL without credentials, query or fragment.");
}
if (base) base.pathname = base.pathname.replace(/\/+$/, "") + "/";
const urls = base && { fr: base.href, en: new URL("en/", base).href };
const year = new Date().getFullYear();
const sectionIds = ["projects", "skills", "about", "education", "contact"];

const visuals = {
  map: svg("m12 2 10 6-10 6L2 8l10-6ZM2 12l10 6 10-6M2 16l10 6 10-6"),
  cinema: svg("M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm5 4 6 4-6 4V8Z"),
  document: svg("M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4M13 3v6h5M8 13h4M8 17h6m6-13 1 2.5L23 7l-2 .5L20 10l-1-2.5-2-.5 2-.5L20 4Z")
};

function metadata(copy, lang) {
  const image = base && new URL("social-cover.png", base).href;
  const values = {
    "og:type": "website", "og:title": copy.title, "og:description": copy.description,
    "og:locale": lang === "en" ? "en_US" : "fr_MA", "og:url": urls?.[lang],
    "og:locale:alternate": lang === "en" ? "fr_MA" : "en_US",
    "og:image": image, "og:image:width": image && "1200", "og:image:height": image && "630",
    "og:image:alt": image && copy.title
  };
  const og = Object.entries(values).filter(([, value]) => value)
    .map(([key, value]) => '<meta property="' + key + '" content="' + escape(value) + '">');
  const twitter = [
    '<meta name="twitter:card" content="' + (image ? "summary_large_image" : "summary") + '">',
    '<meta name="twitter:title" content="' + escape(copy.title) + '">',
    '<meta name="twitter:description" content="' + escape(copy.description) + '">'
  ];
  if (image) twitter.push('<meta name="twitter:image" content="' + escape(image) + '">');
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    description: copy.description,
    sameAs: [profile.github, profile.linkedin],
    ...(urls && { "@id": urls.fr + "#person", url: urls.fr })
  };
  const structured = '<script type="application/ld+json">' + JSON.stringify(person).replaceAll("<", "\\u003c") + '</script>';
  const alternatives = urls && [
    '<link rel="canonical" href="' + escape(urls[lang]) + '">',
    ...Object.entries({ ...urls, "x-default": urls.fr }).map(([language, href]) =>
      '<link rel="alternate" hreflang="' + language + '" href="' + escape(href) + '">')
  ];
  return [...(alternatives || []), ...og, ...twitter, structured].join("\n  ");
}

function galleryBanner(banner, project, info, copy, assetBase) {
  if (!project.gallery?.length) return banner;
  const id = "gallery-" + escape(project.id);
  const dots = project.gallery.map((path, index) => {
    const label = copy.galleryImage + " " + (index + 1);
    const caption = info.galleryCaptions?.[index] ?? label;
    return '<button type="button" class="gallery-dot" data-src="' + escape(assetUrl(assetBase, path)) +
      '" data-caption="' + escape(caption) + '" aria-label="' + escape(label) + '"></button>';
  }).join("");
  return `
    <div class="project-media">
      ${banner}
      <a class="project-gallery-trigger" data-gallery="${id}" href="${escape(assetUrl(assetBase, project.gallery[0]))}">
        <span>${icons.play}${escape(copy.demo)}</span>
      </a>
      <dialog class="project-gallery" id="${id}" aria-labelledby="${id}-title">
        <header class="gallery-header">
          <h3 id="${id}-title">${escape(info.name)}</h3>
          <button type="button" class="gallery-close" aria-label="${escape(copy.galleryClose)}" autofocus>${icons.close}</button>
        </header>
        <div class="gallery-stage">
          <div class="gallery-frame"></div>
          <button type="button" class="gallery-previous" aria-label="${escape(copy.galleryPrevious)}">${icons.previous}</button>
          <button type="button" class="gallery-next" aria-label="${escape(copy.galleryNext)}">${icons.next}</button>
        </div>
        <div class="gallery-pagination" role="group" aria-label="${escape(copy.galleryNavigation)}">${dots}</div>
        <p class="gallery-caption" role="status"></p>
      </dialog>
    </div>`;
}

function card(project, copy, assetBase) {
  const info = copy.projects[project.id];
  const artClass = "project-art project-art--" + escape(project.visual);
  const banner = project.image
    ? '<div class="' + artClass + ' project-art--image"><img src="' +
      escape(assetUrl(assetBase, project.image)) +
      '" alt="' + escape(info.imageAlt ?? "") + '" loading="lazy" decoding="async"></div>'
    : '<div class="' + artClass + '" aria-hidden="true">' +
      visuals[project.visual] + '<span>' + escape(info.name) + '</span></div>';
  const fields = {
    problem: info.problem, solution: info.solution, architecture: info.architecture,
    features: info.features, contribution: info.contribution, status: info.status || copy.unknownStatus
  };
  const references = [
    project.repository && link(project.repository, copy.repository, icons.external),
    project.demo && link(project.demo, copy.demo, icons.external)
  ].filter(Boolean);
  return `
    <article class="project" data-categories="${escape(project.categories.join(" "))}">
      ${galleryBanner(banner, project, info, copy, assetBase)}
      <div class="project-content">
        <header class="project-header">
          <h3>${escape(info.name)}</h3>
          <p class="project-description">${escape(info.summary ?? info.description)}</p>
        </header>
        <ul class="tags">${tags(project.stack, assetBase)}</ul>
        <footer class="project-footer">
          <details class="project-details">
            <summary>${escape(copy.details)}${icons.chevron}</summary>
            <p class="project-full-description">${escape(info.description)}</p>
            <dl>${Object.entries(fields).filter(([, value]) => value).map(([key, value]) =>
              "<div><dt>" + escape(copy[key]) + "</dt><dd>" + escape(value) + "</dd></div>").join("")}</dl>
          </details>
          ${references.length ? '<div class="project-links">' + references.join("") + "</div>" : ""}
        </footer>
      </div>
    </article>`;
}

function skillRibbon(id, tools, copy, assetBase) {
  const name = escape(copy.skills[id]);
  const track = "skill-track-" + escape(id);
  return `
    <article class="skill">
      <header class="skill-header">
        <h3 class="skill-heading" id="${track}-title">${disciplineIcon(id, assetBase)}${name}</h3>
        <div class="skill-controls" hidden>
          <button type="button" class="control" data-step="-1" aria-controls="${track}"
            aria-label="${escape(copy.skillsPrevious)} · ${name}">${icons.previous}</button>
          <button type="button" class="control" data-step="1" aria-controls="${track}"
            aria-label="${escape(copy.skillsNext)} · ${name}">${icons.next}</button>
        </div>
      </header>
      <div class="skill-film">
        <ul class="skill-track" id="${track}" tabindex="0" aria-labelledby="${track}-title">
          ${tags(tools, assetBase)}
        </ul>
      </div>
    </article>`;
}

function page(lang) {
  const dictionary = lang === "en" ? en : fr;
  const copy = {
    ...fr, ...dictionary,
    nav: { ...fr.nav, ...dictionary.nav },
    categories: { ...fr.categories, ...dictionary.categories },
    skills: { ...fr.skills, ...dictionary.skills },
    projects: Object.fromEntries(projects.map(({ id }) =>
      [id, { ...fr.projects[id], ...dictionary.projects?.[id] }])),
    education: Object.fromEntries(education.map((id) =>
      [id, { ...fr.education[id], ...dictionary.education?.[id] }]))
  };
  const other = lang === "en" ? "fr" : "en";
  const assetBase = lang === "en" ? "../" : "./";
  const nameParts = profile.name.trim().split(/\s+/);
  const surname = nameParts.pop();
  const navigation = (ids) => ids.map((id) => "<li>" + link("#" + id, copy.nav[id]) + "</li>").join("");
  const socialProfiles = link(profile.github, "GitHub", icons.external) +
    link(profile.linkedin, "LinkedIn", icons.external);
  const plain = {
    ...copy, lang, palette, assetBase, other, otherUpper: other.toUpperCase(),
    alternate: other === "fr" ? "../" : "./en/",
    name: profile.name, givenNames: nameParts.join(" "), surname,
    initials: profile.initials, address: profile.email, year
  };
  const html = {
    iconExternal: icons.external,
    iconDown: icons.down,
    iconUp: icons.up,
    seo: metadata(copy, lang),
    links: navigation(sectionIds),
    footerLinks: navigation(["projects", "about", "contact"]),
    social: socialProfiles + link("mailto:" + profile.email, copy.email),
    socialProfiles,
    cv: cvFile
      ? '<a class="button" download href="' + escape(assetBase + "documents/" + encodeURIComponent(cvFile)) + '">' +
        escape(copy.download) + '</a>'
      : cvUrl ? '<a class="button" href="' + escape(cvUrl.href) + '">' + escape(copy.viewCv) + '</a>' : "",
    filterButtons: Object.entries(copy.categories).map(([id, label]) =>
      '<button type="button" class="control" data-filter="' + escape(id) + '" aria-pressed="' +
      (id === "all") + '">' + escape(label) + '</button>').join(""),
    projects: projects.map((project) => card(project, copy, assetBase)).join(""),
    skills: Object.entries(skills).map(([id, tools]) => skillRibbon(id, tools, copy, assetBase)).join(""),
    education: education.map((id) => {
      const item = copy.education[id];
      return '<li><div class="timeline-heading"><h3>' + escape(item.name) + '</h3>' +
        (item.period ? '<p class="period">' + escape(item.period) + '</p>' : "") + '</div>' +
        (item.school ? '<p class="timeline-school">' + escape(item.school) + '</p>' : "") +
        '<p>' + escape(item.description) + '</p></li>';
    }).join("")
  };
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (Object.hasOwn(html, key)) return html[key];
    if (typeof plain[key] !== "string" && typeof plain[key] !== "number") {
      throw new Error("Missing template value: " + key);
    }
    return escape(plain[key]);
  }).replace(/[ \t]+$/gm, "");
}

const home = base?.pathname || "/";
const missing = `<!DOCTYPE html>
<html lang="fr" data-palette="${palette}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${escape(fr.notFound)}</title>
<link rel="stylesheet" href="${escape(home)}css/style.css"></head>
<body><main class="section shell"><h1>${escape(fr.notFound)}</h1><p>${escape(fr.notFoundText)}</p>
<p lang="en">${escape(en.notFound)}. ${escape(en.notFoundText)}</p>
<div class="actions">${link(home, "Accueil")}${link(home + "en/", "Home (English)")}</div></main></body></html>
`;

const staging = join(root, "dist");
await rm(staging, { recursive: true, force: true });
const directories = ["en", "css", ...new Set(projectImages.map((image) => dirname(image)))];
if (cvFile) directories.push("documents");
await Promise.all(directories.map((directory) => mkdir(join(staging, directory), { recursive: true })));
const files = {
  "index.html": page("fr"), "en/index.html": page("en"), "404.html": missing,
  "css/style.css": (await Promise.all(["color-themes.css", "style.css", "projects.css"].map((file) =>
    read("css/" + file)))).join("\n"),
  "robots.txt": "User-agent: *\nAllow: /\n" + (base ? "Sitemap: " + new URL("sitemap.xml", base).href + "\n" : ""),
  "sitemap.xml": '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    Object.values(urls ?? {}).map((url) => "<url><loc>" + escape(url) + "</loc></url>").join("") + "</urlset>\n"
};
const assets = ["js", "icons", "favicon.svg", "social-cover.png", ...projectImages];
if (cvFile) assets.push("documents/" + cvFile);
await Promise.all([
  ...Object.entries(files).map(([path, content]) => writeFile(join(staging, path), content)),
  ...assets.map((path) => cp(join(root, path), join(staging, path), { recursive: true }))
]);
console.log("Static portfolio generated in dist/");
