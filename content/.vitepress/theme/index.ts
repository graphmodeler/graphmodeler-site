import DefaultTheme from 'vitepress/theme';
import { onMounted, watch, nextTick } from 'vue';
import { useRoute } from 'vitepress';
import type { Theme } from 'vitepress';
import Layout from './Layout.vue';
import AppShowcase from './components/AppShowcase.vue';
import ExampleDownload from './components/ExampleDownload.vue';
import ExampleDiagram from './components/ExampleDiagram.vue';
import ExampleFacts from './components/ExampleFacts.vue';
import ExampleGallery from './components/ExampleGallery.vue';
import ExampleKnowledgeViewer from './components/ExampleKnowledgeViewer.vue';
import Explainer from './components/Explainer.vue';
import ExtensionCards from './components/ExtensionCards.vue';
import mediumZoom from 'medium-zoom';
import HomeAsk from './components/home/HomeAsk.vue';
import HomeDownload from './components/home/HomeDownload.vue';
import HomeExamples from './components/home/HomeExamples.vue';
import HomeFacts from './components/home/HomeFacts.vue';
import HomeHero from './components/home/HomeHero.vue';
import HomePricing from './components/home/HomePricing.vue';
import HomeSteps from './components/home/HomeSteps.vue';
import './custom.css';
import './home.css';

const theme: Theme = {
  extends: DefaultTheme,
  Layout,
  // The pieces an example page is made of (see templates/example.md and the Examples part of the README), and those of the home page.
  enhanceApp({ app }) {
    app.component('AppShowcase', AppShowcase);
    app.component('ExampleDownload', ExampleDownload);
    app.component('ExampleDiagram', ExampleDiagram);
    app.component('ExampleFacts', ExampleFacts);
    app.component('ExampleGallery', ExampleGallery);
    app.component('ExampleKnowledgeViewer', ExampleKnowledgeViewer);
    app.component('Explainer', Explainer);
    app.component('ExtensionCards', ExtensionCards);
    app.component('HomeAsk', HomeAsk);
    app.component('HomeDownload', HomeDownload);
    app.component('HomeExamples', HomeExamples);
    app.component('HomeFacts', HomeFacts);
    app.component('HomeHero', HomeHero);
    app.component('HomePricing', HomePricing);
    app.component('HomeSteps', HomeSteps);
  },
  setup() {
    const route = useRoute();
    const initZoom = () => {
      mediumZoom('.vp-doc img:not(.no-zoom)', {
        background: 'var(--vp-c-bg)'
      });
    };

    onMounted(() => initZoom());
    watch(
      () => route.path,
      () => nextTick(() => initZoom())
    );
  }
};

export default theme;
