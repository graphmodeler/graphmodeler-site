---
title: "Dokumentacja i podręcznik użytkownika"
description: "Dokumentacja Graph Modeler: jak wiersze, style i widoki stają się diagramami Graphviz i grafami wiedzy, ze stroną dla każdej karty aplikacji."
---

# Dokumentacja

Graph Modeler™ zamienia wiersze danych w graf. Pracę wykonują trzy elementy, a karty aplikacji są wokół nich ułożone.

| Element | Czym jest | Gdzie |
| --- | --- | --- |
| **Wiersze** | Każdy wiersz to pozycja, relacja między dwiema pozycjami albo znacznik, który otwiera lub zamyka klaster. Wiersz może wskazywać styl. | Karta [Dane](/pl/docs/data/) |
| **Style** | Jak elementy wyglądają i czym są. Styl ma nazwę i format, czyli zestaw atrybutów Graphviz, takich jak `shape`, `color` i `fontname`. Ma też opis i właściwości, które nie zmieniają rysunku, ale trafiają do grafu wiedzy. | Karta Style je wymienia, a [Projektant stylów](/pl/docs/designer/) buduje styl z menu |
| **Wyniki** | Wiersze i style razem, zapisane jako DOT, czyli tekst, który czyta Graphviz, i narysowane przez Graphviz. Te same wiersze można też opublikować jako graf wiedzy, plik JSON, który mówi, czym jest każdy węzeł i każda krawędź, dla programów i narzędzi AI. | Karty Diagram, [Graf wiedzy](/pl/docs/knowledge-graph/) i DOT |

Jeden model daje Ci obraz i dane, które za nim stoją.

::: info Czego potrzebujesz
Graph Modeler działa samodzielnie. Do rysowania obrazów używa Graphviz, który jest bezpłatny: kopii [dołączonej do programu](/pl/docs/builtin-graphviz/)
albo [zainstalowanej przez Ciebie](https://graphviz.org/download/). Bez niego karty, które rysują, informują o tym i proponują ponowne sprawdzenie, a wszystko inne działa,
w tym graf wiedzy.
:::

## Zacznij tutaj

- [Pierwsze kroki](/pl/docs/getting-started/): pierwszy graf, od pustego projektu do opublikowanego pliku.

## Poruszanie się po aplikacji

Okno ma trzy części, a każda ma własne strony.

| Część | Co zawiera |
| --- | --- |
| **[Pasek tytułu](/pl/docs/title-bar/)** | Pasek u góry. Jego przełączniki włączają ciemny motyw i [tryb prosty](/pl/docs/simple-mode/), mniejsze okno dla osób, które tylko uruchamiają gotowy model. Jego przycisk **O programie** otwiera [stronę O programie](/pl/docs/about/): wersję, licencję i podziękowania. |
| **[Lewy panel](/pl/docs/left-pane/)** | Na każdej karcie: przyciski projektu, wartości, o które prosi skrypt, cofanie i ponawianie, wybór widoku, Publikuj i komunikaty o tym, co znalazła aplikacja. [Zapisz kopię do udostępnienia](/pl/docs/sharing/) tworzy kopię projektu dla kogoś innego. |
| **Karty** | W czterech szarych tabletkach, w kolejności takiej jak w aplikacji. Każda tabletka ma małą ikonę w kolorze swojej grupy, a otwarta karta jest obwiedziona. **Ustawienia** i **SVG** są w ostatniej tabletce. |

### Dane: wprowadzanie danych i zapisywanie grafu

- [Dane](/pl/docs/data/): wiersze, co oznacza każdy rodzaj wiersza i jak je edytować.
- [Mapowania](/pl/docs/mappings/): wybieranie kolumn arkusza kalkulacyjnego, pliku CSV lub bazy danych, a Graph Modeler pisze SQL.
- [SQL](/pl/docs/sql/): budowanie wierszy z arkuszy kalkulacyjnych, plików CSV i baz danych za pomocą zapytań oraz uruchamianie skryptu.

### Wygląd: jak to wygląda

- [Projektant stylów](/pl/docs/designer/): budowanie stylu z menu i zachowanie obrazów w węzłach.
- [Style](/pl/docs/styles/): style, ich podglądy i widoki.

### Wyniki: co powstaje

- [Diagram](/pl/docs/diagram/): rysowanie grafu i przyciski, które zmieniają układ.
- [Graf wiedzy](/pl/docs/knowledge-graph/): plik JSON dla programów i narzędzi AI oraz jego przeglądarka.
- [DOT](/pl/docs/dot/): tekst przekazywany do Graphviz.

### Konfiguracja: jak projekt jest ustawiony

- [Ustawienia](/pl/docs/settings/): wybory, które dotyczą całego projektu.
- [SVG](/pl/docs/svg/): przetwarzanie końcowe i dlaczego jest kwestią bezpieczeństwa.

## Tematy

### Przewodniki: jak zrobić jedną rzecz

- [Graf z pliku CSV](/pl/docs/from-csv/): narysuj graf z pliku z połączeniami bez pisania kodu i opublikuj go.
- [Graf z arkusza Excel](/pl/docs/from-spreadsheet/): zamień arkusz z osobami i ich przełożonymi, albo wiersze wskazujące na siebie nawzajem, w graf.
- [Graf z bazy danych SQLite](/pl/docs/from-sqlite/): połącz tabele bazy danych albo uruchom dowolne zapytanie SQL i narysuj wynik jako graf.
- [Diagram z bazy danych Access](/pl/docs/from-access/): połącz tabele pliku Access za pomocą SQL i narysuj wynik, bez zainstalowanego oprogramowania Microsoft.
- [Graf wiedzy z arkusza](/pl/docs/from-spreadsheet-to-knowledge-graph/): zamień wiersze skoroszytu w graf wiedzy JSON ze stylami i właściwościami.
- [Stylowanie węzłów i krawędzi](/pl/docs/style-nodes-and-edges/): wybieraj kształty, kolory, czcionki i groty strzałek z menu z podglądem na żywo i stosuj wygląd po nazwie stylu.
- [Kilka widoków z jednego zbioru](/pl/docs/views-from-one-dataset/): przegląd, diagram szczegółowy i diagram dla każdej części, z tych samych wierszy, publikowane jednym kliknięciem.

### Skrypty: dalsze możliwości SQL

- [Symbole zastępcze](/pl/docs/placeholders/): słowa w nawiasach klamrowych, takie jak `{label}` i `{rsc}`, zastępowane w etykietach i w SQL, oraz jak tworzyć własne.
- [Rozszerzenia SQL](/pl/docs/sql-extensions/): kolumny specjalne, które może zwrócić `SELECT`, dla klastrów, długich etykiet dzielonych na wiersze, liczników, łańcuchów krawędzi, drzew, pętli i łączonych wartości.

### Wyniki i wygląd

- [Publikowanie](/pl/docs/publishing/): jak nazwa pliku powstaje z prefiksu, szablonu, licznika i stylu oraz czego Publikuj nie nadpisze.
- [Jednostki i pakowanie](/pl/docs/units-and-packing/): cale lub milimetry dla wpisywanych długości oraz jak pakowane są oddzielne części grafu.
- [Czcionki](/pl/docs/fonts/): jak aplikacja znajduje czcionki na Twoim komputerze, co zrobić po zainstalowaniu nowej i co dzieje się z nią na udostępnionym obrazie.
- [Dołączony Graphviz](/pl/docs/builtin-graphviz/): kopia Graphviz dołączona do programu, dzięki której obrazy można rysować bez instalowania czegokolwiek, i to, czego nie robi.

### Praca z aplikacją

- [Znajdź i zamień](/pl/docs/find-and-replace/): jeden pasek wyszukiwania dla kart Dane, Style, SQL, DOT i Graf wiedzy oraz Zamień na kartach, na których piszesz.
- [Języki](/pl/docs/languages/): wybieranie języka programu i używanie własnego pliku językowego.

### Informacje

- [Przejście z narzędzia Excel](/pl/docs/from-excel/): dla osób, które znają Relationship Visualizer, zwany też Excel to Graphviz.
- [Historia zmian](/pl/docs/changelog/): co zmieniła każda wersja.
