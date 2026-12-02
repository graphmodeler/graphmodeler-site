---
title: "Numerowanie wierszy i klastrów"
description: "Liczniki {rsc}, {clc} i {scc} wstawiają do wartości numer wiersza, klastra lub podklastra, gdy zapytanie tworzy wiersze. Używaj ich, aby zachować kolejność albo nadać każdemu klastrowi własny styl."
---

# Numerowanie wierszy i klastrów

Zapytanie może wpisać numer do wartości, gdy tworzy wiersze. Robią to trzy liczniki: `{rsc}` dla wiersza, `{clc}` dla klastra i `{scc}` dla podklastra. Graph Modeler zastępuje każdy z nich jego numerem, zanim wiersz
trafi na kartę Dane. To sposób, aby jednym zapytaniem dać każdemu wierszowi miejsce w kolejności, a każdemu klastrowi własny styl.

| Licznik | Numer |
| --- | --- |
| `{rsc}` | Wiersza, liczony od 1 w wynikach jego zapytania. |
| `{clc}` | Klastra, liczony od 1 w kolejności otwierania klastrów. |
| `{scc}` | Podklastra, liczony od 1 wewnątrz jego klastra. |

Strona [Symbole zastępcze](/pl/docs/placeholders/) ma pełne reguły, w tym `{level}`, oraz to, czym różnią się liczniki, gdy klastry są numerowane `Cluster1`, `Cluster2` i dalej.

## Zachowanie kolejności

Niektóre układy umieszczają części grafu w kolejności atrybutu o nazwie `sortv`. Robi tak układ `osage` z trybem pakowania array, dla ramek w kolumnie i dla węzłów w ramce. Zapytanie może je numerować na bieżąco:

```sql
SELECT [Name] AS [Item], 'sortv={rsc}' AS [Attributes],
       [Region] AS [Cluster], [Region] AS [Cluster Label], 'sortv={clc}' AS [Cluster Attributes],
       [Area] AS [Subcluster], 'sortv={scc}' AS [Subcluster Attributes]
FROM [people]
ORDER BY [Region], [Area], [Name]
```

Każda osoba dostaje `sortv` ustawione na jej miejsce w wynikach: 1, 2, 3 i dalej, do ostatniego wiersza. Każdy region dostaje własny numer, 1 dla pierwszego, a każdy obszar dostaje numer wewnątrz swojego regionu, więc każdy region zaczyna znowu od 1. Układ zachowuje wtedy kolejność nadaną przez `ORDER BY`,
zamiast zostawiać ją Graphviz.

## Styl dla każdego klastra

Klaster bierze wygląd z pary stylów, jak objaśnia strona [Style](/pl/docs/styles/#nazwy-stylow-klastrow). Licznik w nazwie stylu tworzy inną parę dla każdego klastra:

```sql
SELECT [Name] AS [Item], [Region] AS [Cluster], [Region] AS [Cluster Label],
       'Region_{clc}' AS [Cluster Style Name], [Area] AS [Subcluster], 'Area_{scc}' AS [Subcluster Style Name]
FROM [people]
ORDER BY [Region], [Area], [Name]
```

Pierwszy region to `Region_1`, więc bierze style `Region_1 Begin` i `Region_1 End`, a drugi bierze `Region_2 Begin` i `Region_2 End`. Obszary są numerowane wewnątrz swojego regionu, więc pierwszy obszar każdego regionu to `Area_1`.
Dwa regiony, z których każdy ma pierwszy obszar, mają wspólne `Area_1` i w ten sposób rodzina obramowań jest używana ponownie: zdefiniuj kilka, a każdy region przechodzi przez te same.

Zdefiniuj oba style każdej pary, jaką może utworzyć zapytanie, więc policz klastry, które utworzą dane, i zapisz parę dla każdego albo użyj licznika, który zaczyna od nowa, takiego jak `{scc}`. Klaster, którego style nie istnieją, jest rysowany bez ramki, a klaster, który ma tylko jeden styl
z pary, jest zgłaszany jako klaster, który został otwarty i nigdy nie został zamknięty.

## Gdzie działają

- **Wewnątrz wartości w cudzysłowie.** Zapisz licznik w tekście, jako `'sortv={rsc}'` lub `'row {rsc}'`. Licznik w wyrażeniu SQL, takim jak `{rsc} & ' x'`, nie jest jeszcze tekstem, gdy zapytanie się wykonuje, i powoduje jego niepowodzenie.
- **Każde zapytanie zaczyna od nowa.** `{rsc}` to 1 dla pierwszego wiersza każdego zapytania, z tym że zapytania szczegółowe [`ITERATE`](/pl/docs/sql-extensions/iterate/) liczą dalej.
- **W nazwie stylu i atrybutach klastra** `{clc}` i `{scc}` działają dla `Cluster` i `Subcluster`. Przy `Cluster1` i głębszych działają w każdej kolumnie klastra, a `{level}` podaje głębokość.

## Gdzie to zobaczyć

Przykład [zespołów rockowych według dekad](/pl/examples/rock-bands-by-decade/) numeruje swoje zespoły, dekady i gatunki tymi licznikami, więc ramki wychodzą po kolei. Jego plik do pobrania zawiera cały skrypt.
