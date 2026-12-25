// @ts-check
import { defineConfig } from 'astro/config'

// The deploy workflow overrides `site` and `base` with whatever GitHub Pages
// reports, so the site works on github.io and on the custom domain.
export default defineConfig({
  site: 'https://info.elias-steffen.de',
  build: { inlineStylesheets: 'always' },
})
