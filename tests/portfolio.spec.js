import { expect, test } from "@playwright/test";

test("navigates to sections and marks the active link", async ({ page }) => {
  await page.goto("./");
  const navigation = page.getByRole("navigation", { name: "Navigation principale" });
  await navigation.getByRole("link", { name: "Projets" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(navigation.getByRole("link", { name: "Projets" })).toHaveAttribute("aria-current", "location");
});

test("opens and closes the mobile menu with keyboard and navigates", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("./");
  const menu = page.locator(".mobile-menu");
  const summary = menu.getByText("Menu", { exact: true });
  const navigation = page.getByRole("navigation", { name: "Navigation principale" });
  const projects = navigation.getByRole("link", { name: "Projets" });
  await expect(projects).toBeHidden();
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toHaveJSProperty("open", true);
  await page.keyboard.press("Tab");
  await expect(projects).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(summary).toBeFocused();
  await expect(menu).toHaveJSProperty("open", false);
  await summary.click();
  await projects.click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator("#projects")).toBeFocused();
  await expect(menu).toHaveJSProperty("open", false);
});

test("switches languages, keeps the section and remembers the preference", async ({ page }) => {
  await page.goto("./#projects");
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/en\/#projects$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { name: "Selected Projects" })).toBeVisible();
  await page.goto("./");
  await expect(page).toHaveURL(/\/en\/$/);
  await page.getByRole("link", { name: "Français" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
});

test("uses the light theme by default and persists the dark theme across locales", async ({ page }) => {
  await page.goto("./");
  const toggle = page.getByRole("button", { name: "Mode sombre" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: "English" }).click();
  const englishToggle = page.getByRole("button", { name: "Dark mode" });
  await expect(englishToggle).toHaveAttribute("aria-pressed", "true");
  await englishToggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("filters projects and expands technical details", async ({ page }) => {
  await page.goto("./#projects");
  const filters = page.getByRole("group", { name: "Filtrer les projets" });
  const cards = page.locator(".project:visible");
  await expect(cards).toHaveCount(3);
  await filters.getByRole("button", { name: "IA", exact: true }).click();
  await expect(cards).toHaveCount(2);
  await expect(filters.getByRole("button", { name: "IA", exact: true })).toHaveAttribute("aria-pressed", "true");
  await filters.getByRole("button", { name: "Data Engineering" }).click();
  await expect(cards).toHaveCount(1);
  await expect(cards.first().getByRole("heading", { name: "SD-KECH" })).toBeVisible();
  const summary = cards.first().locator("summary");
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(cards.first().getByText("Architecture", { exact: true })).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(cards.first().getByText("Architecture", { exact: true })).toBeHidden();
  for (const category of ["Génie logiciel", "Full Stack", "Tous"]) {
    await filters.getByRole("button", { name: category }).click();
    await expect(cards).toHaveCount(3);
  }
});

test("keeps project cards and banners equal with one, two, or three columns", async ({ page }) => {
  await page.goto("./#projects");
  const cards = page.locator(".project:visible");
  await expect(cards).toHaveCount(3);

  for (const [width, rows] of [[320, 3], [768, 2], [1440, 1]]) {
    await page.setViewportSize({ width, height: 900 });
    const layout = await cards.evaluateAll((items) => items.map((card) => {
      const bounds = card.getBoundingClientRect();
      return {
        top: Math.round(bounds.top),
        height: Math.round(bounds.height),
        banner: card.querySelector(".project-art").offsetHeight
      };
    }));
    expect(new Set(layout.map((card) => card.top)).size, width + "px rows").toBe(rows);
    expect(new Set(layout.map((card) => card.height)).size, width + "px card heights").toBe(1);
    expect(layout.map((card) => card.banner)).toEqual([190, 190, 190]);
  }
});

test("opens the SD-KECH gallery and navigates with buttons and keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto("./#projects");
  const trigger = page.locator('[data-gallery="gallery-sd"]');
  await trigger.click();

  const gallery = page.getByRole("dialog", { name: "SD-KECH" });
  await expect(gallery).toBeVisible();
  await expect(gallery.getByRole("button", { name: "Fermer la galerie" })).toBeFocused();
  await expect(gallery.getByRole("img")).toHaveAttribute("src", /\/1\.png$/);
  await expect.poll(() => gallery.getByRole("img").evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);

  await gallery.getByRole("button", { name: "Capture suivante" }).click();
  await expect(gallery.getByRole("img")).toHaveAttribute("src", /\/2\.png$/);
  await page.keyboard.press("ArrowLeft");
  await expect(gallery.getByRole("button", { name: "Capture 1", exact: true })).toHaveAttribute("aria-current", "true");
  await gallery.getByRole("button", { name: "Capture 12", exact: true }).click();
  await expect(gallery.getByRole("img")).toHaveAttribute("src", /\/16\.png$/);
  await page.keyboard.press("ArrowRight");
  await expect(gallery.getByRole("img")).toHaveAttribute("src", /\/1\.png$/);

  await page.keyboard.press("Escape");
  await expect(gallery).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("navigates the Data Engineering filmstrip at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#skills");
  const track = page.getByRole("list", { name: "Data Engineering", exact: true });
  const previous = page.getByRole("button", { name: "Compétences précédentes · Data Engineering", exact: true });
  const next = page.getByRole("button", { name: "Compétences suivantes · Data Engineering", exact: true });

  await expect(track.getByRole("listitem")).toHaveCount(5);
  await expect(previous).toHaveAttribute("aria-disabled", "true");
  await next.focus();
  await page.keyboard.press("Enter");
  await expect.poll(() => track.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await previous.click();
  await expect(previous).toHaveAttribute("aria-disabled", "true");
});

test("copies the professional email address", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("./#contact");
  await page.getByRole("button", { name: "Copier l’adresse" }).click();
  await expect(page.getByText("Adresse copiée.")).toBeVisible();
  const address = await page.locator(".email").textContent();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(address);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("serves complete content and follows the language link", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto("./");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Abdellatif Oumansour");
    await expect(page.locator(".project")).toHaveCount(3);
    await page.locator(".mobile-menu summary").click();
    await expect(page.getByRole("navigation", { name: "Navigation principale" }).getByRole("link", { name: "Contact" })).toBeVisible();
    await page.getByRole("link", { name: "English" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });
});

for (const width of [320, 375, 640, 768, 1024, 1440, 1920]) {
  test("fits both languages at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["./", "./en/"]) {
      await page.goto(path);
      await expect(page.locator(".theme")).toBeVisible();
      const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      await expect.poll(overflow, path).toBeLessThanOrEqual(0);
      if (width === 320 || width === 640) {
        await page.locator(".project-details").evaluateAll((panels) => {
          panels.forEach((panel) => { panel.open = true; });
        });
        await expect.poll(overflow, path + " with project details expanded").toBeLessThanOrEqual(0);
      }
      if (width === 320) {
        // System fonts have different metrics on Windows and Linux.
        await page.addStyleTag({ content: ".nav .brand { font-size: 1.125rem; letter-spacing: normal; }" });
        await expect.poll(overflow, path + " with wider header text").toBeLessThanOrEqual(0);
        await page.locator(".mobile-menu summary").click();
        await expect.poll(overflow, path + " with the menu open").toBeLessThanOrEqual(0);
      }
    }
  });
}

test("resolves internal links and assets, including the 404 recovery links", async ({ page, request, baseURL }) => {
  const origin = new URL(baseURL).origin;
  const seen = new Set();
  for (const path of ["./", "./en/", "./missing/nested/"]) {
    const failures = [];
    const recordFailure = (response) => {
      if (response.status() >= 400 && response.request().resourceType() !== "document") failures.push(response.url());
    };
    page.on("response", recordFailure);
    const response = await page.goto(path);
    expect(response.status()).toBe(path.includes("missing") ? 404 : 200);
    await page.waitForLoadState("networkidle");
    expect(failures).toEqual([]);
    page.off("response", recordFailure);
    const references = await page.locator("a[href], link[href], script[src], img[src]").evaluateAll((nodes) =>
      nodes.map((node) => ({
        url: node.href || node.src,
        localReference: !(node.getAttribute("href") || node.getAttribute("src")).startsWith("https:")
      })));
    for (const { url, localReference } of references) {
      const target = new URL(url);
      if (!localReference || target.origin !== origin || seen.has(url)) continue;
      seen.add(url);
      const check = await request.get(url.split("#")[0]);
      expect(check.ok(), url).toBeTruthy();
      if (target.hash) {
        const targetPage = await page.context().newPage();
        await targetPage.goto(url);
        await expect(targetPage.locator("[id=" + JSON.stringify(decodeURIComponent(target.hash.slice(1))) + "]")).toHaveCount(1);
        await targetPage.close();
      }
    }
  }
});
