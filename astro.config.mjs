// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Final site URL. Astro uses it to build absolute URLs
  // (canonical, hreflang, Open Graph, sitemap).
  site: 'https://is-stu.github.io',

  i18n: {
    // Spanish is the main language and lives at the root: /
    defaultLocale: 'es',
    // Supported languages. English lives at /en/
    locales: ['es', 'en'],
    routing: {
      // false = the default locale has NO prefix (/ instead of /es/)
      prefixDefaultLocale: false,
    },
  },

  // Fonts are downloaded from Fontsource at build time and served from
  // this site (self-hosted), so visitors never hit a third-party font CDN.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Geist',
      cssVariable: '--font-sans',
      // Geist is a variable font: one file covers the whole weight range
      weights: ['400 700'],
      styles: ['normal'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Geist Mono',
      cssVariable: '--font-mono',
      weights: [400, 500],
      styles: ['normal'],
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],
});
