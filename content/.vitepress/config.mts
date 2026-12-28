import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type HeadConfig } from 'vitepress';

const PUBLIC = fileURLToPath(new URL('../public', import.meta.url));
const EXAMPLES = fileURLToPath(new URL('../examples', import.meta.url));

type SidebarNode = { text?: string; link?: string; items?: SidebarNode[] };

/** The pages of a sidebar in the order it lists them, which is the order of the previous and next buttons. */
function sidebarLinks(items: SidebarNode[] | undefined): string[] {
  return (items ?? []).flatMap((item) => [...(item.link ? [item.link] : []), ...sidebarLinks(item.items)]);
}

/** The heading of a page: its first line that begins with "# ", without the marks of the markdown. Empty when there is none. */
function pageHeading(srcDir: string, link: string): string {
  try {
    const text = readFileSync(join(srcDir, link.replace(/^\//, ''), 'index.md'), 'utf8');
    return (/^# (.+)$/m.exec(text)?.[1] ?? '').replace(/[`*_]/g, '').trim();
  } catch {
    return '';
  }
}

/**
 * The examples that say `draft: true` in their front matter. A draft is written and looked at with `npm run dev`, and is left out of
 * the finished site altogether (no page, no card in the gallery, no entry in the sitemap), so it can be committed half done.
 */
function draftExamples(): string[] {
  try {
    return readdirSync(EXAMPLES, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .filter((entry) => {
        try {
          const text = readFileSync(join(EXAMPLES, entry.name, 'index.md'), 'utf8');
          const front = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1] ?? '';
          return /^draft:\s*true\s*$/m.test(front);
        } catch {
          return false;
        }
      })
      .flatMap((entry) => [`examples/${entry.name}/**`, `pl/examples/${entry.name}/**`]);
  } catch {
    return [];
  }
}
const BUILDING = process.argv.includes('build');

/** The size of a PNG, read from its header, so that a screenshot can say how big it is before it has loaded. */
const pngSizes = new Map<string, { width: number; height: number } | undefined>();
function pngSize(src: string) {
  if (!pngSizes.has(src)) {
    try {
      const bytes = readFileSync(join(PUBLIC, src));
      pngSizes.set(src, { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) });
    } catch {
      pngSizes.set(src, undefined);
    }
  }
  return pngSizes.get(src);
}

/** Gives a screenshot tag its width and height (so the page does not jump as pictures arrive) and loads it only when it is near the screen. */
function describeShot(tag: string): string {
  const src = /\ssrc="(\/shots\/[^"]+\.png)"/.exec(tag)?.[1];
  const size = src && pngSize(src);
  if (!size) return tag;
  const extra = [
    /\swidth=/.test(tag) ? '' : ` width="${size.width}" height="${size.height}"`,
    /\sloading=/.test(tag) ? '' : ' loading="lazy" decoding="async"',
  ].join('');
  return tag.replace(/\s*\/?>$/, `${extra}>`);
}

/**
 * The release on the Download pages. Its version, date, file names and sizes are kept once, in release.json, and a page asks for them with
 * markers such as %%release.version%% or %%release.windows.url%%, which are filled in as the page is built. So the English and the Polish
 * Download pages always name the same release, and a new release is one edit to release.json. A marker that is not in the list below stops
 * the build, as a dead link does, and so does a file name that does not contain the version.
 */
const RELEASE_FILE = fileURLToPath(new URL('./release.json', import.meta.url));
const RELEASE_KINDS = ['windows', 'mac', 'deb', 'appimage'] as const;
type Release = {
  version: string;
  date: string;
  repository: string;
  files: Record<(typeof RELEASE_KINDS)[number], { name: string; size: string }>;
};

/** The value of every marker, for a page in the given language. */
function releaseValues(polish: boolean): Map<string, string> {
  const fail = (why: string): never => {
    throw new Error(`content/.vitepress/release.json: ${why}`);
  };
  let release: Release;
  try {
    release = JSON.parse(readFileSync(RELEASE_FILE, 'utf8'));
  } catch (error) {
    return fail(`cannot be read (${(error as Error).message})`);
  }
  if (!/^\d+\.\d+\.\d+$/.test(release.version ?? '')) fail(`"version" must look like 1.7.0, not "${release.version}"`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(release.date ?? '') || Number.isNaN(Date.parse(release.date))) {
    fail(`"date" must look like 2026-11-28, not "${release.date}"`);
  }
  if (!/^https:\/\//.test(release.repository ?? '')) fail(`"repository" must be the address of the releases repository`);
  const date = new Intl.DateTimeFormat(polish ? 'pl-PL' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${release.date}T00:00:00Z`),
  );
  const values = new Map<string, string>([
    ['version', release.version],
    ['date', polish ? `${date} r.` : date],
    ['page', `${release.repository}/releases/tag/v${release.version}`],
  ]);
  for (const kind of RELEASE_KINDS) {
    const file = release.files?.[kind];
    if (!file?.name || !file.size) fail(`"files" needs "${kind}", with a "name" and a "size"`);
    if (!file.name.includes(release.version)) fail(`the ${kind} file "${file.name}" does not contain the version ${release.version}`);
    values.set(`${kind}.name`, file.name);
    values.set(`${kind}.size`, file.size);
    values.set(`${kind}.url`, `${release.repository}/releases/download/v${release.version}/${file.name}`);
  }
  return values;
}

/** Fills in the %%release.…%% markers of a page. The page's path says its language, which decides how the date is written. */
function fillRelease(src: string, relativePath: string): string {
  const values = releaseValues(relativePath.replace(/\\/g, '/').startsWith('pl/'));
  return src.replace(/%%([^%\s]*)%%/g, (marker, name: string) => {
    const value = name.startsWith('release.') ? values.get(name.slice('release.'.length)) : undefined;
    if (value === undefined) {
      const known = [...values.keys()].map((key) => `%%release.${key}%%`).join(', ');
      throw new Error(`${relativePath}: ${marker} is not a release marker. The markers are: ${known}`);
    }
    return value;
  });
}

const SITE = 'https://graphmodeler.com';

/**
 * The product, its systems and its two prices in a form a search engine or an AI can read without guessing. The home and Pricing pages
 * carry it. It repeats what those pages say, and must change with them.
 */
function softwareApplication(polish: boolean) {
  const pricing = `${SITE}${polish ? '/pl' : ''}/pricing/`;
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE}/#software`,
    name: 'Graph Modeler',
    url: `${SITE}/`,
    description: polish
      ? 'Oprogramowanie do tworzenia diagramów grafów i grafów wiedzy ze skoroszytu, pliku CSV lub bazy danych, rysowanych przez Graphviz.'
      : 'Graph diagramming software that turns a spreadsheet, CSV file or database into Graphviz diagrams and Knowledge Graphs.',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Windows, macOS, Linux',
    offers: [
      {
        '@type': 'Offer',
        name: polish ? 'Użytek osobisty i niekomercyjny' : 'Personal and non-commercial use',
        price: '0',
        priceCurrency: 'USD',
        url: pricing,
      },
      {
        '@type': 'Offer',
        name: polish ? 'Licencja komercyjna, jednorazowo, bez subskrypcji' : 'Commercial license, one-time, no subscription',
        price: '99',
        priceCurrency: 'USD',
        url: pricing,
      },
    ],
  };
}

/** False until the launch: while it is, every page tells search engines to stay away. */
const LAUNCHED = true;

/**
 * The Graph Modeler site, at graphmodeler.com. Every page is a folder with an index page in it, so its address ends in a
 * slash, which is how the app links to it (see docs/website.md in the app's repository for the list of pages).
 */
export default defineConfig({
  cleanUrls: false,
  lastUpdated: false,
  srcExclude: BUILDING ? draftExamples() : [],
  vite: {
    plugins: [
      {
        // Pages are kept once they are made, so with `npm run dev` a change to release.json restarts the server to fill the markers again.
        name: 'graphmodeler-release-file',
        configureServer(server) {
          server.watcher.add(RELEASE_FILE);
          server.watcher.on('change', (file) => {
            if (file.replace(/\\/g, '/') === RELEASE_FILE.replace(/\\/g, '/')) void server.restart();
          });
        },
      },
    ],
  },
  markdown: {
    config(md) {
      // The release markers are filled in before the page is read, so they work in text, links and code blocks alike, and search sees the values.
      const parse = md.parse.bind(md);
      md.parse = (src, env) => parse(src.includes('%%') ? fillRelease(src, env?.relativePath ?? '') : src, env);

      // The screenshots are written as <img> tags and as ![alt](/shots/...) images; both get the same treatment.
      md.core.ruler.push('shot-attributes', (state) => {
        for (const token of state.tokens) {
          if (token.type === 'html_block') token.content = token.content.replace(/<img\b[^>]*>/g, describeShot);
          for (const child of token.children ?? []) {
            if (child.type === 'html_inline') child.content = child.content.replace(/<img\b[^>]*>/g, describeShot);
            if (child.type === 'image') {
              const size = pngSize(child.attrGet('src') ?? '');
              if (!size || !(child.attrGet('src') ?? '').startsWith('/shots/')) continue;
              child.attrSet('width', String(size.width));
              child.attrSet('height', String(size.height));
              child.attrSet('loading', 'lazy');
              child.attrSet('decoding', 'async');
            }
          }
        }
      });
    },
  },

  sitemap: {
    hostname: SITE,
    // The thank-you page is for buyers only (it is noindex), so it does not belong in the list of pages to find. A page that is there in
    // English and in Polish lists both addresses, so that a search engine shows each reader the one in their language.
    transformItems: (items) => {
      const kept = items.filter((item) => !item.url.includes('thanks'));
      const urls = new Set(kept.map((item) => item.url));
      return kept.map((item) => {
        const english = item.url.replace(/^pl\//, '');
        const polish = `pl/${english}`;
        if (!urls.has(english) || !urls.has(polish)) return item;
        return {
          ...item,
          links: [
            { lang: 'en', url: `${SITE}/${english}` },
            { lang: 'pl', url: `${SITE}/${polish}` },
            { lang: 'x-default', url: `${SITE}/${english}` },
          ],
        };
      });
    },
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/app-icon.svg' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' }],
    ['link', { rel: 'icon', sizes: '48x48', href: '/favicon.ico' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#0e7490', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#14181c', media: '(prefers-color-scheme: dark)' }],
    // Until the launch, keep search engines away: set LAUNCHED to true when the site is ready to be found.
    // (The thank-you page has its own noindex, which stays.)
    ...(LAUNCHED ? [] : [['meta', { name: 'robots', content: 'noindex, nofollow' }] as HeadConfig]),
  ],

  // Every page says where it lives and how it should look when its address is shared.
  transformHead({ pageData, siteConfig }) {
    if (pageData.isNotFound) return [];
    const pagePath = `/${pageData.relativePath.replace(/index\.md$/, '')}`;
    const canonicalPath = pageData.frontmatter.canonical ?? pagePath;
    const url = `${SITE}${canonicalPath}`;
    const title = pageData.frontmatter.title ?? pageData.title ?? 'Graph Modeler';
    const description = pageData.frontmatter.description ?? pageData.description;
    const isPolish = pageData.relativePath.startsWith('pl/');

    const head: HeadConfig[] = [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:site_name', content: 'Graph Modeler' }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:image', content: `${SITE}/og-image.png` }],
      ['meta', { property: 'og:image:width', content: '1200' }],
      ['meta', { property: 'og:image:height', content: '630' }],
      ['meta', { property: 'og:image:alt', content: 'Graph Modeler: rows of data in a grid become a graph, drawn by Graphviz' }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
      ['meta', { name: 'twitter:image', content: `${SITE}/og-image.png` }],
      ['meta', { property: 'og:locale', content: isPolish ? 'pl_PL' : 'en_US' }],
    ];
    // A page that is there in both languages names the other one, so that a search engine shows each reader the page in their language.
    // English is the default for a reader of any other language.
    const englishFile = pageData.relativePath.replace(/^pl\//, '');
    const polishFile = `pl/${englishFile}`;
    if (existsSync(join(siteConfig.srcDir, englishFile)) && existsSync(join(siteConfig.srcDir, polishFile))) {
      const englishUrl = `${SITE}/${englishFile.replace(/index\.md$/, '')}`;
      const polishUrl = `${SITE}/${polishFile.replace(/index\.md$/, '')}`;
      head.push(
        ['link', { rel: 'alternate', hreflang: 'en', href: englishUrl }],
        ['link', { rel: 'alternate', hreflang: 'pl', href: polishUrl }],
        ['link', { rel: 'alternate', hreflang: 'x-default', href: englishUrl }]
      );
    }
    // Only the home page says who the site is: the name and logo that a search engine may show beside the address. It also describes the
    // product, with the released version from release.json.
    if (pageData.relativePath === 'index.md' || pageData.relativePath === 'pl/index.md') {
      const release: Release = JSON.parse(readFileSync(RELEASE_FILE, 'utf8'));
      head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              '@id': `${SITE}/${isPolish ? 'pl/' : ''}#website`,
              name: 'Graph Modeler',
              url: `${SITE}/${isPolish ? 'pl/' : ''}`,
              inLanguage: isPolish ? 'pl-PL' : 'en-US',
            },
            {
              '@type': 'Organization',
              '@id': `${SITE}/#organization`,
              name: 'Graph Modeler',
              url: `${SITE}/`,
              logo: `${SITE}/apple-touch-icon.png`,
              contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: 'support@graphmodeler.com' },
            },
            {
              ...softwareApplication(isPolish),
              softwareVersion: release.version,
              dateModified: release.date,
              downloadUrl: `${SITE}${isPolish ? '/pl' : ''}/download/`,
              screenshot: `${SITE}/shots/full-app-light.png`,
            },
          ],
        }),
      ]);
    }
    if (pageData.relativePath === 'pricing/index.md' || pageData.relativePath === 'pl/pricing/index.md') {
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify({ '@context': 'https://schema.org', ...softwareApplication(isPolish) })]);
    }
    return head;
  },

  // The previous and next buttons at the foot of a documentation page name the page by its heading ("The Mappings tab"), as the page itself
  // does, and not by the short words of the sidebar ("Mappings"), which are the names of the tabs. A page that says its own `prev` or `next`
  // in its front matter keeps what it says.
  transformPageData(pageData, { siteConfig }) {
    const isPolish = pageData.relativePath.startsWith('pl/');
    const localeKey = isPolish ? 'pl' : 'root';
    const docsRoot = isPolish ? '/pl/docs/' : '/docs/';
    const localeSidebar = siteConfig.site.locales[localeKey]?.themeConfig?.sidebar as
      | Record<string, SidebarNode[]>
      | undefined;
    const sidebar = localeSidebar?.[docsRoot];
    const link = '/' + pageData.relativePath.replace(/index\.md$/, '');
    const links = sidebarLinks(sidebar);
    const at = links.indexOf(link);
    if (at < 0) return;
    for (const [key, other] of [['prev', links[at - 1]], ['next', links[at + 1]]] as const) {
      if (!other || pageData.frontmatter[key] !== undefined) continue;
      const text = pageHeading(siteConfig.srcDir, other);
      if (text) pageData.frontmatter[key] = { text, link: other };
    }
  },

  // At the launch the site also gets a robots.txt that points to the sitemap. (While it is not launched, no file is written.)
  buildEnd({ outDir }) {
    // The files of a draft example (public/examples/<name>/) are copied as they are, and would be on the site, unlisted but reachable.
    // (The Polish page of a draft is left out by srcExclude; removing its folder here as well does no harm.)
    for (const glob of draftExamples()) rmSync(join(outDir, glob.replace(/\/\*\*$/, '')), { recursive: true, force: true });
    if (!LAUNCHED) return;
    writeFileSync(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      title: 'Graph Modeler',
      description: 'Model a graph in a spreadsheet-style editor, then draw it with Graphviz or publish it as a Knowledge Graph.',

      themeConfig: {
        nav: [
          { text: 'Documentation', link: '/docs/', activeMatch: '/docs/' },
          { text: 'Examples', link: '/examples/', activeMatch: '/examples/' },
          { text: 'Download', link: '/download/' },
          { text: 'Pricing', link: '/pricing/' },
          { text: 'Support', link: '/support/' },
          { text: 'License', link: '/license/' },
        ],

        sidebar: {
          '/docs/': [
            {
              text: 'Start here',
              items: [
                { text: 'Documentation', link: '/docs/' },
                { text: 'Getting started', link: '/docs/getting-started/' },
              ],
            },
            {
              text: 'Navigating the app',
              items: [
                {
                  text: 'The title bar',
                  link: '/docs/title-bar/',
                  collapsed: true,
                  items: [
                    { text: 'Simple mode', link: '/docs/simple-mode/' },
                    { text: 'About', link: '/docs/about/' },
                  ],
                },
                {
                  text: 'The left pane',
                  link: '/docs/left-pane/',
                  collapsed: true,
                  items: [{ text: 'Save a copy for sharing', link: '/docs/sharing/' }],
                },
                {
                  text: 'The tabs',
                  collapsed: false,
                  // The four groups of the tab bar (the pills of the app), as headings that stay open: every page is seen without a click, and a page is found
                  // by the name of its tab, which is how a reader knows it. The app names no group; these names are the site's.
                  items: [
                    {
                      text: 'Data',
                      items: [
                        { text: 'Data', link: '/docs/data/' },
                        { text: 'Mappings', link: '/docs/mappings/' },
                        { text: 'SQL', link: '/docs/sql/' },
                      ],
                    },
                    {
                      text: 'Look',
                      items: [
                        { text: 'Designer', link: '/docs/designer/' },
                        { text: 'Styles', link: '/docs/styles/' },
                      ],
                    },
                    {
                      text: 'Output',
                      items: [
                        { text: 'Diagram', link: '/docs/diagram/' },
                        { text: 'Knowledge Graph', link: '/docs/knowledge-graph/' },
                        { text: 'DOT', link: '/docs/dot/' },
                      ],
                    },
                    {
                      text: 'Configuration',
                      items: [
                        { text: 'Settings', link: '/docs/settings/' },
                        { text: 'SVG', link: '/docs/svg/' },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              text: 'Topics',
              // The topics are in groups that open and close, like the sections above them. A group that holds the page being read is open.
              items: [
                {
                  text: 'Guides',
                  collapsed: true,
                  items: [
                    { text: 'Graph from a CSV file', link: '/docs/from-csv/' },
                    { text: 'Graph from an Excel sheet', link: '/docs/from-spreadsheet/' },
                    { text: 'Graph from a SQLite database', link: '/docs/from-sqlite/' },
                    { text: 'Diagram from an Access database', link: '/docs/from-access/' },
                    { text: 'Knowledge Graph from a spreadsheet', link: '/docs/from-spreadsheet-to-knowledge-graph/' },
                    { text: 'Style nodes and edges', link: '/docs/style-nodes-and-edges/' },
                    { text: 'Several views from one dataset', link: '/docs/views-from-one-dataset/' },
                  ],
                },
                {
                  text: 'Scripting',
                  collapsed: true,
                  items: [
                    { text: 'Placeholders', link: '/docs/placeholders/' },
                    {
                      text: 'SQL extensions',
                      link: '/docs/sql-extensions/',
                      collapsed: true,
                      items: [
                        { text: 'Group rows into clusters', link: '/docs/sql-extensions/clusters/' },
                        { text: 'Split long labels', link: '/docs/sql-extensions/split-labels/' },
                        { text: 'Number rows and clusters', link: '/docs/sql-extensions/counters/' },
                        { text: 'Chain nodes with edges', link: '/docs/sql-extensions/chaining/' },
                        { text: 'Walk a tree', link: '/docs/sql-extensions/tree-query/' },
                        { text: 'Enumerate values', link: '/docs/sql-extensions/enumerate/' },
                        { text: 'Align nodes on a rank', link: '/docs/sql-extensions/ranks/' },
                        { text: 'Iterate query results', link: '/docs/sql-extensions/iterate/' },
                        { text: 'Concatenate values', link: '/docs/sql-extensions/concatenate/' },
                      ],
                    },
                  ],
                },
                {
                  text: 'Output and appearance',
                  collapsed: true,
                  items: [
                    { text: 'Publishing', link: '/docs/publishing/' },
                    { text: 'Units and packing', link: '/docs/units-and-packing/' },
                    { text: 'Fonts', link: '/docs/fonts/' },
                    { text: 'The included Graphviz', link: '/docs/builtin-graphviz/' },
                  ],
                },
                {
                  text: 'Using the app',
                  collapsed: true,
                  items: [
                    { text: 'Find and replace', link: '/docs/find-and-replace/' },
                    { text: 'Languages', link: '/docs/languages/' },
                  ],
                },
                {
                  text: 'Background',
                  collapsed: true,
                  items: [
                    { text: 'Coming from the Excel tool', link: '/docs/from-excel/' },
                    { text: "What's new", link: '/docs/changelog/' },
                  ],
                },
              ],
            },
          ],
        },

        footer: {
          message:
            'Graph Modeler is provided free for personal use. A valid license is required for business or commercial use.<br />' +
            '<a href="/terms/">Terms of Service</a> · <a href="/privacy/">Privacy Policy</a> · <a href="/refunds/">Refund Policy</a>',
          copyright: 'Copyright © 2026 Jeffrey J. Long',
        },
      },
    },

    pl: {
      label: 'Polski',
      lang: 'pl-PL',
      title: 'Graph Modeler',
      description: 'Twórz grafy w edytorze przypominającym arkusz kalkulacyjny, a następnie rysuj je za pomocą Graphviz lub publikuj jako graf wiedzy.',

      themeConfig: {
        nav: [
          { text: 'Dokumentacja', link: '/pl/docs/', activeMatch: '/pl/docs/' },
          { text: 'Przykłady', link: '/pl/examples/', activeMatch: '/pl/examples/' },
          { text: 'Pobieranie', link: '/pl/download/' },
          { text: 'Cennik', link: '/pl/pricing/' },
          { text: 'Pomoc', link: '/pl/support/' },
          { text: 'Licencja', link: '/pl/license/' },
        ],

        sidebar: {
          '/pl/docs/': [
            {
              text: 'Zacznij tutaj',
              items: [
                { text: 'Dokumentacja', link: '/pl/docs/' },
                { text: 'Pierwsze kroki', link: '/pl/docs/getting-started/' },
              ],
            },
            {
              text: 'Poruszanie się po aplikacji',
              items: [
                {
                  text: 'Pasek tytułu',
                  link: '/pl/docs/title-bar/',
                  collapsed: true,
                  items: [
                    { text: 'Tryb prosty', link: '/pl/docs/simple-mode/' },
                    { text: 'O programie', link: '/pl/docs/about/' },
                  ],
                },
                {
                  text: 'Lewy panel',
                  link: '/pl/docs/left-pane/',
                  collapsed: true,
                  items: [{ text: 'Zapisz kopię do udostępnienia', link: '/pl/docs/sharing/' }],
                },
                {
                  text: 'Karty',
                  collapsed: false,
                  items: [
                    {
                      text: 'Dane',
                      items: [
                        { text: 'Dane', link: '/pl/docs/data/' },
                        { text: 'Mapowania', link: '/pl/docs/mappings/' },
                        { text: 'SQL', link: '/pl/docs/sql/' },
                      ],
                    },
                    {
                      text: 'Wygląd',
                      items: [
                        { text: 'Projektant stylów', link: '/pl/docs/designer/' },
                        { text: 'Style', link: '/pl/docs/styles/' },
                      ],
                    },
                    {
                      text: 'Wyniki',
                      items: [
                        { text: 'Diagram', link: '/pl/docs/diagram/' },
                        { text: 'Graf wiedzy', link: '/pl/docs/knowledge-graph/' },
                        { text: 'DOT', link: '/pl/docs/dot/' },
                      ],
                    },
                    {
                      text: 'Konfiguracja',
                      items: [
                        { text: 'Ustawienia', link: '/pl/docs/settings/' },
                        { text: 'SVG', link: '/pl/docs/svg/' },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              text: 'Tematy',
              items: [
                {
                  text: 'Przewodniki',
                  collapsed: true,
                  items: [
                    { text: 'Graf z pliku CSV', link: '/pl/docs/from-csv/' },
                    { text: 'Graf z arkusza Excel', link: '/pl/docs/from-spreadsheet/' },
                    { text: 'Graf z bazy danych SQLite', link: '/pl/docs/from-sqlite/' },
                    { text: 'Diagram z bazy danych Access', link: '/pl/docs/from-access/' },
                    { text: 'Graf wiedzy z arkusza', link: '/pl/docs/from-spreadsheet-to-knowledge-graph/' },
                    { text: 'Stylowanie węzłów i krawędzi', link: '/pl/docs/style-nodes-and-edges/' },
                    { text: 'Kilka widoków z jednego zbioru', link: '/pl/docs/views-from-one-dataset/' },
                  ],
                },
                {
                  text: 'Skrypty',
                  collapsed: true,
                  items: [
                    { text: 'Symbole zastępcze', link: '/pl/docs/placeholders/' },
                    {
                      text: 'Rozszerzenia SQL',
                      link: '/pl/docs/sql-extensions/',
                      collapsed: true,
                      items: [
                        { text: 'Grupowanie wierszy w klastry', link: '/pl/docs/sql-extensions/clusters/' },
                        { text: 'Dzielenie długich etykiet', link: '/pl/docs/sql-extensions/split-labels/' },
                        { text: 'Numerowanie wierszy i klastrów', link: '/pl/docs/sql-extensions/counters/' },
                        { text: 'Łączenie węzłów w łańcuch', link: '/pl/docs/sql-extensions/chaining/' },
                        { text: 'Przechodzenie po drzewie', link: '/pl/docs/sql-extensions/tree-query/' },
                        { text: 'Generowanie sekwencji liczb', link: '/pl/docs/sql-extensions/enumerate/' },
                        { text: 'Wyrównywanie węzłów na jednym poziomie', link: '/pl/docs/sql-extensions/ranks/' },
                        { text: 'Iteracja wyników zapytań', link: '/pl/docs/sql-extensions/iterate/' },
                        { text: 'Łączenie wartości', link: '/pl/docs/sql-extensions/concatenate/' },
                      ],
                    },
                  ],
                },
                {
                  text: 'Wyniki i wygląd',
                  collapsed: true,
                  items: [
                    { text: 'Publikowanie', link: '/pl/docs/publishing/' },
                    { text: 'Jednostki i pakowanie', link: '/pl/docs/units-and-packing/' },
                    { text: 'Czcionki', link: '/pl/docs/fonts/' },
                    { text: 'Dołączony Graphviz', link: '/pl/docs/builtin-graphviz/' },
                  ],
                },
                {
                  text: 'Praca z aplikacją',
                  collapsed: true,
                  items: [
                    { text: 'Znajdź i zamień', link: '/pl/docs/find-and-replace/' },
                    { text: 'Języki', link: '/pl/docs/languages/' },
                  ],
                },
                {
                  text: 'Informacje',
                  collapsed: true,
                  items: [
                    { text: 'Przejście z narzędzia Excel', link: '/pl/docs/from-excel/' },
                    { text: 'Historia zmian', link: '/pl/docs/changelog/' },
                  ],
                },
              ],
            },
          ],
        },

        outlineTitle: 'Na tej stronie',
        docFooter: {
          prev: 'Poprzednia strona',
          next: 'Następna strona',
        },
        returnToTopLabel: 'Powrót na górę',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Motyw',
        langMenuLabel: 'Zmień język',
        lightModeSwitchTitle: 'Przełącz na tryb jasny',
        darkModeSwitchTitle: 'Przełącz na tryb ciemny',
        skipToContentLabel: 'Przejdź do treści',

        footer: {
          message:
            'Graph Modeler jest bezpłatny do użytku osobistego. Użytek komercyjny wymaga odpowiedniej licencji.<br />' +
            '<a href="/pl/terms/">Warunki świadczenia usług</a> · <a href="/pl/privacy/">Polityka prywatności</a> · <a href="/pl/refunds/">Polityka zwrotów</a>',
          copyright: 'Copyright © 2026 Jeffrey J. Long',
        },
      },
    },
  },

  themeConfig: {
    logo: '/app-icon.svg',
    siteTitle: 'Graph Modeler',

    search: {
      provider: 'local',
      options: {
        locales: {
          pl: {
            translations: {
              button: { buttonText: 'Szukaj', buttonAriaLabel: 'Szukaj' },
              modal: {
                noResultsText: 'Brak wyników dla',
                resetButtonTitle: 'Wyczyść zapytanie',
                footer: { selectText: 'aby wybrać', navigateText: 'aby nawigować', closeText: 'aby zamknąć' },
              },
            },
          },
        },
      },
    },

    outline: { level: [2, 3] },
  },
});
