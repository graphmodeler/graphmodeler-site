<script setup lang="ts">
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';

// A diagram made by Graph Modeler, shown as a plain picture with a button that opens the interactive version on a page of its own.
// `image` is the SVG as Graphviz drew it (no script), so it loads fast, fits any width and has alt text; `interactive` is the same
// diagram published with SVG post-processing (zoom, pan, filters, hover), which needs the whole window, so it is not shown in a frame.
// Both files are put in content/public/examples/<name>/. Its words follow the language of the page.
// Without `interactive` the picture is only a picture: no link and no button, and only the caption (if any) is shown. Use that on pages
// that are not an example, so the interactive version stays with the examples.
defineProps<{ image: string; interactive?: string; alt: string; caption?: string }>();
const { localeIndex } = useData();
const isPolish = computed(() => localeIndex.value === 'pl');
const open = computed(() => (isPolish.value ? 'Otwórz interaktywny diagram' : 'Open the interactive diagram'));
const note = computed(() =>
  isPolish.value
    ? 'Powiększaj, przesuwaj, filtruj i wskaż ramkę, aby zobaczyć szczegóły. Otwiera się w nowej karcie.'
    : 'Zoom, pan, filter and hover over a box for its details. It opens in a new tab.',
);
</script>

<template>
  <figure class="gm-diagram">
    <a v-if="interactive" class="gm-diagram-picture" :href="withBase(interactive)" target="_blank" rel="noopener" :aria-label="open + ': ' + alt">
      <img :src="withBase(image)" :alt="alt" loading="lazy" decoding="async" />
    </a>
    <span v-else class="gm-diagram-picture">
      <img :src="withBase(image)" :alt="alt" loading="lazy" decoding="async" />
    </span>
    <figcaption v-if="interactive || caption">
      <a v-if="interactive" class="gm-figure-button" :href="withBase(interactive)" target="_blank" rel="noopener">{{ open }}</a>
      <span class="gm-figure-note">{{ caption ?? note }}</span>
    </figcaption>
  </figure>
</template>
