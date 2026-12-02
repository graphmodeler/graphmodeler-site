---
title: "Łączenie wartości"
description: "CONCATENATE łączy wiersze zapytania szczegółowego w jedną wartość, na przykład etykietę, która wymienia każdy kraj kontynentu lub każdego członka zespołu. Zobacz kolumny i przykłady."
---

# Łączenie wartości

[Iteracja](/pl/docs/sql-extensions/iterate/) uruchamia zapytanie szczegółowe dla każdej wartości pierwszego zapytania i zachowuje wszystkie wiersze, które tworzy każde uruchomienie. **Łączenie** zachowuje zamiast tego jeden wiersz. Dla każdego wiersza pierwszego
zapytania uruchamia zapytanie szczegółowe, łączy zwrócone przez nie wartości w jeden tekst i umieszcza ten tekst w kolumnie wiersza. W ten sposób węzeł
dostaje etykietę, która wymienia kraje kontynentu, osoby z zespołu albo utwory z listy odtwarzania, z tabeli, która ma jeden wiersz dla każdego kraju, osoby lub utworu.

## Kolumny

Łączenie to `ITERATE` z pięcioma kolumnami więcej. `ITERATE`, `SQL FOR ID` i `SQL FOR DATA` są opisane na stronie [Iteracja wyników zapytań](/pl/docs/sql-extensions/iterate/), a pierwsze zapytanie musi zwracać kolumnę `ID`.

| Kolumna | Co zawiera |
| --- | --- |
| `CONCATENATE` | `TRUE`, aby połączyć wiersze każdego uruchomienia w jedną wartość, zamiast je zachowywać. |
| `FIELD` | Nazwę kolumny zapytania szczegółowego, której wartości są łączone. |
| `ASSIGN TO` | Nazwę kolumny, która otrzymuje połączony tekst. |
| `PREFIX` | Opcjonalnie. Tekst umieszczany przed pierwszą wartością. |
| `SEPARATOR` | Opcjonalnie. Tekst umieszczany między wartościami. |
| `SUFFIX` | Opcjonalnie. Tekst umieszczany po ostatniej wartości. |

Potrzebne są zarówno `FIELD`, jak i `ASSIGN TO`. Bez nich zapytanie jest zwykłą iteracją.

## Przykłady

Arkusz `countries` ma kolumny `Country`, `ContinentCode` i `Continent`. To zapytanie tworzy jeden węzeł dla każdego kontynentu, z jego krajami wymienionymi jeden pod drugim:

```sql
SELECT
  TRUE AS [ITERATE],
  'SELECT DISTINCT [ContinentCode] AS [ID], [Continent] AS [Item], [Continent] AS [External Label],
          [Continent] AS [Label], ''Rectangle'' AS [Style Name]
     FROM [countries$]' AS [SQL FOR ID],
  'SELECT [Country] AS [Label] FROM [countries$] WHERE [ContinentCode] = ''{id}''' AS [SQL FOR DATA],
  TRUE    AS [CONCATENATE],
  'Label' AS [FIELD],
  'Label' AS [ASSIGN TO],
  '\n'    AS [SEPARATOR]
```

Pierwsze zapytanie tworzy wiersz dla każdego kontynentu, z jego nazwą jako etykietą. Drugie zwraca kraje jednego kontynentu, a `FIELD` mówi, że łączona jest jego kolumna `Label`. Połączony tekst trafia do
kolumny `Label` wiersza kontynentu, w miejsce nazwy kontynentu, z `\n` między krajami. Każdy kontynent to jeden wiersz, węzeł z listą jego krajów.

Dodane do tego samego zapytania `PREFIX` i `SUFFIX` zamieniają tekst w etykietę węzła w kształcie rekordu, w której `|` oddziela pola:

```sql
  '{' AS [PREFIX], '|' AS [SEPARATOR], '}' AS [SUFFIX]
```

Etykieta Antarktydy to teraz `{Antarctica|Bouvet Island|South Georgia and the South Sandwich Islands|Heard Island and McDonald Islands|French Southern Territories}`.

Spacje na końcach prefiksu, separatora i sufiksu są zachowywane, więc tekst może być zdaniem. (Przed wersją 1.1.0 były usuwane).

```sql
  'The countries in Antarctica are ' AS [PREFIX], ', ' AS [SEPARATOR], '.' AS [SUFFIX]
```

Etykieta to teraz `The countries in Antarctica are Antarctica, Bouvet Island, South Georgia and the South Sandwich Islands, Heard Island and McDonald Islands, French Southern Territories.`

Połączony tekst może trafić do dowolnej kolumny, nie tylko do tej, z której został odczytany. Połączenie nazw w kolumnie `Tooltip`, z `', '` jako separatorem, zostawia etykietę bez zmian i pokazuje listę, gdy wskaźnik jest nad węzłem.

## Co warto wiedzieć

- **W pierwszym zapytaniu używaj `DISTINCT`.** Każdy wiersz pierwszego zapytania tworzy wiersz, a zapytanie szczegółowe jest uruchamiane dla każdego z nich. Pierwsze zapytanie, które zwraca kontynent pięć razy, tworzy pięć identycznych węzłów. Zwykłe `ITERATE` pomija identyfikator, który już widziało, a łączenie nie.
- **Puste wartości są pomijane.** Wiersz zapytania szczegółowego, który nie ma niczego w `FIELD`, nic nie dodaje, także separatora.
- **Nagłówek bez wierszy szczegółowych** dostaje prefiks i sufiks, a między nimi nic.
- **Wiersz zachowuje pozostałe kolumny.** To, co zwraca pierwsze zapytanie, na przykład `Item`, `Style Name` i `External Label`, jest zachowywane, a `ASSIGN TO` dodaje lub zastępuje jedną z jego kolumn.
- **Zapytanie szczegółowe jest tekstem,** więc apostrof w nim zapisuje się dwukrotnie, jak na stronie [Iteracja wyników zapytań](/pl/docs/sql-extensions/iterate/).

## Gdzie to zobaczyć

[Schemat organizacyjny](/pl/examples/org-chart-from-a-spreadsheet/) używa go, aby zespół każdego kierownika był jednym węzłem, z etykietą, która wymienia osoby z zespołu. Jego plik do pobrania zawiera cały skrypt.
