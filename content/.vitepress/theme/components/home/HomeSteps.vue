<script setup lang="ts">
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';

// What the app does, in three columns in the colors of its tab groups (home.steps in the front matter of the home page).
const { frontmatter } = useData();
const steps = computed(() => frontmatter.value.home.steps);
</script>

<template>
  <section class="gm-section">
    <div class="gm-wrap">
      <div class="gm-head">
        <h2>{{ steps.heading }}</h2>
        <p>{{ steps.intro }}</p>
      </div>
      <div class="gm-flow">
        <div v-for="column in steps.columns" :key="column.title" class="gm-step">
          <h3>{{ column.title }}</h3>
          <ul>
            <li v-for="item in column.items" :key="item.title">
              <a :href="withBase(item.link)">{{ item.title }}</a>
              {{ item.text }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
