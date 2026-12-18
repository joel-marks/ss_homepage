// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';
import { unwrapKnownBareUrl } from './src/lib/markdown-fixes.mjs';

const fallbacks = ['ui-sans-serif', 'system-ui', 'sans-serif'];
/** @type {['latin', 'latin-ext']} */
const subsets = ['latin', 'latin-ext'];

// Static site on GitHub Pages at the apex domain: no `base`.
// `trailingSlash: 'always'` + `build.format: 'directory'` reproduce the live
// WordPress URLs exactly (docs/plan.md §3).
export default defineConfig({
  site: 'https://susannahstobart.co.uk',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,

  // The WordPress author archive is not rebuilt (CLAUDE.md D17). In a static
  // build this emits a page with a meta refresh, a canonical and noindex.
  redirects: { '/author/admin/': '/blog/' },

  // Fonts are downloaded and served from this origin at build time, with no
  // runtime request to Google (CLAUDE.md, locked stack). Weights are only those
  // the live site actually renders (docs/design-tokens.md §3).
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Questrial',
      cssVariable: '--font-heading-face',
      weights: [400],
      styles: ['normal'],
      subsets,
      fallbacks,
      display: 'swap',
    },
    {
      provider: fontProviders.google(),
      name: 'Noto Sans',
      cssVariable: '--font-body-face',
      weights: [300, 500, 700],
      styles: ['normal'],
      subsets,
      fallbacks,
      display: 'swap',
    },
    {
      provider: fontProviders.google(),
      name: 'Quicksand',
      cssVariable: '--font-title-face',
      weights: [500, 600],
      styles: ['normal'],
      subsets,
      fallbacks,
      display: 'swap',
    },
  ],

  markdown: {
    // GFM stays on (CLAUDE.md, locked stack). `unwrapKnownBareUrl` undoes the
    // one autolink the live site does not have.
    processor: satteri({ hastPlugins: [unwrapKnownBareUrl()] }),
  },

  vite: { plugins: [tailwindcss()] },
});
