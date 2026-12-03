// Runs before the stylesheet paints to keep the selected theme on reload.
try {
  if (localStorage.getItem("portfolio.theme") === "dark") {
    document.documentElement.dataset.theme = "dark";
  }
} catch {
  // Storage can be disabled.
}
