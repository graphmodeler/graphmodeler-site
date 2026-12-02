import { createContentLoader } from 'vitepress';
import type { ExampleEntry } from '../../examples/examples.data';

/** The cards of the Polish Examples page: the same as the English loader, read from the Polish pages so that titles, lines and links are Polish. */
declare const data: ExampleEntry[];
export { data };

export default createContentLoader('pl/examples/*/index.md', {
  includeSrc: false,
  render: false,
  excerpt: false,
  transform(pages): ExampleEntry[] {
    return pages
      .filter((page) => !page.frontmatter['draft'])
      .map((page) => ({
        url: page.url,
        title: String(page.frontmatter['title'] ?? ''),
        tagline: String(page.frontmatter['tagline'] ?? ''),
        thumbnail: String(page.frontmatter['thumbnail'] ?? ''),
        order: typeof page.frontmatter['order'] === 'number' ? (page.frontmatter['order'] as number) : null,
      }))
      .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.title.localeCompare(b.title, 'pl'));
  },
});
