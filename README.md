# info.elias-steffen.de

Personal website: a static site built with [Astro](https://astro.build), hosted on GitHub Pages. No database, no tracking, no external requests.

## Pages

- Start page: a phone that turns and opens into four layers while scrolling (`src/story.ts` plays the pictures in `src/assets/phone/`)
- `/apps/`: projects
- `/career/`: jobs, sorted by layer
- `/impressum/`: legal notice

## Edit

- Text, projects, career and links: `src/content.ts`
- Pictures: `src/assets/`
- CV: replace `public/CV_Elias-Steffen.pdf`. The site is public, so leave the phone number out.
- Colours and layout: `src/styles/site.css`

## Run

```bash
npm install
npm run dev
```

`npm run build` checks the types and writes the site to `dist/`.

## Publish

A push to `main` deploys through `.github/workflows/deploy.yml`.

The domain is set once: a CNAME record `info` pointing to `eliassteffen.github.io` at the DNS provider, and `info.elias-steffen.de` as custom domain in the repository settings under Pages. Run the workflow again after setting it, because the paths change.
