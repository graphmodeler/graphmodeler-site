<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';

// Four short facts under the top of the home page (home.facts in its front matter).
const { frontmatter } = useData();
const facts = computed(() => frontmatter.value.home.facts);
</script>

<template>
  <div class="gm-facts-band">
    <ul class="gm-wrap">
      <li v-for="fact in facts" :key="fact.title">
        <strong>{{ fact.title }}</strong>
        <span>{{ fact.text }}</span>
      </li>
    </ul>
  </div>
</template>
