export function initNavigation() {
  const menu = document.querySelector(".menu");
  const navigation = document.getElementById("primary-links");
  const mobile = matchMedia("(max-width: 59rem)");
  const links = [...navigation.querySelectorAll("a")];
  const targets = links.map((link) => document.getElementById(link.hash.slice(1)));

  function toggle(open) {
    menu.setAttribute("aria-expanded", String(open));
    navigation.hidden = mobile.matches && !open;
  }

  function syncViewport() {
    const focus = document.activeElement;
    menu.hidden = !mobile.matches;
    toggle(false);
    if (mobile.matches && navigation.contains(focus)) menu.focus();
    if (!mobile.matches && focus === menu) links[0].focus();
  }

  menu.addEventListener("click", () => toggle(menu.getAttribute("aria-expanded") === "false"));
  document.querySelector(".nav").addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      toggle(false);
      menu.focus();
    }
  });

  navigation.addEventListener("click", (event) => {
    const index = links.indexOf(event.target.closest("a"));
    if (index < 0 || !mobile.matches || event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
    toggle(false);
    targets[index].tabIndex = -1;
    targets[index].focus({ preventScroll: true });
  });

  let scheduled = false;
  function updateCurrent() {
    scheduled = false;
    const threshold = document.querySelector(".site-header").getBoundingClientRect().bottom + 35;
    let active = targets.findLastIndex((target) => target.getBoundingClientRect().top <= threshold);
    const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
    if (window.scrollY > 0 && remaining <= 2) active = links.length - 1;
    links.forEach((link, index) => {
      if (index === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateCurrent);
  }

  mobile.addEventListener("change", syncViewport);
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  new ResizeObserver(scheduleUpdate).observe(document.querySelector("main"));
  syncViewport();
  updateCurrent();
}
