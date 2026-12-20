---
# A DRAFT: it is left out of the finished site until this line says false (or is removed). Look at it with `npm run dev`.
draft: false
title: "Schemat organizacyjny z arkusza kalkulacyjnego"
tagline: "Zapytanie rekurencyjne przechodzi linię podległości."
description: "Schemat organizacyjny skupiony na jednym pracowniku, narysowany z arkusza kalkulacyjnego z pracownikami i ich przełożonymi za pomocą rekurencyjnych zapytań WITH, z jego grafem wiedzy."
thumbnail: /examples/org-chart-from-a-spreadsheet/thumbnail.webp
order: 5
facts:
  - "11 węzłów, 10 krawędzi"
  - "układ dot, z góry na dół"
  - "zmyślone dane"
---

# Schemat organizacyjny z arkusza kalkulacyjnego

<ExampleFacts />

<!--
NOTE FOR THE AUTHOR: the Knowledge Graph section describes version 1.0.1 and later. Numbers were checked in the file: 11 nodes (7 leaders and 4 team boxes), 10 edges, 4,115 characters compact (about 1,100 tokens).
-->

To schemat organizacyjny skupiony na jednym pracowniku: przełożeni nad nim, aż do prezesa, kierownicy pod nim i ramka, która wymienia zespół każdego kierownika. Jest narysowany z arkusza kalkulacyjnego z pracownikami i ich przełożonymi, a środkiem może być każdy pracownik
z arkusza. Osoby w pliku są zmyślone.

<ExampleDiagram image="/examples/org-chart-from-a-spreadsheet/org-chart.svg" interactive="/examples/org-chart-from-a-spreadsheet/org-chart-interactive.svg" alt="Schemat organizacyjny: wybrany pracownik, trzy poziomy przełożonych nad nim i jeden poziom zespołów pod nim" caption="Otwiera się w nowej karcie, gdzie można go powiększać i wskazywać elementy." />

## Najważniejsze cechy

- **Zapytania rekurencyjne.** Zapytanie `WITH RECURSIVE` zaczyna od jednego pracownika i podąża za kolumną przełożonego, do ustawionej głębokości: jedno zapytanie idzie w dół linii podległości, a drugie w górę, i każde tworzy krawędzie i węzły w jednej instrukcji. Narzędzie Excel musiało do tego samego przejścia używać `TREE QUERY`, które nadal tu działa. Zob. [Przechodzenie po drzewie](/pl/docs/sql-extensions/tree-query/).
- **Kliknij, aby się przemieszczać.** Na karcie Diagram kliknij osobę, a schemat zostanie narysowany od nowa, od niej, a przyciski **Wstecz** i **Naprzód** pozwolą wrócić tą samą drogą. Symbol zastępczy z identyfikatorem pracownika ma wiersz `-- @click` dla trzech stylów osób, więc kliknięcie ramki zespołu nic nie robi. Zob. [Klikanie węzłów](/pl/docs/diagram/#klikanie-wezłow).
- **Symbole zastępcze wybierają, czyj to schemat, z list.** Pracownik, liczba poziomów w górę i w dół oraz to, czy uwzględnić pracowników niebędących liderami (associates), to symbole zastępcze na początku karty SQL. W [lewym panelu](/pl/docs/left-pane/) pracownik to lista liderów zespołów odczytana z arkusza kalkulacyjnego: pokazuje imię i nazwisko ze stanowiskiem, a do zapytania przekazuje identyfikator pracownika. Poziomy oraz TRUE lub FALSE to listy wpisane. Wybierz, naciśnij **Uruchom SQL**, a schemat będzie schematem innej osoby. Zob. [Symbole zastępcze](/pl/docs/placeholders/).
- **Zespół to jeden węzeł.** Zespół każdego kierownika to jedna ramka, której etykieta wymienia osoby, i tak rysuje go diagram. Zob. [Łączenie wartości](/pl/docs/sql-extensions/concatenate/). W grafie wiedzy to jeden węzeł z długą etykietą, więc program, który pyta, kto podlega kierownikowi, znajduje jeden tekst, a nie węzeł dla każdej osoby.

```sql
WITH RECURSIVE below(id, boss, depth) AS (
  SELECT [Employee ID], [Supervisor ID], 1 FROM [employees$]
  WHERE [Is People Leader] = TRUE AND [Supervisor ID] = '{id_number}' AND {max_down} > 0
  UNION ALL
  SELECT e.[Employee ID], e.[Supervisor ID], b.depth + 1
  FROM [employees$] e JOIN below b ON e.[Supervisor ID] = b.id
  WHERE e.[Is People Leader] = TRUE AND b.depth < {max_down}
)
SELECT boss AS [Item], id AS [Related Item], 'Leader to Leader' AS [Style Name] FROM below
```

*Zapytanie rekurencyjne, które idzie w dół od wybranego pracownika, skrócone do jego krawędzi. To w pliku do pobrania tworzy też węzły kierowników poniżej i połączenia z ich zespołami.*

## Graf wiedzy

Schemat jako graf wiedzy: 11 węzłów (siedmiu kierowników i cztery ramki zespołów) i 10 krawędzi, około 4100 znaków w zapisie zwartym, czyli szacunkowo 1100 tokenów, na tyle mało, aby przeczytać całość. Etykiety kierowników zachowują formatowanie. Program może podążać za łańcuchem służbowym,
na przykład za tym, że Wade Greer i Julius Frey stoją między Jamisonem Fordem a prezesem.

<ExampleKnowledgeViewer light="/examples/org-chart-from-a-spreadsheet/org-chart-knowledge-graph-viewer-light.html" dark="/examples/org-chart-from-a-spreadsheet/org-chart-knowledge-graph-viewer-dark.html" title="Graf wiedzy schematu organizacyjnego w przeglądarce Graph Modeler" :height="560" />

Zob. [kartę Graf wiedzy](/pl/docs/knowledge-graph/).

## Pobieranie

<ExampleDownload file="/examples/org-chart-from-a-spreadsheet/org-chart-example.zip" size="109 KB">
Projekt, arkusz kalkulacyjny i graf wiedzy.
</ExampleDownload>

Projekt używa `WITH RECURSIVE` i list dla symboli zastępczych, co wymaga Graph Modeler 1.10.0 lub nowszego.

Jeśli używasz Graph Modeler do pracy dla klientów, potrzebna jest [licencja komercyjna](/pl/pricing/); do nauki i własnych projektów jest bezpłatny.
