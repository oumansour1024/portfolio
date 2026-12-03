export function initNavigation() {
  const menu = document.querySelector(".mobile-menu");
  const summary = menu.querySelector("summary");
  const links = [...document.querySelectorAll(".desktop-links a")];
  const mobileLinks = [...menu.querySelectorAll("a")];
  const targets = links.map((link) => document.getElementById(link.hash.slice(1)));
  const header = document.querySelector(".site-header");

  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      summary.focus();
    }
  });

  menu.addEventListener("click", (event) => {
    const index = mobileLinks.indexOf(event.target.closest("a"));
    if (index < 0 || event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
    menu.open = false;
    targets[index].tabIndex = -1;
    targets[index].focus({ preventScroll: true });
  });

  let scheduled = false;
  function updateCurrent() {
    scheduled = false;
    const threshold = header.getBoundingClientRect().bottom + 40;
    const positions = targets.map((target) => target.getBoundingClientRect().top);
    let active = positions.findLastIndex((position) => position <= threshold);
    if (active > 0 && positions[active] === positions[active - 1] && links[active].hash !== location.hash) {
      active -= 1;
    }
    const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
    if (window.scrollY > 0 && remaining <= 2) active = links.length - 1;
    links.forEach((link, index) => {
      for (const item of [link, mobileLinks[index]]) {
        if (index === active) item.setAttribute("aria-current", "location");
        else item.removeAttribute("aria-current");
      }
    });
  }

  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateCurrent);
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("hashchange", scheduleUpdate);
  requestAnimationFrame(scheduleUpdate);
}
