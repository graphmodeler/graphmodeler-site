<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';

// The box at the end of an example: the files to download and open in Graph Modeler. The file is put in content/public/examples/<name>/.
// Its words follow the language of the page.
defineProps<{ file: string; label?: string; size?: string }>();
const { localeIndex } = useData();
const isPolish = computed(() => localeIndex.value === 'pl');
</script>

<template>
  <div class="gm-download">
    <div>
      <strong>{{ label ?? (isPolish ? 'Pobierz projekt' : 'Download the project') }}</strong>
      <p><slot>{{ isPolish ? 'Projekt i jego dane, do otwarcia w Graph Modeler.' : 'The project and its data, to open in Graph Modeler.' }}</slot></p>
    </div>
    <a class="gm-download-button" :href="file" download>{{ isPolish ? 'Pobierz' : 'Download' }}<span v-if="size"> ({{ size }})</span></a>
  </div>
</template>
