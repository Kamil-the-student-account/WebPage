import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createContext, runInContext } from 'node:vm';
import { buildStructuredData } from './szablony/structured-data.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const PRIVACY_PAGE = 'polityka-prywatnosci.html';
const TEMPLATE_SCRIPTS = [
    'js/routes.js',
    'js/data.js',
    'szablony/components.js',
    'szablony/reviews.js',
    'szablony/pages.js'
];
const PAGE_RENDERERS = {
    '/': 'HomePage',
    '/zbiory-zadan/': 'ProblemSetsPage',
    '/matematyka/': 'MathPage',
    '/fizyka/': 'PhysicsPage',
    '/animacje-fizyka/': 'PhysicsAnimationsPage',
    '/mapa-wiedzy/': 'KnowledgeMapPage',
    '/opinie/': 'ReviewsPage',
    '/o-mnie/': 'AboutPage',
    '/kontakt/': 'ContactPage'
};
const LEGACY_REDIRECT = `<script>
        if (/^#\\/[a-z-]+\\/?$/.test(location.hash)) location.replace(location.hash.slice(2).replace(/\\/?$/, '/'));
    </script>`;

const readText = (file) => readFileSync(join(ROOT, file), 'utf8').replace(/\r\n/g, '\n');
const encodePath = (file) => `/${file.split('/').map(encodeURIComponent).join('/')}`;
const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const pageFile = (route) => `${route.slice(1)}index.html`;
const today = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Warsaw' }).format(new Date());

function loadTemplates() {
    const context = createContext({ PdfEngine: { resolveUrl: encodePath } });
    context.window = context;
    TEMPLATE_SCRIPTS.forEach((file) => runInContext(readText(file), context, { filename: file }));
    return runInContext('({ Pages, ROUTES, SITE_URL })', context);
}

function addAssetVersions(html) {
    return html.replace(/(href|src)="(\/?(?:css|js)\/[^"?]+)(?:\?v=[^"]*)?"/g, (_, attribute, path) => {
        const version = createHash('sha256').update(readText(path)).digest('hex').slice(0, 8);
        return `${attribute}="${path}?v=${version}"`;
    });
}

function toRelativePaths(html, route) {
    const prefix = '../'.repeat(route.split('/').length - 2);
    return html.replace(/(href|src)="\/(?!\/)([^"]*)"/g, (_, attribute, path) => `${attribute}="${prefix + path || './'}"`);
}

function renderPage(layout, { Pages, ROUTES, SITE_URL }, route) {
    const { title, description } = ROUTES[route].pl;
    const values = {
        title: escapeHtml(title),
        description: escapeHtml(description),
        canonical: SITE_URL + route,
        shareImage: `${SITE_URL}/img/logo-kamil-kowalewski-korepetycje.jpg`,
        structuredData: JSON.stringify(buildStructuredData(SITE_URL, route, ROUTES[route])),
        legacyRedirect: route === '/' ? LEGACY_REDIRECT : '',
        content: Pages[PAGE_RENDERERS[route]]()
    };
    const html = layout.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key]);
    return toRelativePaths(addAssetVersions(html), route).replace(/[ \t]+$/gm, '');
}

function readLastModified() {
    if (!existsSync(join(ROOT, 'sitemap.xml'))) return {};
    const entries = readText('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>\s*<lastmod>(.*?)<\/lastmod>/g);
    return Object.fromEntries([...entries].map(([, url, date]) => [url, date]));
}

function writeIfChanged(file, content) {
    const target = join(ROOT, file);
    if (existsSync(target) && readText(file) === content) return false;
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, content);
    return true;
}

function buildSitemap(pages) {
    const urls = pages.map(({ url, lastmod }) => `  <url>
    <loc>${url}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`);
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
}

const templates = loadTemplates();
const layout = readText('szablony/layout.html');
const previousDates = readLastModified();

const documents = [
    ...Object.keys(templates.ROUTES).map((route) => ({
        file: pageFile(route),
        url: templates.SITE_URL + route,
        html: renderPage(layout, templates, route)
    })),
    {
        file: PRIVACY_PAGE,
        url: `${templates.SITE_URL}/${PRIVACY_PAGE}`,
        html: addAssetVersions(readText(PRIVACY_PAGE))
    }
];

const pages = documents.map(({ file, url, html }) => {
    const changed = writeIfChanged(file, html);
    console.log(`${changed ? 'zapisano   ' : 'bez zmian  '} ${file}`);
    return { url, lastmod: changed ? today() : previousDates[url] || today() };
});

writeIfChanged('sitemap.xml', buildSitemap(pages));
