# karlclinckspoor.github.io

My personal site, built with [Astro](https://astro.build) and deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `gh-pages`.

## Editing

| What | Where |
|---|---|
| CV (experience, education, skills) | `src/data/cv.ts` |
| Papers and their summaries | `src/data/papers.ts` |
| Repositories, grouped by theme | `src/data/repos.ts` |
| Blog posts (`YYYY-MM-DD-slug.md`) | `src/content/blog/` |
| Images, PDFs and other static files | `public/` |
| Layout and styles | `src/layouts/`, `src/styles/global.css` |

Set `draft: true` in a post's front matter to keep it out of the build.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```
