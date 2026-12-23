// Makes a text-only social preview card (1200 x 630 PNG) for every article in
// content/insights, at public/og/insights/<slug>.png. The cards use the site's
// paper-and-ink design with the article title and date, and no photographs.
//
// Run after adding or retitling an article, then commit the PNG:
//   npm run og
// Needs Google Chrome installed (it is driven through playwright-core).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = path.join(root, "content", "insights");
const outDir = path.join(root, "public", "og", "insights");
fs.mkdirSync(outDir, { recursive: true });

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function frontmatter(source) {
  const meta = {};
  const block = source.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? "";
  for (const line of block.split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  return meta;
}

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function card({ title, date }) {
  const [y, m, d] = date.split("-").map(Number);
  return `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap">
<style>
html,body{margin:0;width:1200px;height:630px;background:#f4efe6;color:#1a1814}
.wrap{box-sizing:border-box;height:630px;padding:70px 90px 64px;display:flex;flex-direction:column;justify-content:space-between;border-top:14px solid #5fb32d}
.mark{font-family:Fraunces,serif;font-weight:600;font-size:40px;letter-spacing:-0.5px}
.mark span{color:#5fb32d}
h1{font-family:Fraunces,serif;font-weight:500;font-size:64px;line-height:1.12;margin:0;max-width:1020px;letter-spacing:-1px}
p{font-family:-apple-system,"Helvetica Neue",Arial,sans-serif;font-size:26px;margin:0;color:#5c564d}
</style></head><body><div class="wrap">
<div class="mark"><span>Grad</span>Tensor</div>
<h1 id="t">${escape(title)}</h1>
<p>Insights · ${d} ${MONTHS[m - 1]} ${y}</p>
</div></body></html>`;
}

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const file of fs.readdirSync(contentDir).filter((f) => f.endsWith(".md"))) {
  const meta = frontmatter(fs.readFileSync(path.join(contentDir, file), "utf8"));
  await page.setContent(card(meta), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  // Shrink long titles until they fit in four lines.
  await page.evaluate(() => {
    const t = document.getElementById("t");
    let size = 64;
    while (t.getBoundingClientRect().height > size * 1.12 * 4 + 2 && size > 40) t.style.fontSize = `${(size -= 2)}px`;
  });
  const out = path.join(outDir, `${meta.slug}.png`);
  await page.screenshot({ path: out });
  console.log(`${file} -> public/og/insights/${meta.slug}.png`);
}
await browser.close();
