# gradtensor.com

Website of GradTensor, the consulting and training division of Sudhanva Labs LLP, Bengaluru.

## Stack

- React + TypeScript, Vite, Tailwind CSS, react-router
- Every route is pre-rendered to static HTML at build time (`src/entry-server.tsx`, `scripts/prerender.mjs`)
- Hosted on Vercel. Redirects and clean URLs are in `vercel.json`

## Content

- `content/insights/*.md` articles (frontmatter: title, slug, version, date, author, description, excerpt)
- `content/evaluation-services-v1.0.md` text of the /evaluation page
- `public/downloads/` downloadable PDFs, versioned in file name and inside the document

To add an article: add a Markdown file, import it in `src/lib/content.ts`, add its URL to `src/routes.ts` and `public/sitemap.xml`, then run `npm run og` to make its text-only preview card in `public/og/insights/` (needs Google Chrome). Articles have no photos on the site.

## Development

```sh
npm install
npm run dev       # development server
npm run build     # build and pre-render to dist/
npm run preview   # serve dist/ with Vercel's URL rules
```
