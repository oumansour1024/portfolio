import { initNavigation } from "./navigation.js";
import { initProjects } from "./projects.js";
import { initSkills } from "./skills.js";

function store(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The current selection still works when storage is disabled.
  }
}

function initLanguage() {
  const language = document.querySelector(".language");
  const current = document.documentElement.lang;
  const alternate = new URL(language.href);

  try {
    // A direct link to a section or to the English route is an explicit choice.
    if (current === "fr" && !location.hash && !location.search &&
        localStorage.getItem("portfolio.language") === "en") {
      location.replace(alternate);
      return;
    }
  } catch {
    // Keep the current page when storage is disabled.
  }

  const updateLink = () => {
    alternate.hash = location.hash;
    if (current === "en") alternate.searchParams.set("lang", "fr");
    language.href = alternate.href;
  };
  updateLink();
  addEventListener("hashchange", updateLink);
  language.addEventListener("click", (event) => {
    if (!event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey) {
      store("portfolio.language", language.hreflang);
    }
  });
  // The query parameter prevents a stale preference from overriding a French link.
  if (current === "fr" && new URLSearchParams(location.search).get("lang") === "fr") {
    store("portfolio.language", "fr");
    const clean = new URL(location.href);
    clean.searchParams.delete("lang");
    history.replaceState(null, "", clean);
  }
}

function initTheme() {
  const theme = document.querySelector(".theme");
  const root = document.documentElement;
  const apply = (dark) => {
    root.dataset.theme = dark ? "dark" : "light";
    theme.setAttribute("aria-pressed", String(dark));
    document.querySelector('meta[name="theme-color"]').content = dark ? "#0f172a" : "#f5f8fd";
  };
  apply(root.dataset.theme === "dark");
  theme.hidden = false;
  theme.addEventListener("click", () => {
    const dark = theme.getAttribute("aria-pressed") !== "true";
    apply(dark);
    store("portfolio.theme", root.dataset.theme);
  });
}

function initCopy() {
  const copy = document.querySelector(".copy");
  if (!navigator.clipboard?.writeText) return;
  const feedback = document.querySelector(".feedback");
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    const email = document.querySelector(".email").textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      feedback.textContent = copy.dataset.success;
    } catch {
      feedback.textContent = copy.dataset.error;
    }
  });
}

initLanguage();
initTheme();
initNavigation();
initProjects();
initSkills();
initCopy();
document.getElementById("year").textContent = new Date().getFullYear();
