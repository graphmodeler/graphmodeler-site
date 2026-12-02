<script setup lang="ts">
import { computed } from 'vue';
import DefaultTheme from 'vitepress/theme';
import { useRoute, withBase } from 'vitepress';

const { Layout } = DefaultTheme;

// Where someone who followed a bad address most likely wanted to go. A bad address under /pl/ gets the page in Polish.
const english = {
  title: 'That page is not here',
  text: 'The address may have been typed wrongly, or the page may have moved. These are the places people usually want.',
  places: [
    { text: 'Documentation', link: '/docs/', note: 'How every tab of the app works' },
    { text: 'Getting started', link: '/docs/getting-started/', note: 'Build a first graph in a few minutes' },
    { text: 'Download', link: '/download/', note: 'Windows, macOS and Linux' },
    { text: 'Pricing', link: '/pricing/', note: 'Free for personal use; the commercial license' },
    { text: 'Support', link: '/support/', note: 'Common questions, and how to write to me' },
  ],
  orUse: 'Or use',
  search: 'Search',
  atTop: 'at the top of the page, or',
  home: 'start from the home page',
  homeLink: '/',
};

const polish = {
  title: 'Tej strony tu nie ma',
  text: 'Adres mógł zostać źle wpisany albo strona mogła zostać przeniesiona. Oto miejsca, których ludzie zwykle szukają.',
  places: [
    { text: 'Dokumentacja', link: '/pl/docs/', note: 'Jak działa każda karta programu' },
    { text: 'Pierwsze kroki', link: '/pl/docs/getting-started/', note: 'Zbuduj pierwszy graf w kilka minut' },
    { text: 'Pobieranie', link: '/pl/download/', note: 'Windows, macOS i Linux' },
    { text: 'Cennik', link: '/pl/pricing/', note: 'Bezpłatnie do użytku osobistego; licencja komercyjna' },
    { text: 'Pomoc', link: '/pl/support/', note: 'Częste pytania i jak do mnie napisać' },
  ],
  orUse: 'Możesz też użyć funkcji',
  search: 'Szukaj',
  atTop: 'u góry strony albo',
  home: 'zacząć od strony głównej',
  homeLink: '/pl/',
};

const route = useRoute();
const words = computed(() => (route.path.startsWith(withBase('/pl/')) ? polish : english));
</script>

<template>
  <Layout>
    <template #not-found>
      <div class="gm-not-found">
        <p class="gm-not-found-code">404</p>
        <h1 class="gm-not-found-title">{{ words.title }}</h1>
        <p class="gm-not-found-text">{{ words.text }}</p>
        <ul class="gm-not-found-links">
          <li v-for="place in words.places" :key="place.link">
            <a :href="withBase(place.link)">{{ place.text }}</a>
            <span>{{ place.note }}</span>
          </li>
        </ul>
        <p class="gm-not-found-text">
          {{ words.orUse }} <strong>{{ words.search }}</strong> {{ words.atTop }} <a :href="withBase(words.homeLink)">{{ words.home }}</a>.
        </p>
      </div>
    </template>
  </Layout>
</template>
