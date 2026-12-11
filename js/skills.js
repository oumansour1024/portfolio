export function initSkills() {
  document.querySelectorAll(".skill").forEach((skill) => {
    const track = skill.querySelector(".skill-track");
    const controls = skill.querySelector(".skill-controls");
    const [previous, next] = controls.querySelectorAll("button");

    function updateControls() {
      const limit = track.scrollWidth - track.clientWidth;
      controls.hidden = limit <= 1;
      previous.setAttribute("aria-disabled", String(track.scrollLeft <= 1));
      next.setAttribute("aria-disabled", String(track.scrollLeft >= limit - 1));
    }

    controls.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button || button.getAttribute("aria-disabled") === "true") return;
      track.scrollBy({ left: Number(button.dataset.step) * track.clientWidth * 0.8 });
    });

    track.addEventListener("scroll", updateControls, { passive: true });
    if (typeof ResizeObserver === "function") new ResizeObserver(updateControls).observe(track);
    else window.addEventListener("resize", updateControls);
    updateControls();
  });
}
