<script setup lang="ts">
import { ref, computed, watch, onMounted, nextTick } from 'vue'
import { useData } from 'vitepress'
import mediumZoom from 'medium-zoom'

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
    windowTitlePrefix?: string
    zoomHint?: string
    tabs: ShowcaseTab[]
  }>(),
  {
    windowTitlePrefix: 'Graph Modeler',
    zoomHint: 'Click to zoom'
  }
)

const { isDark } = useData()
const activeId = ref(props.tabs[0]?.id ?? '')

const attachZoom = () => {
  nextTick(() => {
    mediumZoom('.gm-screenshot', {
      background: 'var(--vp-c-bg)'
    })
  })
}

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
    <h2>{{ heading }}</h2>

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

    <!-- Desktop Window Frame -->
    <div class="gm-window">
      <div class="gm-window-bar">
        <span class="dot red"></span>
        <span class="dot yellow"></span>
        <span class="dot green"></span>
        <span class="gm-window-title">{{ activeTab.label }}</span>
        <!--<span class="gm-zoom-hint">{{ zoomHint }}</span>-->
      </div>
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
.gm-showcase {
  max-width: 1104px;
  margin: 72px auto;
  padding: 0 24px;
  text-align: center;
}

.gm-showcase h2 {
  font-size: 28px;
  font-weight: 700;
  border: none;
  margin: 0 0 20px;
}

.gm-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  padding: 6px;
  border-radius: 12px;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  margin-bottom: 18px;
}

.gm-tab {
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-2);
  transition: all 0.2s ease;
}

.gm-tab:hover {
  color: var(--vp-c-text-1);
}

.gm-tab.active {
  background-color: var(--vp-c-bg);
  color: var(--vp-c-brand-1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.gm-caption {
  max-width: 680px;
  margin: 0 auto 28px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.gm-window {
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
  box-shadow:
    0 24px 48px -12px rgba(0, 0, 0, 0.18),
    0 0 0 1px color-mix(in srgb, var(--vp-c-brand-1) 12%, transparent);
}

.dark .gm-window {
  box-shadow:
    0 28px 60px -12px rgba(0, 0, 0, 0.65),
    0 0 0 1px rgba(255, 255, 255, 0.06);
}

.gm-window-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background-color: var(--vp-c-bg-alt);
  border-bottom: 1px solid var(--vp-c-divider);
}

.dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
}
.dot.red { background: #ff5f56; }
.dot.yellow { background: #ffbd2e; }
.dot.green { background: #27c93f; }

.gm-window-title {
  margin-left: 8px;
  font-size: 12px;
  font-weight: 500;
  color: var(--vp-c-text-3);
}

.gm-zoom-hint {
  margin-left: auto;
  flex-shrink: 0;
  font-size: 12px;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.gm-screenshot {
  display: block;
  width: 100%;
  height: auto;
  cursor: zoom-in;
}
</style>
