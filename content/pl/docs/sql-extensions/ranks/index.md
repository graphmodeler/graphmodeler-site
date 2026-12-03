---
title: "Wyrównywanie węzłów na jednym poziomie"
description: "CREATE RANK zbiera wiersze zapytania w jeden wiersz, który mówi Graphviz, aby umieścił te węzły na jednym poziomie. Zobacz kolumny, wartości poziomu i przykład."
---

# Wyrównywanie węzłów na jednym poziomie

W układzie `dot` Graphviz umieszcza węzły na poziomach (po angielsku *ranks*): w rzędach od góry diagramu do dołu albo w kolumnach od lewej do prawej. Poziom każdego węzła wybiera na podstawie krawędzi, co
zwykle jest tym, czego chcesz. Czasem nie jest: członkowie zespołu powinni stać w jednym rzędzie, etapy projektu powinny się wyrównać, początek i koniec powinny być na dwóch krańcach. `CREATE RANK` zbiera
wiersze zapytania w jeden wiersz, który mówi Graphviz, które węzły należą do tego samego poziomu, więc zapytanie może to powiedzieć dla każdego węzła danego rodzaju.

::: tip Bez pisania SQL
Na karcie [Mapowania](/pl/docs/mappings/#umiesc-na-jednym-poziomie) mapowanie węzłów pisze to zapytanie, gdy w **Więcej opcji** zaznaczysz **Umieść na jednym poziomie**.
:::

## Kolumny

| Kolumna | Co zawiera |
| --- | --- |
| `CREATE RANK` | `TRUE`. Kolumna włącza poziom, a jej wartość nie jest odczytywana. |
| `RANK` | Rodzaj poziomu, brany z pierwszego wiersza. |
| `Item` | Identyfikator węzła. Każdy wiersz zapytania dodaje swoje `Item` do poziomu. |
| `FOR EACH` | Opcjonalna. Poziom dla każdej wartości tej kolumny zamiast jednego dla całego zapytania. |

Wartości `RANK` pochodzą z Graphviz:

| Wartość | Co robi |
| --- | --- |
| `same` | Węzły są na tym samym poziomie. |
| `min` | Węzły są na pierwszym poziomie albo na tym samym co pierwszy poziom. |
| `source` | Węzły są na pierwszym poziomie i żaden inny węzeł na nim nie jest. |
| `max` | Węzły są na ostatnim poziomie albo na tym samym co ostatni poziom. |
| `sink` | Węzły są na ostatnim poziomie i żaden inny węzeł na nim nie jest. |

Wielkie litery są zamieniane na małe, więc `'SAME'` działa.

## Przykład

Plik `people.csv` ma kolumny `Name` i `Region`. To zapytanie umieszcza osoby z North na tym samym poziomie:

```sql
SELECT [Name] AS [Item], TRUE AS [CREATE RANK], 'same' AS [RANK]
FROM [people]
WHERE [Region] = 'North'
```

Zapytanie tworzy jeden wiersz, bez względu na to, ile osób znajdzie. Jego `Item` to `>`, czyli natywny DOT na karcie [Dane](/pl/docs/data/), a jego `Label` zawiera wiersz:

```
{ rank="same"; "Anna"; "Ben"; "Cara"; }
```

Graphviz odczytuje ten wiersz jako „te trzy idą na ten sam poziom”.

## Poziom dla każdej grupy

`FOR EACH` tworzy wiersz dla każdej wartości kolumny, w kolejności, w jakiej wartości pojawiają się po raz pierwszy. Plik `events.csv` ma
kolumny `Event` i `Year`. To zapytanie umieszcza zdarzenia każdego roku na osobnym poziomie:

```sql
SELECT [Event] AS [Item], TRUE AS [CREATE RANK], 'same' AS [RANK], [Year] AS [FOR EACH]
FROM [events]
```

Wiersz bez wartości w kolumnie `FOR EACH` nie trafia na żaden poziom, a każdy poziom bierze `RANK` ze swojego pierwszego wiersza.
`FOR EACH` jest własnym rozszerzeniem Graph Modeler: narzędzie Excel go nie ma, a Graph Modeler 1.7 i starsze tworzą jeden poziom ze
wszystkich wierszy.

## Co warto wiedzieć

- **Pozycje są identyfikatorami węzłów.** Nazwy muszą być nazwami węzłów, które tworzy zapytanie albo wiersz karty Dane. Nazwa, która nie pasuje do żadnego węzła, tworzy nowy węzeł o domyślnym wyglądzie.
- **Jeden poziom na zapytanie, chyba że `FOR EACH` mówi inaczej.** Bez niego wszystkie wiersze zapytania trafiają do jednego wiersza.
- **Tylko układ `dot` używa poziomów.** Inne silniki układu pomijają ten wiersz. Zob. stronę [Diagram](/pl/docs/diagram/).
- **Brakujące `RANK` jest puste.** Bez tej kolumny wiersz to `rank=""`, co nie robi niczego użytecznego. Zawsze podawaj wartość.
- **Brak wierszy, brak wiersza.** Zapytanie, które niczego nie znajdzie, niczego nie dodaje.
- **Nazwy z cudzysłowami** są zapisywane tak, jak są, więc nazwa, która zawiera podwójny cudzysłów, tworzy wiersz, którego Graphviz nie może odczytać.
- **`CREATE EDGES` wygrywa.** Jeśli zapytanie ma obie kolumny, tworzy krawędzie, a nie poziom.

## Gdzie to zobaczyć

Przykład [osi czasu](/pl/examples/timeline-roadmap/) tworzy poziom dla każdego roku, aby wydarzenia, które zaczynają się w danym roku, stały na jednym poziomie z węzłem tego roku. Jego plik do pobrania zawiera cały skrypt.
