<script setup lang="ts">
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';

// What a Knowledge Graph is for: three questions an AI tool answered from the London Underground example
// (home.ask in the front matter of the home page).
const { frontmatter } = useData();
const ask = computed(() => frontmatter.value.home.ask);
</script>

<template>
  <section class="gm-section">
    <div class="gm-wrap">
      <div class="gm-head">
        <h2>{{ ask.heading }}</h2>
        <p>{{ ask.intro }}</p>
      </div>
      <div class="gm-ask">
        <article v-for="card in ask.cards" :key="card.title">
          <h3>{{ card.title }}</h3>
          <p class="gm-about">{{ card.about }}</p>
          <p class="gm-question">{{ card.question }}</p>
          <blockquote>{{ card.answer }}</blockquote>
          <p class="gm-used">{{ card.basis }}</p>
        </article>
      </div>
      <p class="gm-ask-note">{{ ask.note }}</p>
      <p class="gm-more">
        <a :href="withBase(ask.example.link)">{{ ask.example.text }} →</a>
        <a :href="withBase(ask.about.link)">{{ ask.about.text }} →</a>
      </p>
    </div>
  </section>
</template>
