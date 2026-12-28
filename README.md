# graphmodeler-site

The website and documentation of Graph Modeler, at https://graphmodeler.com. Built with VitePress and published with GitHub
Pages. This repository holds the site only; the app's source is in a private repository.

## Working on it

```
npm install
npm run dev        # the site at http://localhost:5173, which updates as pages change
npm run build      # the finished site, in content/.vitepress/dist
npm run preview    # the finished site, served the way it will be
```

Node 24 is used. The pages are in `content/`.

## How the pages are laid out

- **A folder for every page.** A page is `content/docs/data/index.md`, and its address is `/docs/data/`. The app links to the
  address with the closing slash, so no link is answered with a redirect. Keep it that way for a new page, and link to other
  pages with the closing slash too.
- **The addresses the app uses** are the help buttons of its tabs and its About page: `/docs/data/`, `/docs/mappings/`, `/docs/sql/`,
  `/docs/designer/`, `/docs/styles/`, `/docs/diagram/`, `/docs/knowledge-graph/`, `/docs/dot/`, `/docs/settings/`, `/docs/svg/`
  and `/docs/about/`, and also the home page, `/download/`, `/license/`, `/pricing/` and `/docs/builtin-graphviz/`. When the
  app shows Polish, it opens all of these under `/pl/` (`/pl/docs/data/`, `/pl/pricing/`). Do not rename these without
  changing the app.
- **Every page has its own `description`** in its front matter, for search engines and shared links.
- **Screenshots** are in `content/public/shots/`, each in a light and a dark version, shown with the classes `shot shot-light`
  and `shot shot-dark` (see `content/.vitepress/theme/custom.css`).
- **Wording is original.** Nothing is copied from Graphviz's documentation; link to Graphviz's own page where an attribute
  needs explaining.

## The home page

`content/index.md` and `content/pl/index.md` hold its words, in the front matter under `home:`. The sections are the `Home…`
components in `content/.vitepress/theme/components/home/`, with their styles in `theme/home.css`; `AppShowcase` shows the
screenshots, and the English page has an explainer. The example at the top is the rows, diagram and Knowledge Graph of
`order-process-by-hand`, and the three examples lower down are named in `home.examples.show`. The licensing words repeat
the Pricing page, and change with it. The share picture, `content/public/og-image.png`, shows the same example.

The questions and answers in `HomeAsk` are shortened from the test answers in the London Underground download. When that document
or the data changes, check them again.

## A new release

The version, date, file names and sizes on the Download pages are kept once, in `content/.vitepress/release.json`. The English
page (`content/download/`) and the Polish one (`content/pl/download/`) ask for them with markers, which are filled in when the
site is built, so the two always name the same release.

```json
{
  "version": "1.7.0",
  "date": "2026-11-28",
  "repository": "https://github.com/graphmodeler/graphmodeler-releases",
  "files": {
    "windows": { "name": "Graph-Modeler-Setup-1.7.0.exe", "size": "122 MB" },
    ...
  }
}
```

On release day, change `version`, `date` (written year-month-day) and the `name` and `size` of each of the four files
(`windows`, `mac`, `deb`, `appimage`), then add the What's new entry in both languages.

| Marker | Becomes |
| --- | --- |
| `%%release.version%%` | `1.7.0` |
| `%%release.date%%` | `November 28, 2026` on an English page, `28 listopada 2026 r.` on a Polish one |
| `%%release.page%%` | The address of the release on GitHub (`…/releases/tag/v1.7.0`) |
| `%%release.windows.name%%` | The file name. Also `mac`, `deb` and `appimage`. |
| `%%release.windows.url%%` | The address to download the file. Also `mac`, `deb` and `appimage`. |
| `%%release.windows.size%%` | The size as written in the file, such as `122 MB`. Also `mac`, `deb` and `appimage`. |

Markers work anywhere on a page, in text, links and code blocks. The build stops with a message when a page has a marker that is
not in this list, when a value is missing or has the wrong form, or when a file name does not contain the version. With
`npm run dev`, saving `release.json` restarts the server so the pages show the new values.

## Another language

The Polish pages are in `content/pl/`. To add another language the app ships, start from the prompt in
`templates/translate-site.md`, which records what was decided for Polish.

## The examples

The **Examples** page (`content/examples/`, the menu item "Examples") is a gallery: a card for each example, with a picture, a title and one line. Each example is a short page: what was drawn, the diagram, the key aspects with links to the documentation, the Knowledge Graph in a viewer, and a zip to download. It is meant to show, not to teach: the downloaded project is the how-to.

- **A new example:** copy `templates/example.md` to `content/examples/<short-name>/index.md` and fill it in. Its card appears on the gallery, in the order given by `order`.
- **Drafts:** `draft: true` in the front matter leaves the example out of the finished site altogether (no page, no card, no sitemap entry), so a half-finished one can be committed. Look at it with `npm run dev`. Its files in `content/public/examples/` are left out too (the build deletes them), but a committed draft can be read in this public repository.
- **The pieces** (`content/.vitepress/theme/components/`): `<ExampleGallery />` (the cards), `<ExampleFacts />` (the small facts from `facts` in the front matter), `<ExampleDiagram image interactive alt />` (a plain SVG picture on white, with a button that opens the interactive one in a new tab), `<ExampleKnowledgeViewer light dark title />` (the app's Knowledge Graph viewer with a published Knowledge Graph in it, in a sandboxed frame; it shows the page that matches the site's theme) and `<ExampleDownload file size />` (the box with the download).
- **Files** go in `content/public/examples/<short-name>/`: the diagram published twice, as `diagram.svg` with SVG post-processing off (the picture on the page) and as `diagram-interactive.svg` with it on (zoom, filters and hover, opened in a new tab; it is not framed in the page, because its controls need the whole window and a frame would capture the mouse wheel), the Knowledge Graph (`.json`) and its two viewer pages, the thumbnail and the `.zip`.
- **Pictures in nodes:** a published SVG only links to its pictures (`images/person.png`), and a page cannot load the links, so the two SVGs are made with the pictures put into them (the app's own code does that for the Diagram tab; see the notes of the context diagram example).
- **Thumbnails** are 960 by 600 WebP images, cropped from the diagram so that its best part fills the card (a few tens of KB each; the SVGs are too big for a gallery). They were made by showing the SVG in a browser window of that size and saving the picture.
- **The Knowledge Graph viewer pages** are made with `node tools/make-knowledge-viewer.mjs <file.json> <output folder> <name>` in the app's repository (it writes `<name>-light.html` and `<name>-dark.html`). They are a copy of the app's viewer, so make them again after the viewer changes.
- **Zips** are made with `node tools/make-zip.mjs <folder> <output.zip>` in the app's repository, because Windows PowerShell's `Compress-Archive` writes backslashes, which Mac and Linux unpack into one flat folder. An exchange file from the Excel tool is turned into a project with `node tools/convert-exchange.mjs`.
- **Wording:** descriptive and plain ("This is a ..."), with a few numbers that were checked in the file. The stories behind an example belong on the blog of the Excel tool, which the page can link to.

## The explainers

An explainer is an animation that plays like a short silent video. Each is one HTML file, `content/public/explainers/<name>/index.html`, with its
fonts beside it in `content/public/explainers/fonts/` (Inter and IBM Plex Sans, both under the SIL Open Font License), so nothing is loaded from another site.

- **On a page:** `<Explainer name heading intro title />`, with the steps in words between its tags. In a frame, the file shows its player only and follows the
  light and dark switch of the site. The home page has `excel-to-diagram`.
- **By itself:** the file is also a whole page, at `/explainers/<name>/index.html`. It is `noindex`, so that a search leads to the page around it.
- `how-it-draws` and `spreadsheet-to-answers` are not on any page yet, but anyone with the address can open them once the site is published.
- The app's screens in an explainer are drawn, not screenshots. The file's own page says so; its player in a frame does not. When the app changes, look at
  whether they still match.

## Search engines

The site can be found by search engines: `LAUNCHED` in `content/.vitepress/config.mts` is `true`. Only the thank-you page is `noindex`.

## Publishing

Pushing to `main` builds the site and publishes it (`.github/workflows/deploy.yml`). The custom domain is set by
`content/public/CNAME`, and needs the domain's DNS pointed at GitHub Pages and Pages turned on for the repository.
