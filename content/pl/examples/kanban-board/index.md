---
# A DRAFT: it is left out of the finished site until this line says false (or is removed). Look at it with `npm run dev`.
draft: false
title: "Tablica kanban z arkusza kalkulacyjnego"
tagline: "Karteczki Post-it® w kolumnach, z wierszy zadań."
description: "Tablica kanban z 49 zadaniami w kolumnach To Do, Doing i Done, narysowana układem osage z arkusza kalkulacyjnego, z jej grafem wiedzy."
thumbnail: /examples/kanban-board/thumbnail.webp
order: 9
facts:
  - "49 zadań, 3 kolumny"
  - "5 rodzajów pracy"
  - "układ osage"
---

# Tablica kanban z arkusza kalkulacyjnego

<ExampleFacts />

To tablica kanban: 49 zadań w trzech kolumnach, `To Do`, `Doing` i `Done`, a każde zadanie ma styl karteczki Post-it® z nazwą, krótkim opisem, ważnością i identyfikatorem.

Kolor karteczki mówi, jaki to rodzaj pracy (nowa funkcja, poprawka błędu, badanie, prośba klienta lub zależność), a legenda na dole je wymienia.

Zadania to zmyślone dane w arkuszu kalkulacyjnym, jeden wiersz dla każdego zadania.

<ExampleDiagram image="/examples/kanban-board/kanban.svg" interactive="/examples/kanban-board/kanban-interactive.svg" alt="Tablica kanban z kolumnami To Do, Doing i Done, każda z kolorowymi karteczkami Post-it® z nazwą zadania, opisem, ważnością i identyfikatorem, a pod nimi legenda pięciu kolorów" caption="Tablica jest wysoka: wersja interaktywna otwiera się w nowej karcie, gdzie można ją powiększać i wskazywać elementy." />

## Najważniejsze cechy

- **Układ osage.** Silnik `osage` Graphviz układa klastry jako ramki i pakuje ich zawartość w wiersze i kolumny, bez rysowania jakichkolwiek krawędzi. Tablica to ramka z trzema ramkami, a każda ramka pakuje swoje karteczki po dwie obok siebie. Zob. [Jednostki i pakowanie](/pl/docs/units-and-packing/#układ-osage-i-klastry).
- **Klastry z danych.** Każde zadanie ma status, a status jest klastrem, do którego trafia, więc zadanie, które przechodzi z Doing do Done, przenosi się do innej kolumny, gdy tablica zostanie narysowana ponownie. Zob. [Grupowanie wierszy w klastry](/pl/docs/sql-extensions/clusters/).
- **Kolory ze stylów.** Każdy rodzaj pracy to styl z kolorem wypełnienia i obramowania, a zapytanie wpisuje rodzaj pracy w nazwę stylu każdej karteczki. Zob. [Style](/pl/docs/styles/).
- **Rodzaje pracy wybierane z listy.** Symbol zastępczy `{worktype}` na początku karty SQL wskazuje listę rodzajów pracy, odczytaną z arkusza kalkulacyjnego, a [lewy panel](/pl/docs/left-pane/) pokazuje ją jako listę, na której można zaznaczyć jeden rodzaj, kilka rodzajów albo (All). Wybór jest zapisywany jako lista rozdzielona przecinkami, na przykład `Bug Fix,Feature Work`, którą odczytuje zapytanie tworzące karteczki, więc tablica pokazuje tylko te karteczki. Wybierz, naciśnij **Uruchom SQL**, a tablica zostanie narysowana ponownie. Zob. [Symbole zastępcze](/pl/docs/placeholders/).
- **Tekst z kilku kolumn.** Etykieta karteczki powstaje z nazwy, opisu, ważności i identyfikatora zadania, z pogrubieniem, kursywą i podziałami wierszy, a SQL dzieli długie wiersze, aby zmieściły się na karteczce. Zob. [Dzielenie długich etykiet](/pl/docs/sql-extensions/split-labels/).

## Graf wiedzy

Tablica jako graf wiedzy: 55 węzłów i żadnej krawędzi. Zadania to węzły, które mówią, w której są kolumnie, więc program może odpowiedzieć na pytania, które obraz tylko pokazuje, na przykład ile zadań jest w To Do (22) i który rodzaj pracy jest największy (badania i rozpoznanie, z 11 zadaniami). To mały plik, 17 KB.

<ExampleKnowledgeViewer light="/examples/kanban-board/kanban-knowledge-graph-viewer-light.html" dark="/examples/kanban-board/kanban-knowledge-graph-viewer-dark.html" title="Graf wiedzy tablicy kanban w przeglądarce Graph Modeler" :height="560" />

Zob. [kartę Graf wiedzy](/pl/docs/knowledge-graph/).

## Pobieranie

<ExampleDownload file="/examples/kanban-board/kanban-example.zip" size="31 KB">
Projekt, arkusz kalkulacyjny i graf wiedzy.
</ExampleDownload>

Projekt wymaga Graph Modeler 1.10.0 lub nowszego, ponieważ jego symbol zastępczy wybiera z listy.

Zadania to zmyślone dane testowe. Jeśli używasz Graph Modeler do pracy dla klientów, potrzebna jest [licencja komercyjna](/pl/pricing/); do nauki i własnych projektów jest bezpłatny.
