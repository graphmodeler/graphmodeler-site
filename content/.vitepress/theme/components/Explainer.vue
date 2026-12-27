<script setup lang="ts">
import { computed } from 'vue';
import { withBase } from 'vitepress';

// An animated explainer: a page of its own in content/public/explainers/<name>/, which plays like a short silent video. In a frame it shows its
// player only, and follows the light and dark switch of this page by itself. The words beneath it (the slot) are for anyone who would rather
// read, and for search.
const props = defineProps<{ name: string; title: string; heading: string; intro?: string }>();
const src = computed(() => withBase(`/explainers/${props.name}/index.html`));
</script>

<template>
  <section class="gm-explainer">
    <h2>{{ heading }}</h2>
    <p v-if="intro" class="gm-explainer-intro">{{ intro }}</p>
    <iframe :src="src" :title="title" loading="lazy" allow="fullscreen"></iframe>
    <div class="gm-explainer-words"><slot /></div>
  </section>
</template>

<style scoped>
.gm-explainer {
  max-width: 1104px;
  margin: 72px auto;
  padding: 0 24px;
}

.gm-explainer h2 {
  font-size: 28px;
  font-weight: 700;
  text-align: center;
  border: none;
  margin: 0 0 12px;
  padding: 0;
}

.gm-explainer-intro {
  max-width: 680px;
  margin: 0 auto 28px;
  text-align: center;
  font-size: 15px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.gm-explainer iframe {
  display: block;
  width: 100%;
  height: clamp(560px, 60vw, 660px);
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: #ffffff;
  box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.18);
}

.dark .gm-explainer iframe {
  box-shadow: 0 28px 60px -12px rgba(0, 0, 0, 0.65);
}

.gm-explainer-words {
  max-width: 760px;
  margin: 20px auto 0;
  font-size: 14px;
  color: var(--vp-c-text-2);
}

@media (max-width: 640px) {
  .gm-explainer {
    padding: 0;
  }
}
</style>
