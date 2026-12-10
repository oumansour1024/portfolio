import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";

const dist = new URL("../dist/", import.meta.url);
const base = process.env.PORTFOLIO_SITE_URL
  ? new URL(process.env.PORTFOLIO_SITE_URL).pathname.replace(/\/+$/, "") + "/"
  : "/";
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml",
  ".xml": "application/xml", ".png": "image/png", ".pdf": "application/pdf",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif",
  ".txt": "text/plain; charset=utf-8"
};

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://localhost");
    if (base !== "/" && url.pathname === base.slice(0, -1)) {
      response.writeHead(308, { Location: base }).end();
      return;
    }
    // Inside the mount, serve the generated site. Allow an origin-level robots.txt as on Pages.
    const relative = url.pathname.startsWith(base) ? decodeURIComponent(url.pathname.slice(base.length))
      : url.pathname === "/robots.txt" ? "robots.txt" : null;
    let file = relative === null ? "" : relative + (relative === "" || relative.endsWith("/") ? "index.html" : "");
    const target = new URL(file, dist);
    if (!target.href.startsWith(dist.href)) file = "";
    if (file) {
      try {
        const content = await readFile(target);
        response.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" }).end(content);
        return;
      } catch (error) {
        if (!["ENOENT", "ENOTDIR", "EISDIR"].includes(error.code)) throw error;
      }
    }
    response.writeHead(404, { "Content-Type": types[".html"] }).end(await readFile(new URL("404.html", dist)));
  } catch {
    response.writeHead(500).end();
  }
}).listen(Number(process.env.PORTFOLIO_PORT || 4173), "127.0.0.1", () => {
  console.log("Portfolio ready on local port " + (process.env.PORTFOLIO_PORT || 4173));
});
