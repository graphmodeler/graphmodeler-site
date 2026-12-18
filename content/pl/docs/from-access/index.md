---
title: "Zamiana bazy danych Access w diagram"
description: "Narysuj tabele bazy danych Microsoft Access jako diagram grafu. Graph Modeler czyta pliki .accdb i .mdb, łączy tabele za pomocą SQL i rysuje wynik za pomocą Graphviz."
---

# Zamiana bazy danych Access w diagram

::: info Tłumaczenie
To tłumaczenie udostępniamy dla wygody. Wiążąca jest [wersja angielska](/docs/from-access/).
:::

Baza danych Microsoft Access przechowuje fakty w tabelach, a tabele zawierają graf: wiersz jednej tabeli wskazuje przez klucz na wiersz innej. Graph Modeler czyta plik Access, uruchamia SQL na jego tabelach i rysuje wiersze
zwracane przez zapytania jako graf. Nie potrzebujesz zainstalowanego programu Access ani żadnego innego programu Microsoft: Graph Modeler czyta plik samodzielnie.

Ta strona zajmuje kilka minut. Używa małej bazy danych planowania projektu, którą możesz <a href="/examples/access-to-graph/timeline.accdb" download>pobrać</a>. Zawiera zdarzenia mapy drogowej oraz to, które
zdarzenia muszą się zakończyć, zanim inne mogą się zacząć. Zdarzenia są zmyślone. [Przykład osi czasu](/pl/examples/timeline-roadmap/) rysuje podobną mapę drogową z arkusza kalkulacyjnego.

## Baza danych

Dwie tabele:

| Tabela | Kolumny |
| --- | --- |
| `timeline` | `EventID`, `EventName`, `StartYear`, `StartQuarter`, `EndYear`, `EndQuarter`, `Status` |
| `dependencies` | `ID`, `Must Complete`, `Before the Start Of` |

Pierwsza zawiera 20 zdarzeń, takich jak `Atlas 2.0 Development`, każde ze statusem: `Completed`, `On Schedule`, `Planned` lub `Behind Schedule`. Druga ma trzy wiersze, a każdy mówi, że jedno zdarzenie musi się zakończyć, zanim zacznie się inne. Jej dwie kolumny zawierają wartości `EventID` z pierwszej tabeli.

Ta strona rysuje pierwszą tabelę: kolorowe pole dla każdego zdarzenia i większą ramkę wokół zdarzeń, które zaczynają się w tym samym roku, z latami po kolei. To tablica, mapa cieplna mapy drogowej, bez strzałek. Tabela `dependencies` ze strzałkami oraz narysowana oś czasu są w [przykładzie osi czasu](/pl/examples/timeline-roadmap/), który używa więcej SQL.

::: tip Twoje pliki są bezpieczne
Zapytania działają w SQLite i nie mogą zmienić pliku Access ani żadnego innego pliku.
:::

## Tworzenie grafu

1. Otwórz program Graph Modeler i przejdź na kartę **SQL**.
2. Na pasku narzędzi naciśnij przycisk z folderem (**Wybierz katalog z danymi**) i wybierz folder z bazą danych. Potem wybierz bazę danych na liście **Plik z danymi**. Tabele pliku są tabelami, które może czytać zapytanie.
3. Napisz jeden wiersz, `SELECT`. Aby napisać wiersz, kliknij jego komórkę **Instrukcja SQL** i naciśnij ołówek, który pojawia się na końcu komórki. Otwiera się okno instrukcji. Wpisz ją i naciśnij **Zapisz**.

```sql
SELECT [EventName] AS [Item], [Status] AS [Style Name], 'sortv={rsc}' AS [Attributes],
       [StartYear] AS [Cluster], [StartYear] AS [Cluster Label],
       'Year' AS [Cluster Style Name], 'sortv={clc}' AS [Cluster Attributes]
FROM [timeline]
ORDER BY [StartYear], [StartQuarter]
```

4. Naciśnij **Uruchom SQL**. Wiersze pojawią się na karcie **Dane**, a graf zostanie narysowany. Zielony znacznik pokazuje, że wiersz się wykonał.

<img class="shot shot-light" src="/shots/access-sql-light.png" alt="Karta SQL z zapytaniem z zielonym znacznikiem i plikiem Access wybranym na liście Plik z danymi">
<img class="shot shot-dark" src="/shots/access-sql-dark.png" alt="Karta SQL w ciemnym motywie">

Jak to działa: kolumny wyniku są nazwane tak jak kolumny karty **Dane**. `Item` to węzeł. Zapytanie tworzy 20 węzłów, po jednym dla każdego zdarzenia, i nazywa styl każdego węzła według jego statusu. Jego kolumna `Cluster` wkłada zdarzenia o tym samym roku początku do jednej ramki, `Cluster Label` to tekst na ramce, a `Cluster Style Name` nazywa styl ramki. `ORDER BY` wypisuje zdarzenia w kolejności czasu. `sortv={rsc}` zapisuje numer każdego wiersza w atrybucie `sortv` jego węzła, a `sortv={clc}` zapisuje numer każdego klastra w jego ramce, dzięki czemu układ może zachować tę kolejność. Zob. [Grupowanie wierszy w klastry](/pl/docs/sql-extensions/clusters/) i [Numerowanie wierszy i klastrów](/pl/docs/sql-extensions/counters/). Zob. też [Karta SQL](/pl/docs/sql/#pisanie-zapytania).

::: tip Nawiasy kwadratowe
Nazwa ze spacją, taka jak `Must Complete`, trafia w nawiasy kwadratowe. Zapytanie napisane dla Access, z `&` do łączenia tekstu oraz z funkcjami `Nz`, `Mid`, `UCase` i podobnymi, w większości działa bez zmian. Wyjątkiem są funkcje, których SQLite nie ma, takie jak `Format` i `DateDiff`. Zob. [Zapytania z narzędzia Excel](/pl/docs/sql/#zapytania-z-narzedzia-excel).
:::

## Nadanie wyglądu

Cztery statusy to nazwy stylów, które jeszcze nie mają stylu, więc każdy węzeł jest rysowany tak samo, a karta Dane oznacza wiersze. Obraz poniżej wymaga kilku ustawień i żadne z nich nie dotyczy Access.

1. W **Projektancie stylów** utwórz jeden styl węzła dla każdego statusu: zielone wypełnienie dla `Completed`, niebieskie dla `On Schedule`, żółte dla `Planned` oraz czerwone wypełnienie i obramowanie dla `Behind Schedule`. Każde zdarzenie o danym statusie podąża za swoim stylem, a zmiana stylu zmienia wszystkie naraz. Zob. [Stylowanie węzłów i krawędzi w sposób wizualny](/pl/docs/style-nodes-and-edges/).
2. Nadaj węzłom stały prostokątny rozmiar, aby układały się jak komórki siatki: edytuj styl `node`, na którym opierają się wszystkie pozostałe, i ustaw kształt `box`, wysokość 0.5, szerokość 1.8 oraz stały rozmiar na true.
3. W trybie **Klaster** Projektanta stylów utwórz styl o nazwie `Year` z jasnoszarym wypełnieniem i, w części **Pakowanie (układ osage)**, tryb pakowania **array (siatka)**, **Elementów w wierszu lub kolumnie** ustawione na 1, **Wyrównaj w pionie** do góry i zaznaczone **Sortuj według sortv**, aby zdarzenia jednego roku stały w jednej kolumnie, w kolejności swoich numerów `sortv`.
4. Na karcie **Ustawienia** ustaw silnik układu na **osage - klastry**. Ustaw **Tryb pakowania** na **array** i **Opcje pakowania w siatce** na `tu4`, aby ramki lat stały po cztery w wierszu, w kolejności swoich numerów `sortv`.

Uruchom SQL ponownie. Obraz to plik SVG zapisany przez **Publikuj**. Układ osage i jego opcje pakowania opisuje [Jednostki i pakowanie](/pl/docs/units-and-packing/). Tej samej techniki używają przykłady [Tablica kanban z arkusza kalkulacyjnego](/pl/examples/kanban-board/) i [Zespoły rockowe według dekad i gatunków](/pl/examples/rock-bands-by-decade/).

<ExampleDiagram image="/examples/access-to-graph/timeline.svg" alt="Dwadzieścia zdarzeń projektu jako kolorowe pola, zgrupowane w ramkach według roku początku od 2022 do 2029, po cztery ramki lat w wierszu, bez strzałek" caption="Zdarzenia planu pogrupowane według roku początku w kolejności czasu, pokolorowane według statusu." />

## Wyprowadzenie obrazu

W lewym panelu, w części **Publikuj**, wybierz, gdzie trafią pliki, i naciśnij **Publikuj**. Diagram może być plikiem SVG, PNG lub PDF, a ten sam graf można zapisać jako [graf wiedzy](/pl/docs/knowledge-graph/) w formacie JSON. Zob. [Publikowanie](/pl/docs/publishing/).

## Ograniczenia

- Graph Modeler czyta tabele pliku Access, w postaci `.mdb` i `.accdb`. Zapisane zapytania Access, tabele połączone i bazy danych chronione hasłem nie są czytane.
- Instrukcja zwraca najwyżej 100 000 wierszy. Zapytanie, które zwróciłoby więcej, zatrzymuje się z komunikatem, który to mówi.
- Graph Modeler jest bezpłatny do użytku osobistego, edukacyjnego, badawczego oraz innych celów niekomercyjnych. Do pracy zob. [Ceny](/pl/pricing/).

## Dalej

- Zobacz zależności narysowane jako strzałki, z prawdziwą osią czasu: [Oś czasu z arkusza kalkulacyjnego](/pl/examples/timeline-roadmap/).
- Narysuj ramkę wokół każdej grupy wierszy: [Grupowanie wierszy w klastry](/pl/docs/sql-extensions/clusters/).
- Zacznij od innego źródła: [Graf z bazy danych SQLite](/pl/docs/from-sqlite/), [Graf z arkusza Excel](/pl/docs/from-spreadsheet/) lub [Graf z pliku CSV](/pl/docs/from-csv/).
