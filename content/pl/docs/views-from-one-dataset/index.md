---
title: "Publikowanie wielu widoków grafu z jednego zbioru danych"
description: "Narysuj przegląd, diagram szczegółowy i diagram jednego tematu z tych samych wierszy. Zdefiniuj widoki w programie Graph Modeler, a potem opublikuj każdy widok jako SVG, PNG lub PDF jednym kliknięciem."
---

# Publikowanie wielu widoków grafu z jednego zbioru danych

::: info Tłumaczenie
To tłumaczenie udostępniamy dla wygody. Wiążąca jest [wersja angielska](/docs/views-from-one-dataset/).
:::

Jeden zbiór danych często wymaga kilku diagramów: przeglądu dla kierownika, szczegółowego diagramu dla zespołu, który go buduje, i diagramu dla każdej części systemu. Ręczne rysowanie każdego z nich
oznacza utrzymywanie ich wszystkich w zgodzie, gdy dane się zmieniają. W programie Graph Modeler zachowujesz jeden zbiór wierszy i definiujesz jego **widoki**. Każdy widok pokazuje część wierszy, a jedno kliknięcie publikuje każdy widok jako osobny plik.

Przykład metra londyńskiego jest zbudowany w ten sposób: jeden zbiór danych o stacjach i połączeniach, z diagramem dla każdej linii, dla kilku linii razem i dla całej mapy.
Dwa z jego widoków widać poniżej. Oba pochodzą z tych samych wierszy.

<ExampleDiagram image="/examples/london-underground-views/jubilee.svg" interactive="/examples/london-underground-views/jubilee-interactive.svg" alt="Linia Jubilee od Stanmore do Stratford, narysowana osobno" caption="Widok Jubilee: jedna linia, z tych samych wierszy co każdy inny widok. Otwiera się w nowej karcie, gdzie można go powiększać i wskazywać." />

<ExampleDiagram image="/examples/london-underground-views/central-and-dlr.svg" interactive="/examples/london-underground-views/central-and-dlr-interactive.svg" alt="Linia Central i Docklands Light Railway narysowane razem" caption="Linia Central i DLR razem, we własnym widoku." />

## Jak działa widok

**Widok** to nazwany zestaw włączonych stylów. Styl wyłączony w widoku nie jest używany podczas rysowania tego widoku, a wiersz, który go wskazuje, jest pomijany. Widok jest więc wyborem dokonywanym
według stylów, a style decydują, które wiersze do niego należą:

- Nadaj każdej grupie wierszy własną **Nazwę stylu**, na przykład jeden styl dla każdej linii, każdego działu lub każdego rodzaju komponentu.
- Utwórz widok dla każdego diagramu, który chcesz mieć, i włącz w nim style, które do niego należą.

Widok, który pomija style szczegółów, daje przegląd, a widok, który włącza każdy styl, daje pełny obraz. Nie kopiujesz ani nie edytujesz danych dla żadnego z nich.

## Tworzenie widoków

1. Upewnij się, że każda grupa wierszy wskazuje styl: w kolumnie **Nazwa stylu** na karcie Dane albo z kolumny pliku, gdy tworzysz wiersze za pomocą [Mapowań](/pl/docs/mappings/) lub [SQL](/pl/docs/sql/). Style dodajesz na karcie [Style](/pl/docs/styles/) albo w [Projektancie stylów](/pl/docs/designer/).
2. Otwórz kartę **Style**. Każdy styl to wiersz, a każdy widok to kolumna wartości tak i nie. Nowy projekt ma jeden widok.
3. Za pomocą przycisków **Widoki** na pasku narzędzi dodaj widok. Wpisz nazwę w polu **Nazwa**, na przykład `Overview`, `Detail` lub `Jubilee`.
4. W kolumnie nowego widoku włącz style, które do niego należą. Kciuk w górę włącza każdy styl, a kciuk w dół wyłącza każdy styl.
5. Powtórz to dla każdego widoku, który chcesz mieć.

<img class="shot shot-light" src="/shots/styles-views-light.png" alt="Karta Style: wiersz dla każdej linii metra i kolumna dla każdego widoku z zaznaczeniem tam, gdzie widok używa tej linii">
<img class="shot shot-dark" src="/shots/styles-views-dark.png" alt="Karta Style w ciemnym motywie: wiersz dla każdej linii metra i kolumna dla każdego widoku z zaznaczeniem tam, gdzie widok używa tej linii">

Wszystkie przyciski opisuje część [Widoki na karcie Style](/pl/docs/styles/#widoki).

## Podgląd jednego widoku

Gdy projekt ma więcej niż jeden widok, lista w lewym panelu pozwala wybrać, który widzisz. Wybrany widok decyduje, które style są używane, więc zmienia diagram, źródło DOT, graf wiedzy i to, co zapisuje **Publikuj**.
Zob. [Widok stylów](/pl/docs/left-pane/#widok-stylow).

## Publikowanie każdego widoku

W lewym panelu, w części **Publikuj**, wybierz folder, nazwę pliku i to, co zapisać: diagram, graf wiedzy, źródło DOT albo dowolną ich kombinację. Następnie naciśnij **Publikuj wszystkie widoki**. Zestaw plików zostanie zapisany dla każdego widoku.

- Aby opublikować tylko jeden widok, wybierz go na liście i naciśnij **Publikuj**.
- Nazwa pliku zawiera nazwę widoku, więc pliki można odróżnić, na przykład `Graph Jubilee.svg` i `Graph Overview.svg`. Odpowiada za to część `{view}` **szablonu nazwy pliku** w [Ustawieniach](/pl/docs/settings/). Zob. [Publikowanie](/pl/docs/publishing/).
- Diagram może pokazywać nazwę swojego widoku jako tytuł, za pomocą symbolu zastępczego `{view}`. Zob. [Symbole zastępcze](/pl/docs/placeholders/#widok-i-projekt).
- Gdy graf wiedzy jest włączony, każdy widok jest zapisywany jako osobny [graf wiedzy](/pl/docs/knowledge-graph/), więc człowiek i program mogą czytać ten sam przegląd.

::: warning Dwa widoki, jedna nazwa
Jeśli dwa widoki jednej publikacji miałyby dostać tę samą nazwę pliku, nic nie zostanie zapisane, a panel podpowie, aby umieścić w szablonie `{view}` lub numer.
:::

## Ograniczenia

- Widok wybiera style, a nie wiersze. Aby podzielić wiersze, które mają ten sam styl, nadaj im różne style albo użyj filtra w zapytaniu.
- Graph Modeler jest bezpłatny do użytku osobistego, edukacyjnego, badawczego oraz innych celów niekomercyjnych. Do pracy zob. [Ceny](/pl/pricing/).

## Dalej

- Otwórz pełny przykład: [Metro londyńskie: diagram dla każdej linii](/pl/examples/london-underground-views/), z projektem i arkuszem do pobrania.
- Przeczytaj o karcie Style: [karta Style](/pl/docs/styles/).
- Zacznij od własnych danych: [Graf z pliku CSV](/pl/docs/from-csv/), [Graf z arkusza Excel](/pl/docs/from-spreadsheet/) lub [Graf z bazy danych SQLite](/pl/docs/from-sqlite/).
