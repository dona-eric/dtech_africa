// vite.config.js
import { defineConfig, loadEnv } from 'vite';

// Pages publiques du site, pour le sitemap (chemin, priorité, fréquence de mise à jour)
const SITEMAP_PAGES = [
  ['/', '1.0', 'weekly'],
  ['/services', '0.9', 'monthly'],
  ['/formations', '0.9', 'weekly'],
  ['/partenaires', '0.8', 'monthly'],
  ['/projects', '0.8', 'monthly'],
  ['/about', '0.7', 'monthly'],
  ['/insights', '0.6', 'weekly'],
  ['/contact', '0.7', 'yearly'],
];

/**
 * SEO dépendant du nom de domaine, piloté par la variable VITE_SITE_URL du fichier .env :
 *  - ajoute dans index.html l'URL canonique, les URL absolues des aperçus de partage et les données structurées ;
 *  - génère robots.txt et sitemap.xml au moment du build.
 * Sans VITE_SITE_URL, le site fonctionne normalement mais sans ces éléments (un avertissement s'affiche au build).
 */
function seoPlugin(siteUrl) {
  const url = siteUrl ? siteUrl.replace(/\/+$/, '') : '';
  return {
    name: 'dtech-seo',
    transformIndexHtml() {
      if (!url) return [];
      const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' });
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: `${url}/` }, injectTo: 'head' },
        meta({ property: 'og:url', content: `${url}/` }),
        meta({ property: 'og:image', content: `${url}/og-image.jpg` }),
        meta({ name: 'twitter:image', content: `${url}/og-image.jpg` }),
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'DTech-Africa',
            alternateName: 'Digital Technology of Africa',
            url: `${url}/`,
            logo: `${url}/favicon-512.png`,
            description:
              'Solutions numériques sur mesure (web, mobile, data & IA, cloud) et formations tech au Bénin et en Afrique.',
            address: { '@type': 'PostalAddress', addressLocality: 'Abomey-Calavi', addressRegion: 'Atlantique', addressCountry: 'BJ' },
            sameAs: ['https://www.linkedin.com/company/dtech-africa', 'https://www.facebook.com/dtech.afrik'],
          }),
          injectTo: 'head',
        },
      ];
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const robots = ['User-agent: *', 'Allow: /', ...(url ? ['', `Sitemap: ${url}/sitemap.xml`] : [])].join('\n') + '\n';
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      if (!url) {
        this.warn('VITE_SITE_URL absent du fichier .env : pas de sitemap ni d’URL canonique générés (voir .env.example).');
        return;
      }
      const entries = SITEMAP_PAGES.map(
        ([path, priority, freq]) =>
          `  <url>\n    <loc>${url}${path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
      ).join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return {
    plugins: [seoPlugin(env.VITE_SITE_URL)],
    build: {
      rollupOptions: {
        onwarn(warning, warn) {
          // Avertissement sans conséquence émis par react-router v7 ("use client" ignoré hors React Server Components)
          if (warning.code === 'MODULE_LEVEL_DIRECTIVE' && warning.message.includes('use client')) return;
          warn(warning);
        },
      },
    },
  };
});
