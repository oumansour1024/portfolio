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
}
