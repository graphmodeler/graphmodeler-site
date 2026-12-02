---
# A DRAFT: it is left out of the finished site until this line says false (or is removed). Look at it with `npm run dev`.
draft: false
title: "Zespoły rockowe według dekad i gatunków"
tagline: "131 zespołów w ramkach wewnątrz ramek."
description: "131 zespołów rockowych narysowanych układem osage, w ramce dla każdej dekady od lat 60. do lat 2010. i w ramce dla każdego gatunku wewnątrz niej, z ich grafem wiedzy."
thumbnail: /examples/rock-bands-by-decade/thumbnail.webp
order: 7
facts:
  - "131 zespołów, 6 dekad"
  - "18 gatunków"
  - "układ osage"
---

# Zespoły rockowe według dekad i gatunków

<ExampleFacts />

<!--
NOTE FOR THE AUTHOR: the Knowledge Graph section describes version 1.0.1 and later. Checked in the file: 185 nodes (131 bands, 54 clusters: the page, 6 decades and 47 genre boxes), no edges, 78 KB;
bands per decade: '60s 39, '70s 32, '80s 33, '90s 16, '00s 9, '10s 2; Rock is the biggest genre style with 22 bands. The data was compiled by you from public information on bandtoband.com.
-->

To mapa 131 zespołów rockowych. Jest ramka dla każdej dekady, od lat 60. do lat 2010., a w niej ramka dla każdego gatunku, który miał zespoły w tej dekadzie, z zespołami jako kołami w kolorze gatunku. Pokazuje na pierwszy rzut oka, z jakich gatunków składała się dekada i jak
gatunki pojawiają się i znikają. Dane zostały zebrane ręcznie z publicznie dostępnych informacji w witrynie [bandtoband.com](https://bandtoband.com) i wpisane do arkusza kalkulacyjnego. Nie są eksportem ani kopią danych tej witryny, a witryna nie jest powiązana z tym przykładem.

<ExampleDiagram image="/examples/rock-bands-by-decade/rock-bands-by-decade.svg" interactive="/examples/rock-bands-by-decade/rock-bands-by-decade-interactive.svg" alt="Zespoły rockowe w ramkach: jedna ramka dla każdej dekady, od lat 60. w dół do lat 2010., a w każdej ramka dla każdego gatunku z zespołami tego gatunku jako kolorowymi kołami" caption="Wersja interaktywna otwiera się w nowej karcie, gdzie można ją powiększać, a wskazanie zespołu pokazuje jego szczegóły." />

## Najważniejsze cechy

- **Klastry wewnątrz klastrów.** Zapytanie daje każdemu zespołowi klaster dla jego dekady i podklaster dla jego gatunku, a z nich powstają ramki. Zob. [Grupowanie wierszy w klastry](/pl/docs/sql-extensions/clusters/).
- **Układ osage.** Silnik `osage` pakuje zawartość każdej ramki w wiersze i kolumny, a tryb pakowania dla każdego rodzaju ramki ustala, jak: dekady w jednej kolumnie, a wewnątrz dekady do sześciu gatunków obok siebie. Zob. [Jednostki i pakowanie](/pl/docs/units-and-packing/#układ-osage-i-klastry).
- **Sortowanie.** Ramki i zespoły w nich są uporządkowane według numeru, który zapytanie wpisuje w atrybut, więc dekady biegną od najstarszej w dół, a gatunki następują w kolejności alfabetycznej. Zob. [Symbole zastępcze](/pl/docs/placeholders/).
- **Szczegóły w podpowiedziach.** Podpowiedź każdego zespołu zawiera jego gatunek, pochodzenie, lata aktywności i opis, a podpowiedź każdej ramki gatunku zawiera definicję gatunku, jedno i drugie z innych arkuszy dołączonych przez zapytanie.

## Graf wiedzy

Mapa jako graf wiedzy: 185 węzłów i żadnej krawędzi, 131 zespołów i 54 ramki, a każdy zespół mówi, w której ramce dekady i gatunku jest. Ma około 78 KB, więc warto spojrzeć na liczniki u dołu przeglądarki, zanim się go gdzieś wklei. Program może policzyć to, co obraz tylko pokazuje: lata 60. mają 39 zespołów, lata 70. 32, lata 80. 33, a lata 2010. tylko 2.

<ExampleKnowledgeViewer light="/examples/rock-bands-by-decade/rock-bands-by-decade-knowledge-graph-viewer-light.html" dark="/examples/rock-bands-by-decade/rock-bands-by-decade-knowledge-graph-viewer-dark.html" title="Graf wiedzy zespołów według dekad w przeglądarce Graph Modeler" :height="560" />

Zob. [kartę Graf wiedzy](/pl/docs/knowledge-graph/).

## Pobieranie

<ExampleDownload file="/examples/rock-bands-by-decade/rock-bands-by-decade-example.zip" size="94 KB">
Projekt, arkusz kalkulacyjny i graf wiedzy.
</ExampleDownload>

Dane zostały zebrane ręcznie z publicznych źródeł i są danymi testowymi do nauki. Jeśli używasz Graph Modeler do pracy dla klientów, potrzebna jest [licencja komercyjna](/pl/pricing/); do nauki i własnych projektów jest bezpłatny.
