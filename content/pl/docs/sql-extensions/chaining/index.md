---
title: "Łączenie węzłów w łańcuch"
description: "CREATE EDGES zamienia uporządkowaną listę wartości w łańcuch krawędzi, jedną od każdej wartości do następnej. Zobacz, jak używać go dla osi czasu, kroków i wersji oraz co niesie każda krawędź."
---

# Łączenie węzłów w łańcuch

Wiele list to kolejność: kroki procesu, wersje programu, lata osi czasu. Zapytanie może zwrócić je po kolei, ale lista nie ma krawędzi. `CREATE EDGES` je tworzy: każdy
wiersz jest łączony z wierszem po nim, więc kolumna wartości staje się łańcuchem, `A` do `B`, `B` do `C`, `C` do `D`.

::: tip Bez pisania SQL
Na karcie [Mapowania](/pl/docs/mappings/#połacz-kazdy-wiersz-z-poprzednim) mapowanie krawędzi pisze to zapytanie, gdy w **Więcej opcji** włączysz **Połącz każdy wiersz z poprzednim**.
:::

## Kolumny

| Kolumna | Co zawiera |
| --- | --- |
| `CREATE EDGES` | `TRUE`. Kolumna włącza łańcuch, a jej wartość nie jest odczytywana. |
| `Item` | Identyfikator węzła. Każdy wiersz jest ogniwem łańcucha. |
| `FOR EACH` | Opcjonalna. Łańcuch dla każdej wartości tej kolumny zamiast jednego dla całego zapytania. |

Kolejność wierszy jest kolejnością łańcucha, więc zapytanie, które tworzy łańcuch, potrzebuje `ORDER BY`. Zapytanie tworzy krawędzie, a nie węzły: dla każdej krawędzi tworzy wiersz karty Dane z dwoma identyfikatorami. Graphviz rysuje węzeł dla każdego identyfikatora, który znajdzie,
a drugie zapytanie może utworzyć same węzły, gdy potrzebują etykiety lub stylu.

## Przykład

Plik `steps.csv` ma kolumny `Position`, `Step` i `Owner`, z czterema krokami: Draft, Review, Approve i Publish. To zapytanie łączy je po kolei:

```sql
SELECT [Step] AS [Item], TRUE AS [CREATE EDGES]
FROM [steps]
ORDER BY [Position]
```

Tworzy trzy krawędzie, `Draft` do `Review`, `Review` do `Approve` i `Approve` do `Publish`. Dla `Publish` nie ma żadnej, bo nic po nim nie następuje.

## Co niesie każda krawędź

Krawędź bierze pozostałe kolumny wiersza, **do którego** prowadzi. Dodaj właściciela jako etykietę i styl:

```sql
SELECT [Step] AS [Item], [Owner] AS [Label], 'Handoff' AS [Style Name], TRUE AS [CREATE EDGES]
FROM [steps]
ORDER BY [Position]
```

Krawędź od `Draft` do `Review` ma etykietę `Editor`, właściciela `Review`, krawędź od `Review` do `Approve` ma etykietę `Manager`, a krawędź od `Approve` do `Publish` ma etykietę `Web team`. Pierwszy wiersz daje tylko swoje `Item`: nazwa autora
nie jest na żadnej krawędzi, bo żadna krawędź nie prowadzi do `Draft`. `Label`, `Style Name`, `Tooltip` i `Attributes` działają w ten sposób, podobnie jak `{rsc}`, który numeruje krawędzie od 1.

## Łańcuch dla każdej grupy

`FOR EACH` tworzy łańcuch dla każdej wartości kolumny, w kolejności, w jakiej wartości pojawiają się po raz pierwszy, a każdy łańcuch
w kolejności wierszy. Plik `stations.csv` ma kolumny `Line`, `Position` i `Station`. To zapytanie łączy stacje każdej linii i żadnej
z jednej linii do następnej:

```sql
SELECT [Station] AS [Item], TRUE AS [CREATE EDGES], [Line] AS [FOR EACH]
FROM [stations]
ORDER BY [Line], [Position]
```

Wiersz bez wartości w kolumnie `FOR EACH` nie trafia do żadnego łańcucha. `FOR EACH` jest własnym rozszerzeniem Graph Modeler: narzędzie
Excel go nie ma, a Graph Modeler 1.7 i starsze tworzą jeden łańcuch ze wszystkich wierszy.

## Łańcuch w klastrach

Kolumny klastrów działają z łańcuchem. Każda krawędź jest zapisana w klastrach, które wskazuje jej wiersz, czyli ten, na którym się kończy, a Graphviz rysuje oba końce krawędzi zapisanej w klastrze wewnątrz niego. Plik `timeline.csv` ma kolumny `EventName`, `StartYear` i `StartQuarter`. To tworzy klaster dla każdego roku z klastrem dla każdego kwartału w nim i łączy w łańcuch wydarzenia każdego roku:

```sql
SELECT [EventName] AS [Item],
  [StartYear] AS [CLUSTER1], [StartYear] AS [CLUSTER1 LABEL],
  [StartQuarter] AS [CLUSTER2], [StartQuarter] AS [CLUSTER2 LABEL],
  TRUE AS [CREATE EDGES], [StartYear] AS [FOR EACH]
FROM [timeline]
WHERE [EventName] IS NOT NULL
ORDER BY [StartYear], [StartQuarter]
```

- Wiersze z tą samą wartością klastra dzielą klaster, nawet gdy są w różnych łańcuchach. Klastry powstają w kolejności swoich wartości.
- Pierwszy wiersz łańcucha nie tworzy krawędzi, więc klaster, którego jedynym wierszem jest pierwszy wiersz łańcucha, nie jest rysowany.
- `ENUMERATE` nie przyjmuje klastrów.
- Narzędzie dla Excela nie rysowało klastrów dla łańcucha. Graph Modeler je rysuje.

## Co warto wiedzieć

- **`Related Item` nie jest używane.** Tworzy je łańcuch, a kolumna o tej nazwie jest zastępowana.
- **Dwa wiersze dają jedną krawędź, a jeden wiersz nie daje żadnej.** Zapytanie, które znajdzie jeden wiersz, niczego nie dodaje.
- **Dla listy z powtórzeniami używaj `DISTINCT`.** Wartość, która występuje dwa razy z rzędu, jest łączona sama ze sobą krawędzią, która wraca do tego samego węzła, a wartość, która występuje w dwóch miejscach, jest w łańcuchu w dwóch miejscach.
- **Zakres liczb** można połączyć w łańcuch bez tabeli, za pomocą `ENUMERATE`. Zob. [Generowanie sekwencji liczb](/pl/docs/sql-extensions/enumerate/), gdzie w łańcuch łączone są lata osi czasu.

## Gdzie to zobaczyć

Przykład [osi czasu](/pl/examples/timeline-roadmap/) łączy w łańcuch po jednym węźle dla każdego roku, od pierwszego do ostatniego, niewidocznymi krawędziami, aby lata utworzyły rząd. Jego plik do pobrania zawiera cały skrypt.
