# Translating the site into another language

A prompt to give Claude when the site is to get another language that the app already ships, such as French, Italian or
German. It follows what was decided for the Polish site (`content/pl/`). Fill in the parts in brackets.

## Settle first

- **Who reviews the translation.** Polish was reviewed by a fluent person. If no one fluent can review the new language,
  decide whether the site should have it at all, and say in the prompt that the glossary is machine translated.
- **Formal or informal address** (vous or tu, Sie or du, Lei or tu), and any typographic rules of the language.

## The prompt

```text
Translate the Graph Modeler site into [French] (locale code [fr]), working in
graphmodeler-site on a new branch [french-site] cut from main. Start from the
English pages only; there is no earlier draft.

Glossary: languages/[fr].po in the app's repository. Name every tab, button
and setting the way that file does. [It is machine translated and not
reviewed: flag any term that looks wrong instead of inventing a new one.]

Follow what was decided for the Polish site:
- Every page, at the same address under /[fr]/, with menu, sidebar, search,
  theme labels, 404 page and components translated. Sidebar titles match page titles.
- Legal pages (License, Terms, Privacy, Refunds, Pricing): full courtesy
  translations, each starting with a note that the English version governs,
  linking to it. The license text itself stays English.
- Download: the version, date, names and sizes come from release.json markers;
  text the installers print stays as printed, with a gloss.
- What's new: every version translated.
- Screenshots and example diagrams, viewers and zips stay English.

Language rules: [formal "vous"], [French typography: non-breaking space before
: ; ! ? and inside « »], dates as [28 novembre 2026], anchors as VitePress
slugifies the translated headings.

First, make the code that assumes Polish (components, 404 page, the release
date format, and the app's SITE_LANGUAGES) work for any language, without
changing what the English or Polish pages show. Add [fr] to SITE_LANGUAGES in
the app, but don't commit that change until the French site is published.

Then translate one sidebar group per batch, and give me a short summary after
each batch. No need to wait for me unless something is unclear.

When done: build, the anchor check, a structure comparison of every pair of
English and [French] pages, and a look at a sample of pages in light, dark and
phone width. Commit on the branch; don't push.
```
