<script setup lang="ts">
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';

// The last band of the home page (home.end in its front matter).
const { frontmatter } = useData();
const end = computed(() => frontmatter.value.home.end);
</script>

<template>
  <section class="gm-section gm-end">
    <div class="gm-wrap">
      <h2>{{ end.heading }}</h2>
      <p>{{ end.text }}</p>
      <a class="gm-button gm-quiet" :href="withBase(end.link)">{{ end.button }}</a>
    </div>
  </section>
</template>
