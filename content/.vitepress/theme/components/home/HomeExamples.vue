<script setup lang="ts">
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';
import { data as englishExamples } from '../../../../examples/examples.data';
import { data as polishExamples } from '../../../../pl/examples/examples.data';

// A few examples on the home page. The front matter (home.examples) names them by folder; the title, line and picture are the example's own.
const { frontmatter, localeIndex } = useData();
const words = computed(() => frontmatter.value.home.examples);
const shown = computed(() => {
  const all = localeIndex.value === 'pl' ? polishExamples : englishExamples;
  return (words.value.show as string[]).flatMap((name) => all.filter((example) => example.url.endsWith(`/examples/${name}/`)));
});
</script>

<template>
  <section class="gm-section">
    <div class="gm-wrap">
      <div class="gm-head">
        <h2>{{ words.heading }}</h2>
        <p>{{ words.intro }}</p>
      </div>
      <div class="gm-examples">
        <a v-for="example in shown" :key="example.url" :href="withBase(example.url)">
          <img :src="withBase(example.thumbnail)" alt="" width="960" height="600" loading="lazy" decoding="async" />
          <h3>{{ example.title }}</h3>
          <span>{{ example.tagline }}</span>
        </a>
      </div>
      <p class="gm-more"><a :href="withBase(words.all.link)">{{ words.all.text }} →</a></p>
    </div>
  </section>
</template>
