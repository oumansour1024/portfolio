export function initProjects() {
  const filters = document.querySelector(".filters");
  const buttons = [...filters.querySelectorAll("button")];
  const projects = [...document.querySelectorAll(".project")];
  const count = document.getElementById("project-count");
  const empty = document.getElementById("project-empty");

  filters.hidden = false;
  filters.addEventListener("click", (event) => {
    const selected = event.target.closest("button");
    if (!selected) return;
    const category = selected.dataset.filter;
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button === selected)));
    let visible = 0;
    projects.forEach((project) => {
      const matches = category === "all" || project.dataset.categories.split(" ").includes(category);
      project.hidden = !matches;
      if (matches) visible += 1;
    });
    empty.hidden = visible !== 0;
    count.textContent = count.dataset.prefix + " (" + visible + ")";
  });

  document.querySelectorAll(".project-gallery-trigger").forEach(initGallery);
}

function initGallery(trigger) {
  const dialog = document.getElementById(trigger.dataset.gallery);
  if (typeof dialog?.showModal !== "function") return;

  const dots = [...dialog.querySelectorAll(".gallery-dot")];
  const caption = dialog.querySelector(".gallery-caption");
  const image = document.createElement("img");
  dialog.querySelector(".gallery-frame").append(image);
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.setAttribute("aria-controls", dialog.id);
  let index = 0;

  function showSlide(next) {
    index = (next + dots.length) % dots.length;
    const slide = dots[index];
    image.alt = slide.dataset.caption;
    image.src = slide.dataset.src;
    caption.textContent = (index + 1) + " / " + dots.length + " · " + slide.dataset.caption;
    dots.forEach((dot, position) => {
      if (position === index) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }

  trigger.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    showSlide(0);
  });
  dialog.querySelector(".gallery-close").addEventListener("click", () => dialog.close());
  dialog.querySelector(".gallery-previous").addEventListener("click", () => showSlide(index - 1));
  dialog.querySelector(".gallery-next").addEventListener("click", () => showSlide(index + 1));
  dots.forEach((dot, position) => dot.addEventListener("click", () => showSlide(position)));
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(index + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      dialog.close();
    }
  });
  dialog.addEventListener("close", () => trigger.focus({ preventScroll: true }));
}
