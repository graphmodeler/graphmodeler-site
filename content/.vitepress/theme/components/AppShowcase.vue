<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useData } from 'vitepress'
import mediumZoom, { type Zoom } from 'medium-zoom'

export interface ShowcaseTab {
  id: string
  label: string
  caption: string
  lightSrc: string
  darkSrc: string
  alt: string
}

const props = withDefaults(
  defineProps<{
    heading: string
    intro?: string
    tabs: ShowcaseTab[]
  }>(),
  { intro: '' }
)

const { isDark } = useData()
const activeId = ref(props.tabs[0]?.id ?? '')

let zoom: Zoom | undefined
const attachZoom = () => {
  nextTick(() => {
    zoom?.detach()
    zoom = mediumZoom('.gm-screenshot', {
      background: 'var(--vp-c-bg)'
    })
  })
}
onUnmounted(() => zoom?.detach())

onMounted(() => {
  attachZoom()

  props.tabs.forEach((tab) => {
    const lightImg = new Image()
    lightImg.src = tab.lightSrc
    const darkImg = new Image()
    darkImg.src = tab.darkSrc
  })
})

watch(isDark, () => {
  attachZoom()
})

const activeTab = computed(
  () => props.tabs.find((t) => t.id === activeId.value) ?? props.tabs[0]
)
</script>

<template>
  <section class="gm-showcase">
    <div class="gm-wrap">
      <div class="gm-head">
        <h2>{{ heading }}</h2>
        <p v-if="intro">{{ intro }}</p>
      </div>

      <!-- Interactive Tab Bar -->
      <div class="gm-tabs" role="tablist">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          role="tab"
          :aria-selected="activeId === tab.id"
          :class="['gm-tab', { active: activeId === tab.id }]"
          @click="activeId = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- Active Caption -->
      <p class="gm-caption">{{ activeTab.caption }}</p>

      <img
        v-for="tab in tabs"
        :key="`${tab.id}-${isDark}`"
        v-show="activeId === tab.id"
        :src="isDark ? tab.darkSrc : tab.lightSrc"
        :alt="tab.alt"
        loading="eager"
        decoding="async"
        class="gm-screenshot"
      />
    </div>
  </section>
</template>

<style scoped>
/* A dark band in both themes, so that the pictures of the app stand out. */
.gm-showcase {
  padding: 80px 0;
  background: var(--gm-deep);
  color: var(--gm-deep-ink);
}

.gm-head p {
  color: var(--gm-deep-muted);
}

.gm-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 16px;
  border-bottom: 1px solid #2b424c;
}

.gm-tab {
  padding: 10px 16px;
  border-bottom: 3px solid transparent;
  color: var(--gm-deep-muted);
  font-size: 14px;
  font-weight: 600;
}

.gm-tab:hover {
  color: var(--gm-deep-ink);
}

.gm-tab.active {
  border-bottom-color: #2cb5d1;
  color: var(--gm-deep-ink);
}

.gm-caption {
  max-width: 760px;
  margin-bottom: 20px;
  color: var(--gm-deep-muted);
  font-size: 14px;
  line-height: 1.6;
}

.gm-screenshot {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid #2b424c;
  border-radius: 8px;
  box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.6);
  cursor: zoom-in;
}

@media (max-width: 900px) {
  .gm-showcase {
    padding: 52px 0;
  }
}

@media (max-width: 560px) {
  .gm-tabs {
    gap: 2px;
  }

  .gm-tab {
    padding: 10px 6px;
    font-size: 13px;
  }
}
</style>
