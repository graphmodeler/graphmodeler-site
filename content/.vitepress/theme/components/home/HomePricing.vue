<script setup lang="ts">
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';

// Free beside commercial on the home page (home.pricing in its front matter). It repeats the Pricing page, and must change with it.
const { frontmatter } = useData();
const pricing = computed(() => frontmatter.value.home.pricing);
</script>

<template>
  <section class="gm-section gm-tint">
    <div class="gm-wrap">
      <div class="gm-head">
        <h2>{{ pricing.heading }}</h2>
        <p>{{ pricing.intro }}</p>
      </div>
      <div class="gm-plans">
        <div class="gm-plan">
          <h3>{{ pricing.free.title }}</h3>
          <p class="gm-price">{{ pricing.free.price }}</p>
          <p>{{ pricing.free.text }}</p>
          <a class="gm-button gm-quiet" :href="withBase(pricing.free.link)">{{ pricing.free.button }}</a>
        </div>
        <div class="gm-plan gm-plan-paid">
          <h3>{{ pricing.paid.title }}</h3>
          <p class="gm-price">{{ pricing.paid.price }} <small>{{ pricing.paid.per }}</small></p>
          <p>{{ pricing.paid.text }}</p>
          <a class="gm-button" :href="pricing.paid.link">{{ pricing.paid.button }}</a>
        </div>
      </div>
    </div>
  </section>
</template>
