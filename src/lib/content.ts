import { marked } from "marked";
import whoChecksSource from "../../content/insights/who-checks-the-ai-v1.2.md?raw";
import proveSafeSource from "../../content/insights/can-you-prove-your-ai-is-safe.md?raw";
import impactSpectrumSource from "../../content/insights/ai-impact-spectrum.md?raw";
import evaluationSource from "../../content/evaluation-services-v1.0.md?raw";

export interface Frontmatter {
  [key: string]: string;
}

/** Splits a Markdown file into its simple key: value frontmatter and body. */
function parse(source: string): { meta: Frontmatter; body: string } {
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { meta: {}, body: source };
  const meta: Frontmatter = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    if (i === -1) continue;
    const key = line.slice(0, i).trim();
    const value = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
    meta[key] = value;
  }
  return { meta, body: match[2] };
}

/**
 * Renders Markdown to HTML. Tables are wrapped in a labelled, focusable
 * region so they can scroll sideways on small screens without breaking
 * the page layout, and keyboard users can scroll them.
 */
function render(body: string): string {
  const html = marked.parse(body, { async: false, gfm: true }) as string;
  let n = 0;
  return html
    .replace(/<table>/g, () => {
      n += 1;
      return `<div class="table-wrap" role="region" aria-label="Table ${n}" tabindex="0"><table>`;
    })
    .replace(/<\/table>/g, "</table></div>");
}

export interface Article {
  slug: string;
  title: string;
  /** Shown only when the article is versioned. */
  version?: string;
  date: string;
  author: string;
  subtitle?: string;
  description: string;
  excerpt: string;
  /** Text-only social preview card for link sharing, made by scripts/generate-og.mjs. Not shown on the page. */
  image: { src: string; width: number; height: number; alt: string };
  html: string;
}

function toArticle(source: string): Article {
  const { meta, body } = parse(source);
  return {
    slug: meta.slug,
    title: meta.title,
    version: meta.version || undefined,
    date: meta.date,
    author: meta.author,
    subtitle: meta.subtitle || undefined,
    description: meta.description,
    excerpt: meta.excerpt,
    image: { src: `/og/insights/${meta.slug}.png`, width: 1200, height: 630, alt: meta.title },
    html: render(body),
  };
}

/** All published articles, newest first. */
export const articles: Article[] = [toArticle(whoChecksSource), toArticle(proveSafeSource), toArticle(impactSpectrumSource)].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export const evaluationHtml = render(parse(evaluationSource).body);

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** Formats an ISO date (2026-12-20) as 20 December 2026, without time zone effects. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
