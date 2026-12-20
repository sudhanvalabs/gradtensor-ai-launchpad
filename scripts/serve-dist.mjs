// Local preview of the built site with the same URL rules as Vercel:
// clean URLs (/capability serves capability.html), 404.html for unknown paths,
// the redirects from vercel.json, and the /api/contact function.
// Usage: npm run build && npm run preview   (PORT defaults to 4173)
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const port = Number(process.env.PORT || 4173);
const { redirects = [] } = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".png": "image/png", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".pdf": "application/pdf",
  ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".json": "application/json",
};

function matchRedirect(pathname) {
  for (const r of redirects) {
    const pattern = "^" + r.source.replace(/:\w+\*/g, ".*").replace(/:\w+/g, "[^/]+") + "$";
    if (new RegExp(pattern).test(pathname)) return r.destination;
  }
  return null;
}

function send(res, status, file) {
  res.writeHead(status, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
}

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, `http://localhost:${port}`);
    const pathname = decodeURIComponent(url.pathname);

    if (pathname === "/api/contact" && req.method === "POST") {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const { POST } = await import(pathToFileURL(path.join(root, "api", "contact.ts")).href);
      const response = await POST(new Request(url, { method: "POST", body: Buffer.concat(chunks), headers: req.headers }));
      res.writeHead(response.status, { "Content-Type": "application/json" });
      res.end(await response.text());
      return;
    }

    const target = matchRedirect(pathname);
    if (target) {
      res.writeHead(301, { Location: target });
      res.end();
      return;
    }

    const candidates = pathname === "/" ? ["index.html"] : [pathname.slice(1), `${pathname.slice(1)}.html`];
    for (const c of candidates) {
      const file = path.join(dist, c);
      if (file.startsWith(dist) && fs.existsSync(file) && fs.statSync(file).isFile()) return send(res, 200, file);
    }
    send(res, 404, path.join(dist, "404.html"));
  })
  .listen(port, () => console.log(`Preview on http://localhost:${port}`));
