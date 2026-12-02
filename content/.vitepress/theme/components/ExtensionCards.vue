<script setup lang="ts">
// The cards of the SQL extensions topic: one for each page of the topic. Add a card here when a page is written, in English and in Polish.
// The Polish titles are those of the Polish sidebar (see config.mts). The icons are from Tabler Icons (MIT license), drawn on a 24 by 24 grid.
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';

interface Words {
  title: string;
  text: string;
}

interface Card {
  /** The page's folder under docs/sql-extensions/. */
  slug: string;
  en: Words;
  pl: Words;
  paths: string[];
}

const cards: Card[] = [
  {
    slug: 'clusters',
    en: {
      title: 'Group rows into clusters',
      text: 'Put rows into boxes inside boxes, with two levels or with as many as the data has.',
    },
    pl: {
      title: 'Grupowanie wierszy w klastry',
      text: 'Umieść wiersze w ramkach zagnieżdżonych w ramkach, na dwóch poziomach albo na tylu, ile mają dane.',
    },
    paths: ['M8 8h8v8h-8l0 -8', 'M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12'],
  },
  {
    slug: 'split-labels',
    en: {
      title: 'Split long labels',
      text: 'Break a long label into lines of a chosen length, left, centered or right, as the query makes the row.',
    },
    pl: {
      title: 'Dzielenie długich etykiet',
      text: 'Podziel długą etykietę na wiersze o wybranej długości, wyrównane do lewej, do środka lub do prawej, już podczas tworzenia wiersza przez zapytanie.',
    },
    paths: [
      'M3 19v-14a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2',
      'M11 17h2',
      'M9 12h6',
      'M10 7h4',
    ],
  },
  {
    slug: 'enumerate',
    en: {
      title: 'Enumerate values',
      text: 'Make a row for every number in a range, to fill the gaps in a sequence of years or to build a timeline.',
    },
    pl: {
      title: 'Generowanie sekwencji liczb',
      text: 'Utwórz wiersz dla każdej liczby z zakresu, aby uzupełnić luki w ciągu lat albo zbudować oś czasu.',
    },
    paths: [
      'M3 10l2 -2v8',
      'M9 8h3a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 0 -1 1v2a1 1 0 0 0 1 1h3',
      'M17 8h2.5a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1 -1.5 1.5h-1.5h1.5a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1 -1.5 1.5h-2.5',
    ],
  },
  {
    slug: 'iterate',
    en: {
      title: 'Iterate query results',
      text: 'Run a second query for each value a first query returns, to draw a group of rows for each year, department or customer.',
    },
    pl: {
      title: 'Iteracja wyników zapytań',
      text: 'Uruchom drugie zapytanie dla każdej wartości zwróconej przez pierwsze, aby narysować grupę wierszy dla każdego roku, działu lub klienta.',
    },
    paths: ['M8.5 16a5.5 5.5 0 1 0 -5.5 -5.5v.5', 'M3 16h18', 'M18 13l3 3l-3 3'],
  },
  {
    slug: 'chaining',
    en: {
      title: 'Chain nodes with edges',
      text: 'Turn an ordered list, such as steps, versions or years, into a chain of edges from each value to the next.',
    },
    pl: {
      title: 'Łączenie węzłów w łańcuch',
      text: 'Zamień uporządkowaną listę, na przykład kroków, wersji lub lat, w łańcuch krawędzi od każdej wartości do następnej.',
    },
    paths: ['M15 6.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0', 'M4 17.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0', 'M8.5 15.5l7 -7'],
  },
  {
    slug: 'ranks',
    en: {
      title: 'Align nodes on a rank',
      text: 'Put the nodes of a query level with each other, as a team in one row or the stages of a project in line.',
    },
    pl: {
      title: 'Wyrównywanie węzłów na jednym poziomie',
      text: 'Ustaw węzły zwrócone przez zapytanie na jednym poziomie, na przykład zespół w jednym rzędzie albo etapy projektu w linii.',
    },
    paths: [
      'M4 6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2l0 -12',
      'M14 6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2l0 -6',
    ],
  },
  {
    slug: 'concatenate',
    en: {
      title: 'Concatenate values',
      text: 'Join the rows of a detail query into one value, such as a label that lists the members of a team.',
    },
    pl: {
      title: 'Łączenie wartości',
      text: 'Połącz wiersze zapytania szczegółowego w jedną wartość, na przykład etykietę z listą członków zespołu.',
    },
    paths: ['M12 4l-8 4l8 4l8 -4l-8 -4', 'M4 12l8 4l8 -4', 'M4 16l8 4l8 -4'],
  },
  {
    slug: 'counters',
    en: {
      title: 'Number rows and clusters',
      text: 'Write the number of a row or a cluster into a value, to keep an order or to give each cluster a style of its own.',
    },
    pl: {
      title: 'Numerowanie wierszy i klastrów',
      text: 'Wpisz numer wiersza lub klastra do wartości, aby zachować kolejność albo nadać każdemu klastrowi własny styl.',
    },
    paths: ['M4 12v-3a3 3 0 0 1 3 -3h13m-3 -3l3 3l-3 3', 'M20 12v3a3 3 0 0 1 -3 3h-13m3 3l-3 -3l3 -3', 'M11 11l1 -1v4'],
  },
  {
    slug: 'tree-query',
    en: {
      title: 'Walk a tree',
      text: 'Follow a hierarchy stored as rows, such as an org chart or a route map, down from a starting row or up from it, with a recursive query or TREE QUERY.',
    },
    pl: {
      title: 'Przechodzenie po drzewie',
      text: 'Podążaj za hierarchią zapisaną w wierszach, na przykład schematem organizacyjnym lub mapą tras, w dół lub w górę od wiersza początkowego, za pomocą zapytania rekurencyjnego albo TREE QUERY.',
    },
    paths: [
      'M6 20a2 2 0 1 0 -4 0a2 2 0 0 0 4 0',
      'M16 4a2 2 0 1 0 -4 0a2 2 0 0 0 4 0',
      'M16 20a2 2 0 1 0 -4 0a2 2 0 0 0 4 0',
      'M11 12a2 2 0 1 0 -4 0a2 2 0 0 0 4 0',
      'M21 12a2 2 0 1 0 -4 0a2 2 0 0 0 4 0',
      'M5.058 18.306l2.88 -4.606',
      'M10.061 10.303l2.877 -4.604',
      'M10.065 13.705l2.876 4.6',
      'M15.063 5.7l2.881 4.61',
    ],
  },
];

// The order of the cards, and of the sidebar (see config.mts): the most used first, and a page after the one it builds on.
const order = ['clusters', 'split-labels', 'counters', 'chaining', 'tree-query', 'enumerate', 'ranks', 'iterate', 'concatenate'];

// On a Polish page the cards are in Polish and open the Polish pages.
const { localeIndex } = useData();
const sorted = computed(() => {
  const isPolish = localeIndex.value === 'pl';
  return [...cards]
    .sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug))
    .map((card) => ({
      ...(isPolish ? card.pl : card.en),
      link: `${isPolish ? '/pl' : ''}/docs/sql-extensions/${card.slug}/`,
      paths: card.paths,
    }));
});
</script>

<template>
  <div class="gm-cards">
    <a v-for="card in sorted" :key="card.link" class="gm-card" :href="withBase(card.link)">
      <span class="gm-card-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path v-for="d in card.paths" :key="d" :d="d" />
        </svg>
      </span>
      <span class="gm-card-text">
        <strong>{{ card.title }}</strong>
        <span>{{ card.text }}</span>
      </span>
    </a>
  </div>
</template>
