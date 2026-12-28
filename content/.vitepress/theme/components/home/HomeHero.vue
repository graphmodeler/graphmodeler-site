<script setup lang="ts">
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';
import release from '../../../release.json';

// The top of the home page: the words on the left, and on the right the Order process example as its rows, its diagram and a line of its
// Knowledge Graph. The words are in the front matter of each home page (home.hero), so each language keeps its own.
const { frontmatter, lang } = useData();
const hero = computed(() => frontmatter.value.home.hero);

// The released version and date, from release.json like the Download pages, so that a release needs no edit here.
const released = computed(() => {
  const date = new Intl.DateTimeFormat(lang.value, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${release.date}T00:00:00Z`),
  );
  return `${hero.value.version} ${release.version}, ${date}${lang.value.startsWith('pl') ? ' r.' : ''}`;
});

// Rows of content/public/examples/order-process-by-hand/, with the row numbers they have there. The names are the example's own.
const rows = [
  { row: 1, node: true, item: 'Order received', label: '', related: '', style: 'Step' },
  { row: 2, node: true, item: 'Credit check', label: '', related: '', style: 'Decision' },
  { row: 3, node: true, item: 'Customers', label: '', related: '', style: 'Store' },
  { row: 4, node: false, item: 'Order received', label: '', related: 'Credit check', style: 'Flow' },
  { row: 5, node: false, item: 'Credit check', label: 'look up', related: 'Customers', style: 'Lookup' },
  { row: 11, node: false, item: 'Credit check', label: 'approved', related: 'Pick items', style: 'Flow' },
];
</script>

<template>
  <header class="gm-hero">
    <div class="gm-wrap gm-hero-grid">
      <div>
        <h1>
          <span class="gm-eyebrow">{{ hero.eyebrow }}</span>
          <span class="gm-line">{{ hero.first }}</span>
          <span class="gm-line gm-accent">{{ hero.second }}</span>
        </h1>
        <p class="gm-lead">{{ hero.lead }}</p>
        <div class="gm-actions">
          <a class="gm-button" :href="withBase(hero.download.link)">{{ hero.download.text }}</a>
          <a class="gm-button gm-quiet" :href="withBase(hero.start.link)">{{ hero.start.text }}</a>
        </div>
        <div class="gm-terms">
          <div>
            <strong>{{ hero.free.title }}</strong>
            {{ hero.free.text }}
          </div>
          <div>
            <strong>{{ hero.paid.title }}</strong>
            {{ hero.paid.text }} <a :href="withBase(hero.paid.link)">{{ hero.paid.linkText }}</a>
          </div>
        </div>
        <p class="gm-open">{{ hero.open }}</p>
        <p class="gm-released">{{ released }} · Windows, macOS, Linux · <a :href="withBase(hero.news.link)">{{ hero.news.text }}</a></p>
      </div>

      <div class="gm-demo">
        <div class="gm-sheet">
          <table>
            <thead>
              <tr>
                <th></th>
                <th>{{ hero.columns.item }}</th>
                <th class="gm-label-column">{{ hero.columns.label }}</th>
                <th>{{ hero.columns.related }}</th>
                <th>{{ hero.columns.style }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="r in rows" :key="r.row">
                <th>{{ r.row }}</th>
                <td><i :class="r.node ? 'gm-node' : 'gm-edge'"></i>{{ r.item }}</td>
                <td class="gm-label-column">{{ r.label }}</td>
                <td>{{ r.related }}</td>
                <td><span>{{ r.style }}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="gm-arrow">↓ {{ hero.drawn }}</p>
        <div class="gm-drawn">
          <img :src="withBase('/examples/order-process-by-hand/order-process.svg')" :alt="hero.alt" width="957" height="164" />
        </div>
        <p class="gm-arrow">↓ {{ hero.published }}</p>
        <div class="gm-json">
          <small>order-process-knowledge-graph.json · RV-KGF</small>
          { <u>"source"</u>: "Credit check", <u>"target"</u>: "Pick items", <u>"style"</u>: "Flow", … }
        </div>
      </div>
    </div>
  </header>
</template>
