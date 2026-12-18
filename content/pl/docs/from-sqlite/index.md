---
title: "Rysowanie grafu z tabel bazy danych SQLite"
description: "Zamień tabele bazy danych SQLite albo wyniki zapytania SQL w diagram grafu w programie Graph Modeler: połącz tabele, nazwij kolumny i uruchom."
---

# Rysowanie grafu z tabel bazy danych SQLite

::: info Tłumaczenie
To tłumaczenie udostępniamy dla wygody. Wiążąca jest [wersja angielska](/docs/from-sqlite/).
:::

Tabele bazy danych już zawierają graf: wiersz jednej tabeli wskazuje przez klucz na wiersz innej. Graph Modeler uruchamia zapytania SQL na pliku SQLite,
a wiersze zwracane przez zapytania stają się węzłami i krawędziami grafu rysowanego przez Graphviz. W ten sam sposób czyta też bazy danych Access,
skoroszyty Excel i LibreOffice oraz pliki CSV.

Ta strona zajmuje kilka minut. Używa małej bazy danych z autorami i ich książkami, którą możesz <a href="/examples/sqlite-to-graph/library.sqlite" download>pobrać</a>.
Osoby i książki są zmyślone.

## Baza danych

Dwie tabele połączone kluczem:

| Tabela | Kolumny |
| --- | --- |
| `authors` | `id`, `name`, `country` |
| `books` | `id`, `title`, `author_id`, `genre`, `year` |

Kolumna `books.author_id` zawiera `id` autora, który napisał książkę. Graf ma mieć węzeł dla każdego autora, węzeł dla każdej książki i krawędź od autora do każdej z jego książek.

::: tip Twoje pliki są bezpieczne
Zapytania działają w SQLite i nie mogą zmienić pliku bazy danych ani żadnego innego pliku.
:::

## Tworzenie grafu

1. Otwórz program Graph Modeler i przejdź na kartę **SQL**.
2. Na pasku narzędzi naciśnij przycisk z folderem (**Wybierz katalog z danymi**) i wybierz folder z bazą danych. Potem wybierz bazę danych na liście **Plik z danymi**. Tabele pliku są tabelami, które może czytać zapytanie.
3. Napisz trzy wiersze, każdy to `SELECT`, jeden pod drugim. Aby napisać wiersz, kliknij jego komórkę **Instrukcja SQL** i naciśnij ołówek, który pojawia się na końcu komórki. Otwiera się okno instrukcji. Wpisz ją i naciśnij **Zapisz**. Przyciski na końcu wiersza dodają wiersz poniżej.

```sql
SELECT [name] AS [Item] FROM [authors]
```

```sql
SELECT [title] AS [Item] FROM [books]
```

```sql
SELECT a.[name] AS [Item], b.[title] AS [Related Item], 'wrote' AS [Label]
FROM [authors] a JOIN [books] b ON b.[author_id] = a.[id]
```

4. Naciśnij **Uruchom SQL**. Wiersze pojawią się na karcie **Dane**, a graf zostanie narysowany.

Jak to działa: kolumny wyniku są nazwane tak jak kolumny karty **Dane**. `Item` to węzeł, a wiersz, który ma też `Related Item`, to krawędź od pozycji do pozycji powiązanej.
Dwa pierwsze wiersze tworzą węzły, a trzeci krawędzie. Łączy dwie tabele po kluczu, co jest jedynym wierszem, który musisz napisać samodzielnie, i oznacza każdą krawędź etykietą `wrote`.
Zob. [Karta SQL](/pl/docs/sql/#pisanie-zapytania).

::: tip Nie masz pewności, czy zapytanie jest poprawne?
Uruchom je i spójrz na kartę **Dane**. Każdy wiersz to węzeł lub krawędź, więc błędne złączenie łatwo zauważyć.
:::

## Niech karta Mapowania napisze proste wiersze

Dwa wiersze węzłów czytają po jednej tabeli. Karta [Mapowania](/pl/docs/mappings/) może je za Ciebie napisać: naciśnij **+**, wybierz bazę danych i wskaż tabelę na liście w oknie, które się otworzy.
Złączenie dwóch tabel, takie jak trzeci wiersz, pisze się w SQL.

## Nadanie książkom wyglądu

Dotąd każdy węzeł jest rysowany stylem domyślnym. Aby pokolorować książki według gatunku, nazwij styl w zapytaniu:

```sql
SELECT [title] AS [Item], [genre] AS [Style Name] FROM [books]
```

Tak to wygląda na karcie SQL, z bazą danych wybraną na liście **Plik z danymi** i zielonym znacznikiem przy każdym wierszu, który się wykonał:

<img class="shot shot-light" src="/shots/sqlite-sql-light.png" alt="Karta SQL z trzema wierszami SQL, każdy z zielonym znacznikiem, i bazą danych wybraną na liście Plik z danymi">
<img class="shot shot-dark" src="/shots/sqlite-sql-dark.png" alt="Karta SQL w ciemnym motywie">

Utwórz w [Projektancie stylów](/pl/docs/designer/) styl o nazwie każdego gatunku, `Fantasy`, `Mystery` i tak dalej, a każda książka tego gatunku będzie podążać za swoim stylem. Nazwa stylu, który nie istnieje, jest oznaczona na karcie Dane.
Zob. [Pierwsze kroki](/pl/docs/getting-started/#_3-nadaj-im-wyglad) i [kartę Style](/pl/docs/styles/).

<ExampleDiagram image="/examples/sqlite-to-graph/library.svg" alt="Autorzy ze strzałką z etykietą wrote do każdej z ich książek, książki wypełnione kolorem gatunku" caption="Autorzy i ich książki, książki pokolorowane według gatunku." />

## Wyprowadzenie obrazu

W lewym panelu, w części **Publikuj**, wybierz, gdzie trafią pliki, i naciśnij **Publikuj**. Diagram może być plikiem SVG, PNG lub PDF, a ten sam graf można zapisać jako
[graf wiedzy](/pl/docs/knowledge-graph/) w formacie JSON. Zob. [Publikowanie](/pl/docs/publishing/).

## Ograniczenia

- Instrukcja zwraca najwyżej 100 000 wierszy. Zapytanie, które zwróciłoby więcej, zatrzymuje się z komunikatem, który to mówi.
- Graph Modeler czyta tabele plików Access i SQLite. Zapisane zapytania Access, tabele połączone i bazy danych chronione hasłem nie są czytane.
- Zapytania to SQL SQLite. Zapytanie napisane dla innej bazy danych może wymagać drobnych zmian.
- Graph Modeler jest bezpłatny do użytku osobistego, edukacyjnego, badawczego oraz innych celów niekomercyjnych. Do pracy zob. [Ceny](/pl/pricing/).

## Dalej

- Przejdź po hierarchii dowolnej głębokości, na przykład podwładnych przełożonego, za pomocą zapytania rekurencyjnego: [Przejście po drzewie](/pl/docs/sql-extensions/tree-query/).
- Narysuj ramkę wokół każdej grupy wierszy: [Grupowanie wierszy w klastry](/pl/docs/sql-extensions/clusters/).
- Wpisz wartości raz i używaj ich wielokrotnie: [Symbole zastępcze](/pl/docs/placeholders/).
- Zacznij od arkusza lub pliku: [Graf z arkusza Excel](/pl/docs/from-spreadsheet/) i [Graf z pliku CSV](/pl/docs/from-csv/).
