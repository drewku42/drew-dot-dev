# drewmeyer.dev

Minimal personal hub built with Next.js (`output: "export"`), deployed on Vercel at [drewmeyer.dev](https://drewmeyer.dev).

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # static site in out/
npm run preview   # serve out/ on :3001
```

## Editing content

- **Profile, socials, & travel scenes:** edit `content/site.ts` (4K AVIF/WebP scenes live in `public/scenes/`).
- **Writing:** add markdown files to `content/posts/<slug>.md` with `title`, `date`, and `description` frontmatter. Remove `draft: true` to publish (the Writing button appears automatically on `/` once a post is published).
