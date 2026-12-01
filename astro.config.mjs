// @ts-check
import { defineConfig } from 'astro/config';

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
});
