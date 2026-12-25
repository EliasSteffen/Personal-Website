# elias-steffen.de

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

The domain is set once. In the repository settings under Pages, `elias-steffen.de` is the custom domain. At the DNS provider:

- `elias-steffen.de`: A record `185.199.108.153` (GitHub also offers `.109.153`, `.110.153` and `.111.153`)
- `www`: CNAME record `eliassteffen.github.io`
- Leave the MX records alone, they carry the mail.

Run the workflow again after changing the domain, because the paths change.
