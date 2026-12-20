// Build-time pre-render: writes a complete static HTML file for every route,
// with its own title, description, canonical URL and Open Graph tags, so
// search engines and link previews see the full page without running JavaScript.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { render, routes } = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);

function page(url) {
  const { html, head } = render(url);
  return template.replace("<!--head-tags-->", head).replace("<!--app-html-->", html);
}

for (const url of routes) {
  // With cleanUrls on Vercel, /capability is served from capability.html.
  const file = url === "/" ? "index.html" : `${url.slice(1)}.html`;
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page(url));
  console.log(`prerendered ${url} -> dist/${file}`);
}

fs.writeFileSync(path.join(dist, "404.html"), page("/404-not-found"));
console.log("prerendered 404 -> dist/404.html");
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
