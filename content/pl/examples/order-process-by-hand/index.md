---
# Ready to publish (draft: false). Set it to true to keep it out of the finished site.
draft: false
title: "Proces zamówienia narysowany ręcznie"
tagline: "Bez SQL: każdy wiersz wpisany w siatkę."
description: "Diagram przepływu procesu zamówienia wpisany w Graph Modeler wiersz po wierszu, bez SQL i bez arkusza kalkulacyjnego, z jego grafem wiedzy."
thumbnail: /examples/order-process-by-hand/thumbnail.webp
order: 1
facts:
  - "6 węzłów, 5 krawędzi"
  - "układ dot, od lewej do prawej"
  - "wpisany ręcznie, bez SQL"
---

# Proces zamówienia narysowany ręcznie

<ExampleFacts />

<!--
NOTE FOR THE AUTHOR: the Knowledge Graph section describes version 1.0.1 and later. Numbers were checked in the file: 7 nodes (one of them the Warehouse cluster), 5 edges, 1,431 characters compact (about 390 tokens). The data is the order process used across the documentation.
-->

To diagram przepływu procesu zamówienia: zamówienie zostaje przyjęte, sprawdzenie kredytowe wyszukuje klienta i przekazuje zatwierdzone zamówienie do magazynu, gdzie jest kompletowane i pakowane, a potem zostaje wysłane. Jest wpisany w siatkę wiersz po wierszu. Nie stoi za nim żaden SQL ani arkusz kalkulacyjny,
i tak właśnie powstaje mały diagram.

<ExampleDiagram image="/examples/order-process-by-hand/order-process.svg" interactive="/examples/order-process-by-hand/order-process-interactive.svg" alt="Diagram przepływu: Order received, potem romb Credit check, który wyszukuje Customers i po zatwierdzeniu przekazuje zamówienie do ramki Warehouse z Pick items i Pack order, a potem do Ship order" caption="Otwiera się w nowej karcie, gdzie można go powiększać i wskazywać elementy." />

## Najważniejsze cechy

- **Wiersze, nie ramki.** Wiersz z jedną pozycją to węzeł. Wiersz z pozycją i pozycją powiązaną to krawędź od pierwszej do drugiej. Cały diagram to czternaście wierszy poniżej. Zob. [kartę Dane](/pl/docs/data/).
- **Style decydują o wyglądzie.** Step, Decision i Store to style węzłów, a Flow i Lookup to style krawędzi. Zmień styl, a każdy węzeł lub każda krawędź, która go używa, zmieni się razem z nim. Zob. [Style](/pl/docs/styles/).
- **Klaster to para wierszy.** Ramkę Warehouse tworzy wiersz, który ją otwiera (`cluster_Warehouse {`), i wiersz, który ją zamyka (`}`); węzły między nimi są w środku. Zob. [Klastry](/pl/docs/data/#klastry).
- **Wiersz może być komentarzem.** Ostatni wiersz ma znacznik `#`, więc jest zachowany, ale pomijany.

<img class="shot shot-light" src="/shots/data-light.png" alt="Karta Dane: wiersze procesu zamówienia, z pozycją, etykietą, pozycją powiązaną i stylem każdego z nich">
<img class="shot shot-dark" src="/shots/data-dark.png" alt="Karta Dane w ciemnym motywie: wiersze procesu zamówienia, z pozycją, etykietą, pozycją powiązaną i stylem każdego z nich">

*Karta Dane. Te wiersze to cały model.*

## Graf wiedzy

Diagram jako graf wiedzy: sześć węzłów i klaster Warehouse, pięć krawędzi i sześć stylów, zaledwie około 1400 znaków w zapisie zwartym, czyli szacunkowo 400 tokenów, więc cały plik można przeczytać jednym rzutem oka. Zapisuje, co oznacza każdy styl, która krawędź wyszukuje, a która zatwierdza,
oraz to, że Pick items i Pack order są w Warehouse.

<ExampleKnowledgeViewer light="/examples/order-process-by-hand/order-process-knowledge-graph-viewer-light.html" dark="/examples/order-process-by-hand/order-process-knowledge-graph-viewer-dark.html" title="Graf wiedzy procesu zamówienia w przeglądarce Graph Modeler" :height="520" />

Zob. [kartę Graf wiedzy](/pl/docs/knowledge-graph/).

## Pobieranie

<ExampleDownload file="/examples/order-process-by-hand/order-process-example.zip" size="3 KB">
Projekt i graf wiedzy.
</ExampleDownload>

Jeśli używasz Graph Modeler do pracy dla klientów, potrzebna jest [licencja komercyjna](/pl/pricing/); do nauki i własnych projektów jest bezpłatny.
