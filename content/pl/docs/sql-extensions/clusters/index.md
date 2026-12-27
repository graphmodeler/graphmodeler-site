---
title: "Grupowanie wierszy w klastry"
description: "Kolumny klastrów w SELECT umieszczają wiersze w ramkach, także w ramkach wewnątrz ramek. Zobacz dwa sposoby ich zapisu, jeden dla dwóch poziomów i jeden dla dowolnej liczby, oraz symbole zastępcze, które numerują klastry."
---

# Grupowanie wierszy w klastry

**Klaster** to ramka rysowana wokół kilku węzłów, a klastry mogą znajdować się wewnątrz klastrów. Na karcie [Dane](/pl/docs/data/) klaster to para wierszy, `{`, który go otwiera, i `}`, który go zamyka, a między nimi
są wiersze jego węzłów. Zapytanie nie musi zapisywać tych wierszy. Nazwij klaster w kolumnie `SELECT`, a Graph Modeler doda wiersze otwierające i zamykające, w odpowiednich miejscach, dla każdej
odrębnej wartości.

Można to zapisać na dwa sposoby. Pierwszy ma dwa poziomy, a drugi tyle, ile potrzebujesz.

## Dwa poziomy: Cluster i Subcluster

| Kolumna | Co zawiera |
| --- | --- |
| `CLUSTER` | Wartość, która grupuje wiersze. Wiersze o tej samej wartości trafiają do jednego klastra. Ta kolumna włącza klastry. |
| `CLUSTER LABEL` | Tekst na ramce. |
| `CLUSTER STYLE NAME` | Nazwę stylu ramki. |
| `CLUSTER ATTRIBUTES` | Atrybuty ramki, na przykład `sortv=1`. |
| `CLUSTER TOOLTIP` | Tekst pokazywany w pliku SVG, gdy wskaźnik jest nad ramką. |
| `SUBCLUSTER`, `SUBCLUSTER LABEL`, `SUBCLUSTER STYLE NAME`, `SUBCLUSTER ATTRIBUTES`, `SUBCLUSTER TOOLTIP` | To samo dla ramki wewnątrz klastra. |

Plik `people.csv` ma kolumny `Name`, `Region`, `Area` i `Building`. To zapytanie umieszcza każdą osobę w jej regionie, a w nim w obszarze:

```sql
SELECT [Name] AS [Item], [Region] AS [Cluster], 'Region: ' & [Region] AS [Cluster Label],
       'Region' AS [Cluster Style Name], [Area] AS [Subcluster]
FROM [people]
```

Każdy region staje się ramką z etykietą `Region: North` lub `Region: South` i stylem `Region`. Wewnątrz niego każdy obszar jest ramką ze swoimi osobami.

- **Kolejność.** Klastry występują w kolejności, w jakiej ich wartości pojawiają się po raz pierwszy w wierszach, a wiersze zachowują w nich swoją kolejność.
- **Co jest w klastrze.** Najpierw podklastry. Po nich wiersze klastra, które nie mają podklastra, a wiersz bez klastra jest poza wszystkimi ramkami, po ostatniej.
- **Jeden opis dla każdej ramki.** Ramka bierze etykietę, styl, atrybuty i podpowiedź z pierwszego wiersza, który ma jej wartość, więc każdy wiersz klastra powinien podawać to samo.
- **Etykieta nie jest dodawana za Ciebie.** Wartość, która grupuje wiersze, nie jest pokazywana na ramce. Wpisz potrzebny tekst w `CLUSTER LABEL`, która może być tą samą kolumną.

## Dowolna liczba poziomów: Cluster1, Cluster2 i dalej

Ponumeruj kolumny. `CLUSTER1` to najbardziej zewnętrzna ramka, `CLUSTER2` jest wewnątrz niej, `CLUSTER3` wewnątrz tamtej i tak dalej, przez tyle poziomów, ile mają dane. Numery muszą biec od 1 bez przerwy:
gdy brakuje numeru, grupowanie w klastry na nim się kończy.

| Kolumna | Co zawiera |
| --- | --- |
| `CLUSTER1`, `CLUSTER2`, ... | Wartość, która grupuje wiersze na każdym poziomie. |
| `CLUSTER1 LABEL`, `CLUSTER2 LABEL`, ... | Tekst na ramce. |
| `CLUSTER1 STYLE NAME`, `CLUSTER2 STYLE NAME`, ... | Nazwę stylu ramki. |
| `CLUSTER1 ATTRIBUTES`, `CLUSTER2 ATTRIBUTES`, ... | Atrybuty ramki. |
| `CLUSTER1 TOOLTIP`, `CLUSTER2 TOOLTIP`, ... | Tekst pokazywany nad ramką w pliku SVG. |

Ten sam plik, z trzema poziomami:

```sql
SELECT [Name] AS [Item], [Region] AS [Cluster1], [Area] AS [Cluster2], [Building] AS [Cluster3]
FROM [people]
```

North zawiera Leeds, które zawiera Hall, oraz York, które zawiera Tower. South zawiera Bath, które zawiera Hall i Tower.

- **Luki w danych są dozwolone.** Wiersz z pustą wartością na danym poziomie jest w ramce poziomu wyżej. Eve ma region i nic więcej, więc jest bezpośrednio w South, obok ramki Bath, a Fay, która nie ma żadnego, jest poza wszystkimi ramkami.
- **Kolejność jest według wartości.** Inaczej niż w zapisie dwupoziomowym wiersze są najpierw sortowane według wartości klastrów, od `CLUSTER1` i bez względu na wielkie litery, więc ramki występują w kolejności alfabetycznej, bez względu na kolejność wierszy. Aby ustawić ramki
  w innej kolejności, nadaj im atrybut, według którego sortuje układ, na przykład `'sortv=' & [Rank]`.
- **Limit.** Używanych jest pierwszych 25 poziomów. Wiersz skryptu `SET CLUSTER LEVEL LIMIT = 2` używa tylko dwóch pierwszych kolumn klastrów i łączy z nimi pozostałe, więc to samo zapytanie daje płytszy obraz bez edytowania.

Jeśli wynik ma `CLUSTER1`, używany jest zapis numerowany. Napisz zapytanie w jeden albo w drugi sposób.

## Nazwy stylów

Nazwa stylu klastra jest nazwą pary stylów, jednego, który otwiera ramkę, i jednego, który ją zamyka. Graph Modeler dodaje do nazwy słowo dla każdego z nich: `Region` jest szukane jako `Region Begin` dla otwarcia i `Region End` dla zamknięcia.
Słowa i sposób ich łączenia ustawia się w [Ustawieniach](/pl/docs/settings/), a strona [Style](/pl/docs/styles/#nazwy-stylow-klastrow) mówi, jak zapisać style. Pierwszy z nich niesie kolory ramki i, jeśli chcesz, jej etykietę.
Od wersji 1.0.1 nazwa stylu jest dopasowywana bez względu na wielkie litery i powtórzone spacje, więc `'Region '` ze spacją na końcu nadal znajduje `Region Begin`.

## Numerowanie klastrów

Symbole zastępcze, które numerują elementy, można wpisać w wartościach kolumn klastrów, a Graph Modeler wstawi numery.

| Symbol zastępczy | Numer |
| --- | --- |
| `{clc}` | Numer klastra, liczony od 1 w kolejności otwierania klastrów. W zapisie numerowanym ramki wszystkich poziomów są liczone razem. |
| `{scc}` | W zapisie dwupoziomowym numer podklastra wewnątrz jego klastra. W zapisie numerowanym numer ramki wśród ramek wewnątrz tego samego rodzica. |
| `{level}` | Poziom klastra, 1 dla najbardziej zewnętrznego. |
| `{rsc}` | Miejsce wiersza w wynikach. |

W zapisie dwupoziomowym działają w nazwie stylu i w atrybutach, a w zapisie numerowanym także w etykiecie i w podpowiedzi. `'Level {level}, number {clc}' AS [Cluster2 Label]` umieszcza `Level 2, number 3` na trzeciej ramce, jeśli jest ona na drugim poziomie.
Częste użycie to `'sortv={clc}' AS [Cluster Attributes]`, które mówi układom sortującym swoje ramki, takim jak `osage`, aby zachowały kolejność z zapytania.
Zob. [Symbole zastępcze](/pl/docs/placeholders/).

## Gdzie to zobaczyć

[Tablica kanban](/pl/examples/kanban-board/) umieszcza kolumnę zadań w klastrze dla każdego statusu. Przykład [zespołów według dekad](/pl/examples/rock-bands-by-decade/) zagnieżdża ramkę dla każdego gatunku w ramce dla każdej dekady, a przykład
[metra londyńskiego](/pl/examples/london-underground-views/) grupuje stacje według obszaru kodu pocztowego, jednostki samorządu i okręgu wyborczego. Każdy plik do pobrania zawiera cały skrypt.
