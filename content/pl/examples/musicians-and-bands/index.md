---
# A DRAFT: it is left out of the finished site until this line says false (or is removed). Look at it with `npm run dev`.
draft: false
title: "Muzycy i zespoły: graf rozmieszczony siłowo"
tagline: "Kto grał z kim, na jednym obrazie."
description: "Graf rozmieszczony siłowo z 443 muzykami rockowymi i 131 zespołami, do których dołączyli, z jego grafem wiedzy, dużym plikiem o około 78 000 tokenów."
thumbnail: /examples/musicians-and-bands/thumbnail.webp
order: 4
facts:
  - "443 muzyków, 131 zespołów"
  - "627 połączeń"
  - "układ neato"
---

# Muzycy i zespoły: graf rozmieszczony siłowo

<ExampleFacts />

<!--
NOTE FOR THE AUTHOR: the Knowledge Graph section describes version 1.0.1 and later. Numbers were checked in the file: 575 nodes (131 bands, 443 musicians, 1 legend), 627 edges (397 member, 131 side_project, 92 founder, 7 guest), 288,085 characters compact
(about 77,800 tokens), 416,081 indented; Eric Clapton and Peter Brockbanks are in 6 bands each. The AI story stays on your blog; the page links to it.
-->

To graf 443 muzyków rockowych i 131 zespołów, do których dołączyli. Zespoły to koła w kolorze gatunku, muzycy to małe kształty w kolorze instrumentu, a linie mówią, czy muzyk był członkiem, założycielem, uczestnikiem projektu pobocznego czy gościem. Dane zostały zebrane ręcznie
z publicznie dostępnych informacji w witrynie [bandtoband.com](https://bandtoband.com) i wpisane do arkusza kalkulacyjnego. Nie są eksportem ani kopią danych tej witryny, a witryna nie jest powiązana z tym przykładem.

<ExampleDiagram image="/examples/musicians-and-bands/band-graph.svg" interactive="/examples/musicians-and-bands/band-graph-interactive.svg" alt="Graf rozmieszczony siłowo z zespołami rockowymi i muzykami: zespoły jako koła w kolorze gatunku, muzycy jako małe kształty w kolorze instrumentu, połączeni liniami dla członków, założycieli, projektów pobocznych i gości, w rozgałęzionej sieci" caption="Jest do odkrywania: wersja interaktywna otwiera się w nowej karcie, gdzie można ją powiększać i wskazywać elementy." />

## Najważniejsze cechy

- **Układ siłowy.** Silnik `neato` Graphviz traktuje każde połączenie jak sprężynę i odpycha od siebie niepołączone węzły, więc zespół i jego członkowie skupiają się razem, a muzyk, który dołączył do kilku zespołów, stoi między nimi i przyciąga ich skupiska do siebie. Zob. [Ustawienia](/pl/docs/settings/).
- **Instrumenty jako kształty.** Każda rodzina instrumentów ma własny kształt i kolor: wokal to pomarańczowe elipsy, gitary i bas niebieskie prostokąty, perkusja czerwone romby, instrumenty klawiszowe fioletowe sześciokąty, instrumenty dęte blaszane i drewniane oraz harmonijka turkusowe trójkąty, a skrzypce zielone ośmiokąty.
- **Krótkie nazwy stylów.** Każdy węzeł i każda krawędź powtarzają nazwę swojego stylu, więc SQL zamienia słowa z arkusza kalkulacyjnego na krótkie (`founding_member_of` staje się `founder`), co zmniejsza graf wiedzy.

## Graf wiedzy

Graf jako graf wiedzy: 575 węzłów i 627 krawędzi, około 288 000 znaków w zapisie zwartym, czyli szacunkowo 78 000 tokenów. To duży plik, a liczniki u dołu przeglądarki pokazują, ile będzie kosztował plik, zanim się go gdzieś wklei. Podpowiedzi i etykiety powtarzają to, co mówią już
właściwości, czyli około jednej czwartej pliku; ustawienia Uwzględniaj mogą je przyciąć. Graf może odpowiedzieć na pytania takie jak to, który muzyk jest w największej liczbie zespołów: Eric Clapton i Peter Brockbanks, każdy w sześciu.
Dwa narzędzia AI dostały ten graf z prośbą, aby znalazły w nim historię, o której opowiada wpis [I Let an AI Read My Knowledge Graph](https://exceltographviz.com/blog/posts/ai-reads-my-knowledge-graph.html) (po angielsku).

<ExampleKnowledgeViewer light="/examples/musicians-and-bands/band-knowledge-graph-viewer-light.html" dark="/examples/musicians-and-bands/band-knowledge-graph-viewer-dark.html" title="Graf wiedzy grafu muzyków i zespołów w przeglądarce Graph Modeler" :height="560" />

Zob. [kartę Graf wiedzy](/pl/docs/knowledge-graph/).

## Pobieranie

<ExampleDownload file="/examples/musicians-and-bands/band-example.zip" size="156 KB">
Projekt, arkusz kalkulacyjny i graf wiedzy.
</ExampleDownload>

Jeśli używasz Graph Modeler do pracy dla klientów, potrzebna jest [licencja komercyjna](/pl/pricing/); do nauki i własnych projektów jest bezpłatny.
