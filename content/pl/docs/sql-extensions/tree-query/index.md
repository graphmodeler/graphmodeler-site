---
title: "Przechodzenie po drzewie"
description: "Podążaj za hierarchią zapisaną jako wiersze, taką jak schemat organizacyjny lub mapa tras, w dół od wiersza początkowego albo w górę od niego, za pomocą rekurencyjnego zapytania WITH lub TREE QUERY. Zobacz oba sposoby, z przykładami."
---

# Przechodzenie po drzewie

Hierarchia jest często przechowywana jako zwykłe wiersze: każdy pracownik wskazuje przełożonego, każda trasa wskazuje następny przystanek. Zwykłe zapytanie może wymienić wiersze, ale nie może powiedzieć
„pokaż wszystko poniżej tego”. Potrafią to dwa sposoby, a dają te same krawędzie.

- **`WITH RECURSIVE`** to zwykły SQL. To sposób na pisanie nowego skryptu, a potrafi wszystko, co potrafi SQL: liczyć poziomy, dołączać nazwiska osób, zaczynać od kilku wierszy.
- **`TREE QUERY`** to rozszerzenie z [narzędzia Excel](/pl/docs/from-excel/), powstałe w czasie, gdy jego SQL nie miał rekurencji. Zostało zachowane, aby tamte skrypty działały bez zmian, i
  nie wymaga znajomości rekurencji.

Zapytanie `WITH` działa w Graph Modeler 1.1.0 i nowszych. W wersji 1.0.1 i starszych wiersz skryptu musi zaczynać się od `SELECT`, więc tam używaj `TREE QUERY`.

## Za pomocą WITH RECURSIVE

Zapytanie rekurencyjne ma dwie części połączone przez `UNION`. Pierwsza część to **początek**: wiersze węzła początkowego. Druga część to **krok**: bierze dotąd znalezione wiersze i znajduje
wiersze, które z nich wynikają, a potem jest uruchamiana ponownie na tym, co znalazła, dopóki nie znajdzie niczego. Wynikiem jest każdy wiersz przejścia.

Arkusz `Routes` ma dwie kolumny, `From Node` i `To Node`, jeden wiersz dla każdego połączenia, w dowolnej kolejności. To zapytanie rysuje wszystko, do czego można dojść z węzła `A0`, do trzech połączeń dalej:

```sql
WITH RECURSIVE walk([From Node], [To Node], depth) AS (
  SELECT [From Node], [To Node], 1 FROM [Routes$] WHERE [From Node] = 'A0'
  UNION ALL
  SELECT r.[From Node], r.[To Node], w.depth + 1
  FROM [Routes$] r JOIN walk w ON r.[From Node] = w.[To Node]
  WHERE w.depth < 3
)
SELECT [From Node] AS [Item], [To Node] AS [Related Item] FROM walk
```

Początek znajduje połączenia wychodzące z `A0`. Krok znajduje połączenia wychodzące z węzłów, do których doszła ostatnia runda, a `depth` liczy rundy, więc `w.depth < 3` zatrzymuje go po trzech. Wynik to `A0` do `A1`, `A1` do `A2`,
`A1` do `A4`, `A2` do `A3`, `A2` do `A6` i `A4` do `A5`. Ostatni `SELECT` nazywa kolumny grafu, jak każde zapytanie, i może dodać `Label`, `Style Name` i pozostałe albo użyć `depth`, aby
utworzyć etykietę lub `sortv`.

Aby pójść w drugą stronę, od `A9` wstecz do wszystkiego, co do niego prowadzi, zamień dwie kolumny:

```sql
WITH RECURSIVE walk([From Node], [To Node]) AS (
  SELECT [From Node], [To Node] FROM [Routes$] WHERE [To Node] = 'A9'
  UNION
  SELECT r.[From Node], r.[To Node] FROM [Routes$] r JOIN walk w ON r.[To Node] = w.[From Node]
)
SELECT [From Node] AS [Item], [To Node] AS [Related Item] FROM walk
```

### Jak sprawić, by się skończyło

Przejście kończy się, gdy runda nie znajduje niczego nowego. Dane, które zataczają pętlę, na przykład trasa wracająca do wcześniejszego przystanku, nigdy się nie wyczerpują, więc zapytanie rekurencyjne potrzebuje jednej z dwóch rzeczy:

- **`UNION`, a nie `UNION ALL`.** `UNION` pomija wiersz, który już znalazł, więc pętla jest przechodzona raz. Zapytanie powyżej go używa i znajduje osiem połączeń prowadzących do `A9`. Przejście naprzód od `A0` zapisane w ten sam sposób, bez głębokości, znajduje wszystkie 20 połączeń przykładu,
  w tym pętlę `A10` do `A11` do `A12` do `A10`, i się zatrzymuje.
- **Limitu głębokości**, jak w pierwszym przykładzie. Używaj go, gdy wiersze niosą kolumnę taką jak `depth`, która sprawia, że każdy wiersz jest inny, więc `UNION` nie może ich pominąć.

Zapytanie, które nigdy się nie kończy, jest zatrzymywane. Instrukcja zwraca najwyżej 100 000 wierszy, a wiersz skryptu kończy się wtedy niepowodzeniem z komunikatem, aby dać zapytaniu limit głębokości albo użyć `UNION`. Limit nie pomoże zapytaniu, które musi się zakończyć, zanim
zwróci pierwszy wiersz, na przykład takiemu, które sortuje cały wynik.

## Za pomocą TREE QUERY

`TREE QUERY` uruchamia zapytanie dla wartości początkowej, potem uruchamia je ponownie dla każdej wartości, którą znajdzie pierwsze uruchomienie, i tak dalej w dół, a zachowuje każdy napotkany wiersz.

| Kolumna | Co zawiera |
| --- | --- |
| `TREE QUERY` | Zapytanie do uruchomienia w każdym kroku, jako tekst. Musi zawierać `{WHERE VALUE}`, które jest zastępowane wartością, za którą się podąża. |
| `WHERE VALUE` | Wartość, od której zacząć: identyfikator prezesa albo pierwszą stację. |
| `WHERE COLUMN` | Nazwę kolumny w wierszach zwracanych przez zapytanie, która zawiera następną wartość, za którą trzeba podążyć. |
| `MAX DEPTH` | Opcjonalnie. Ile kroków od początku przejść. Bez niej przejście trwa do końca, do 100 kroków. |

Zapytanie jest tekstem, więc każdy apostrof w nim zapisuje się dwukrotnie: `''{WHERE VALUE}''`. Zwracane przez nie wiersze tworzą graf, więc nazywają `Item`, `Related Item` i inne zwykłe kolumny.

To samo przejście od `A0`, do trzech połączeń dalej:

```sql
SELECT
  'SELECT [To Node], [From Node] AS [Item], [To Node] AS [Related Item]
     FROM [Routes$] WHERE [From Node] = ''{WHERE VALUE}''' AS [TREE QUERY],
  'A0'       AS [WHERE VALUE],
  'To Node'  AS [WHERE COLUMN],
  3          AS [MAX DEPTH]
```

Zapytanie jest uruchamiane dla `A0` i znajduje jego połączenia. Potem po kolei podąża się za `To Node` każdego połączenia, najpierw w głąb. Kolumna nazwana w `WHERE COLUMN`, `To Node`, jest zwracana przez zapytanie tylko po to, aby przejście mogło ją odczytać.
Aby pójść w drugą stronę, od `A9`, zamień dwie kolumny i podążaj za `From Node`:

```sql
SELECT
  'SELECT [From Node], [From Node] AS [Item], [To Node] AS [Related Item]
     FROM [Routes$] WHERE [To Node] = ''{WHERE VALUE}''' AS [TREE QUERY],
  'A9'         AS [WHERE VALUE],
  'From Node'  AS [WHERE COLUMN]
```

- **Pętla kończy się sama.** Za wartością, za którą już podążono, nie podąża się ponownie, więc trasa wracająca do wcześniejszego przystanku nie trwa w nieskończoność. Połączenia, które tworzą pętlę, nadal są w grafie.
- **Wartość znaleziona dwa razy jest przechodzona raz.** Tam, gdzie spotykają się dwie ścieżki, połączenia każdej z nich są zachowane, a to, co leży dalej, jest odczytywane raz.

## Którego użyć

W nowym skrypcie napisz zapytanie rekurencyjne. To ten sam SQL co reszta skryptu, potrafi liczyć poziomy i dołączać nazwy, a to, czego się nauczysz, przyda się w każdej bazie danych SQL. Używaj `TREE QUERY`, gdy skrypt pochodzi z narzędzia Excel,
bo działa wtedy bez zmian, albo gdy chcesz najkrótszej drogi do drzewa, z obsługą pętli i głębokości wykonaną za Ciebie. Oba mogą być w jednym skrypcie, a jeden wiersz może przechodzić w dół, podczas gdy inny przechodzi w górę.

Wiersz `SET PLACEHOLDER` może przechowywać wartość początkową i głębokość w obu zapisach, więc jedna wartość na początku skryptu mówi, czyj to schemat. Tekst symbolu zastępczego jest wstawiany do zapytania przed jego uruchomieniem, więc można go używać także w tekście zapytania.

## Gdzie to zobaczyć

Przykład [schematu organizacyjnego](/pl/examples/org-chart-from-a-spreadsheet/) przechodzi linie podległości w dół i w górę od wybranego pracownika, a pracownika i głębokości ustawiają symbole zastępcze. Jego plik do pobrania zawiera cały skrypt.
Zob. też [kartę SQL](/pl/docs/sql/) i [Symbole zastępcze](/pl/docs/placeholders/).
