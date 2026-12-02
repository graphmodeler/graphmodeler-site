---
# A DRAFT: it is left out of the finished site until this line says false (or is removed). Look at it with `npm run dev`.
draft: false
title: "Oś czasu z arkusza kalkulacyjnego"
tagline: "Wydarzenia od początku do końca, rok po roku."
description: "Plan 20 wydarzeń od 2022 do 2030 roku, narysowany od lewej do prawej, z zależnościami między nimi, z dwóch arkuszy skoroszytu, z jego grafem wiedzy."
thumbnail: /examples/timeline-roadmap/thumbnail.webp
order: 8
facts:
  - "20 wydarzeń, 9 lat"
  - "3 zależności"
  - "układ dot, od lewej do prawej"
---

# Oś czasu z arkusza kalkulacyjnego

<ExampleFacts />

<!--
NOTE FOR THE AUTHOR: the Knowledge Graph section describes version 1.0.1 and later. Checked in the file: 43 nodes (9 years, 14 start and 14 finish points for events that span quarters, 6 for events that start and end in the same quarter), 31 edges
(20 events, 3 dependencies, 8 links between the years); by status: Completed 6, On Schedule 4, Planned 9, Behind Schedule 1 (E013 DeltaCloud Integration). 13 KB. The events are made-up test data.
-->

To plan 20 wydarzeń między 2022 a 2030 rokiem. Każde wydarzenie to linia od kwartału, w którym się zaczyna, do kwartału, w którym się kończy, z jego nazwą jako etykietą i z kolorem według jego statusu. Linie przerywane pokazują wydarzenia, które muszą się zakończyć, zanim inne może się zacząć.
Wzdłuż dołu biegnie rząd lat. Dane są zmyślone i zapisane w dwóch arkuszach skoroszytu: wydarzenia z ich kwartałami i zależności między nimi.

<ExampleDiagram image="/examples/timeline-roadmap/timeline-roadmap.svg" interactive="/examples/timeline-roadmap/timeline-roadmap-interactive.svg" alt="Plan od 2022 do 2030 roku: każde wydarzenie to strzałka od kwartału początkowego do kwartału końcowego, w kolorze statusu, ze strzałkami przerywanymi dla zależności i rzędem lat wzdłuż dołu" caption="Wersja interaktywna otwiera się w nowej karcie, gdzie można ją powiększać i wskazywać elementy." />

## Najważniejsze cechy

- **Węzeł dla każdego roku.** `ENUMERATE` liczy od pierwszego roku do ostatniego, więc rok bez wydarzenia też dostaje węzeł, a rząd lat nie ma luk. Zob. [Generowanie sekwencji liczb](/pl/docs/sql-extensions/enumerate/).
- **Wydarzenia jako krawędzie.** Wydarzenie z początkiem i końcem to krawędź między jego dwoma kwartałami, a wydarzenie, które zaczyna się i kończy w tym samym kwartale, to krawędź wracająca do siebie. Status wybiera kolor krawędzi. Zob. [Style](/pl/docs/styles/).
- **Zależności z innego arkusza.** Zapytanie łączy zależności z wydarzeniami i rysuje je jako krawędzie przerywane.
- **Jeden poziom dla każdego roku.** `ITERATE` tworzy grupę dla każdego roku, a `CREATE RANK` ustawia wydarzenia z danego roku w linii, więc stoją w tej samej odległości wzdłuż osi czasu. Zob. [Iteracja wyników zapytań](/pl/docs/sql-extensions/iterate/) i [Wyrównywanie węzłów na jednym poziomie](/pl/docs/sql-extensions/ranks/).
- **Tytuł z danych.** Tytuł powstaje z pierwszego i ostatniego roku, w stylu, który umieszcza go na górze. Zob. [Symbole zastępcze](/pl/docs/placeholders/).

## Graf wiedzy

Plan jako graf wiedzy: 43 węzły i 31 krawędzi, ze statusem przy każdym wydarzeniu. To mały plik, 13 KB. Program może z niego odczytać to, co obraz tylko sugeruje: 6 wydarzeń jest zakończonych, 4 idą zgodnie z planem, 9 jest zaplanowanych, a jedno, DeltaCloud Integration, jest opóźnione.

<ExampleKnowledgeViewer light="/examples/timeline-roadmap/timeline-roadmap-knowledge-graph-viewer-light.html" dark="/examples/timeline-roadmap/timeline-roadmap-knowledge-graph-viewer-dark.html" title="Graf wiedzy planu w przeglądarce Graph Modeler" :height="560" />

Zob. [kartę Graf wiedzy](/pl/docs/knowledge-graph/).

## Pobieranie

<ExampleDownload file="/examples/timeline-roadmap/timeline-roadmap-example.zip" size="24 KB">
Projekt, arkusz kalkulacyjny i graf wiedzy.
</ExampleDownload>

Wydarzenia to zmyślone dane testowe. Jeśli używasz Graph Modeler do pracy dla klientów, potrzebna jest [licencja komercyjna](/pl/pricing/); do nauki i własnych projektów jest bezpłatny.
