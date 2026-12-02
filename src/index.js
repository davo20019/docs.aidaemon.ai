// aidaemon docs — Cloudflare Worker (multilingual router)

import { layout } from './layout.js';
import { LANGUAGES, uiStrings } from './ui-strings.js';
import enPages from './pages/en.js';
import esPages from './pages/es.js';
import dePages from './pages/de.js';
import ptPages from './pages/pt.js';
import frPages from './pages/fr.js';

const allPages = { en: enPages, es: esPages, de: dePages, pt: ptPages, fr: frPages };
const BASE_URL = 'https://docs.aidaemon.ai';

// Pages write __AIDAEMON_VERSION__ where they name the current release; it is
// filled from where GitHub's /releases/latest redirects (no API rate limit),
// kept ten minutes in this isolate and in the edge cache.
const VERSION_TOKEN = /__AIDAEMON_VERSION__/g;
const FALLBACK_VERSION = '0.25.0';
const RELEASE_CACHE_KEY = 'https://docs.aidaemon.ai/__latest-release';
const RELEASE_TTL_SECS = 600;
let versionMemo = null;

async function latestVersion(ctx) {
  if (versionMemo && Date.now() - versionMemo.at < RELEASE_TTL_SECS * 1000) {
    return versionMemo.version;
  }
  const remember = version => {
    versionMemo = { version, at: Date.now() };
    return version;
  };
  try {
    const cache = caches.default;
    const hit = await cache.match(RELEASE_CACHE_KEY);
    if (hit) return remember(await hit.text());
    const res = await fetch('https://github.com/davo20019/aidaemon/releases/latest', {
      redirect: 'manual',
      headers: { 'user-agent': 'docs.aidaemon.ai' },
    });
    // Machine format: GitHub answers with a redirect to /releases/tag/<tag>.
    const tag = (res.headers.get('location') || '').match(/\/releases\/tag\/v?([^/?#]+)$/);
    if (!tag) return remember(FALLBACK_VERSION);
    const version = decodeURIComponent(tag[1]);
    ctx.waitUntil(cache.put(RELEASE_CACHE_KEY, new Response(version, {
      headers: { 'cache-control': `public, max-age=${RELEASE_TTL_SECS}` },
    })));
    return remember(version);
  } catch {
    return remember(FALLBACK_VERSION);
  }
}

function langPrefix(lang) {
  return lang === 'en' ? '' : `/${lang}`;
}

function pageUrl(slug, lang) {
  const prefix = langPrefix(lang);
  if (slug === '/') return prefix || '/';
  return `${prefix}${slug}`;
}

function generateSitemap() {
  const enP = allPages.en;
  const urls = enP.map(p => {
    const alternates = LANGUAGES.map(l =>
      `    <xhtml:link rel="alternate" hreflang="${l}" href="${BASE_URL}${pageUrl(p.slug, l)}"/>`
    ).join('\n');
    const xdefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}${p.slug === '/' ? '' : p.slug}"/>`;

    return LANGUAGES.map(l => {
      const loc = `${BASE_URL}${pageUrl(p.slug, l)}`;
      return `  <url>
    <loc>${loc}</loc>
    <changefreq>weekly</changefreq>
    <priority>${l === 'en' ? '1.0' : '0.8'}</priority>
${alternates}
${xdefault}
  </url>`;
    }).join('\n');
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    let path = url.pathname.replace(/\/+$/, '') || '/';

    if (path === '/robots.txt') {
      return new Response('User-agent: *\nAllow: /\nSitemap: https://docs.aidaemon.ai/sitemap.xml', {
        headers: { 'content-type': 'text/plain', 'cache-control': 'public, max-age=86400' },
      });
    }

    if (path === '/sitemap.xml') {
      return new Response(generateSitemap(), {
        headers: { 'content-type': 'application/xml', 'cache-control': 'public, max-age=86400' },
      });
    }

    // Extract language from URL path
    const segments = path.split('/').filter(Boolean);
    const firstSegment = segments[0];
    let lang = 'en';
    let slug = path;

    if (firstSegment && LANGUAGES.includes(firstSegment) && firstSegment !== 'en') {
      lang = firstSegment;

      // Strip the language prefix to get the slug
      slug = '/' + segments.slice(1).join('/');
      if (slug === '/') slug = '/';
    }

    // A locale without its own copy of a page serves the English one, in
    // the English page order (the SDK guide, the app pages and the install
    // pages are English only for now).
    const localePages = allPages[lang];
    const pages = localePages && lang !== 'en'
      ? [
          ...allPages.en.map(p => localePages.find(q => q.slug === p.slug) || p),
          ...localePages.filter(q => !allPages.en.some(p => p.slug === q.slug)),
        ]
      : localePages;
    const ui = uiStrings[lang];

    if (!pages || !ui) {
      // Invalid language — fall back to English 404
      const enUi = uiStrings.en;
      return new Response(layout({
        slug: path,
        title: enUi.notFoundTitle,
        description: enUi.notFoundMessage,
        content: () => `<h1>${enUi.notFoundHeading}</h1><p class="lead">${enUi.notFoundMessage}</p><p><a href="/">${enUi.notFoundLink}</a></p>`,
      }, allPages.en, 'en', enUi), {
        status: 404,
        headers: { 'content-type': 'text/html;charset=UTF-8', 'content-language': 'en' },
      });
    }

    const page = pages.find(p => p.slug === slug);
    if (!page) {
      const docsRoot = lang === 'en' ? '/' : `/${lang}/`;
      return new Response(layout({
        slug: slug,
        title: ui.notFoundTitle,
        description: ui.notFoundMessage,
        content: () => `<h1>${ui.notFoundHeading}</h1><p class="lead">${ui.notFoundMessage}</p><p><a href="${docsRoot}">${ui.notFoundLink}</a></p>`,
      }, pages, lang, ui), {
        status: 404,
        headers: { 'content-type': 'text/html;charset=UTF-8', 'content-language': lang },
      });
    }

    const isFallback = lang !== 'en' && !localePages.includes(page);
    const version = await latestVersion(ctx);
    // An English page served under another locale says so on its content,
    // so hyphenation and screen readers use English rules for it.
    const shown = isFallback ? { ...page, contentLang: 'en' } : page;
    const html = layout(shown, pages, lang, ui)
      .replace(/<strong>__AIDAEMON_VERSION__<\/strong>/g, `<strong class="tabular">${version}</strong>`)
      .replace(VERSION_TOKEN, version);
    return new Response(html, {
      headers: {
        'content-type': 'text/html;charset=UTF-8',
        'content-language': isFallback ? 'en' : lang,
        'cache-control': 'public, max-age=60, s-maxage=300',
      },
    });
  },
};
