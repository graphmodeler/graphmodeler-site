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

Graf ma mieć węzeł dla każdego zdarzenia, pokolorowany według jego statusu, i strzałkę od każdego zdarzenia do zdarzenia, które na nie czeka.

::: tip Twoje pliki są bezpieczne
Zapytania działają w SQLite i nie mogą zmienić pliku Access ani żadnego innego pliku.
:::

## Tworzenie grafu

1. Otwórz program Graph Modeler i przejdź na kartę **SQL**.
2. Na pasku narzędzi wybierz bazę danych na liście **Źródło danych**. Tabele pliku są tabelami, które może czytać zapytanie.
3. Napisz dwa wiersze, każdy to `SELECT`. Przyciski na końcu wiersza dodają wiersz poniżej.

```sql
SELECT [EventName] AS [Item], [Status] AS [Style Name] FROM [timeline]
```

```sql
SELECT a.[EventName] AS [Item], b.[EventName] AS [Related Item], 'must finish before' AS [Label]
FROM [dependencies] d
JOIN [timeline] a ON a.[EventID] = d.[Must Complete]
JOIN [timeline] b ON b.[EventID] = d.[Before the Start Of]
```

4. Naciśnij **Uruchom SQL**. Wiersze pojawią się na karcie **Dane**, a graf zostanie narysowany.

Jak to działa: kolumny wyniku są nazwane tak jak kolumny karty **Dane**. `Item` to węzeł, a wiersz, który ma też `Related Item`, to krawędź od pozycji do pozycji powiązanej. Pierwszy wiersz tworzy 20 węzłów, po jednym dla każdego zdarzenia,
i nazywa styl każdego węzła według jego statusu. Drugi tworzy trzy krawędzie. Łączy tabelę `dependencies` z tabelą `timeline` dwukrotnie, raz po to, by znaleźć zdarzenie, które musi się zakończyć, i raz po to, by znaleźć zdarzenie, które czeka, więc każda krawędź łączy nazwy zdarzeń, a nie kody. Zob. [Karta SQL](/pl/docs/sql/#pisanie-zapytania).

::: tip Nawiasy kwadratowe
Nazwa ze spacją, taka jak `Must Complete`, trafia w nawiasy kwadratowe. Zapytanie napisane dla Access, z `&` do łączenia tekstu oraz z funkcjami `Nz`, `Mid`, `UCase` i podobnymi, w większości działa bez zmian. Wyjątkiem są funkcje, których SQLite nie ma, takie jak `Format` i `DateDiff`. Zob. [Zapytania z narzędzia Excel](/pl/docs/sql/#zapytania-z-narzedzia-excel).
:::

## Nadanie statusom wyglądu

Cztery statusy to nazwy stylów, które jeszcze nie mają stylu, więc każdy węzeł jest rysowany tak samo, a karta Dane oznacza wiersze. Utwórz w Projektancie stylów jeden styl dla każdego statusu: zielone wypełnienie dla `Completed`, czerwone obramowanie dla `Behind Schedule`
i tak dalej. Każde zdarzenie o danym statusie podąża za swoim stylem, a zmiana stylu zmienia wszystkie naraz. Zob. [Stylowanie węzłów i krawędzi w sposób wizualny](/pl/docs/style-nodes-and-edges/).

## Wyprowadzenie obrazu

W lewym panelu, w części **Publikuj**, wybierz, gdzie trafią pliki, i naciśnij **Publikuj**. Diagram może być plikiem SVG, PNG lub PDF, a ten sam graf można zapisać jako [graf wiedzy](/pl/docs/knowledge-graph/) w formacie JSON. Zob. [Publikowanie](/pl/docs/publishing/).

## Ograniczenia

- Graph Modeler czyta tabele pliku Access, w postaci `.mdb` i `.accdb`. Zapisane zapytania Access, tabele połączone i bazy danych chronione hasłem nie są czytane.
- Instrukcja zwraca najwyżej 100 000 wierszy. Zapytanie, które zwróciłoby więcej, zatrzymuje się z komunikatem, który to mówi.
- Graph Modeler jest bezpłatny do użytku osobistego, edukacyjnego, badawczego oraz innych celów niekomercyjnych. Do pracy zob. [Ceny](/pl/pricing/).

## Dalej

- Zobacz, czym te same dane stają się przy użyciu większej ilości SQL: [Oś czasu z arkusza kalkulacyjnego](/pl/examples/timeline-roadmap/).
- Narysuj ramkę wokół każdej grupy wierszy: [Grupowanie wierszy w klastry](/pl/docs/sql-extensions/clusters/).
- Zacznij od innego źródła: [Graf z bazy danych SQLite](/pl/docs/from-sqlite/), [Graf z arkusza Excel](/pl/docs/from-spreadsheet/) lub [Graf z pliku CSV](/pl/docs/from-csv/).
