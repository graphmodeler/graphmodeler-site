---
title: "Generowanie sekwencji liczb"
description: "ENUMERATE tworzy wiersz dla każdej liczby z zakresu, więc zapytanie może wypełnić luki w ciągu lat albo zbudować oś czasu. Zobacz kolumny, limity i przykłady."
---

# Generowanie sekwencji liczb

`ENUMERATE` sprawia, że zapytanie powtarza się dla każdej liczby z zakresu. Tworzy dane, których nie ma w żadnej tabeli, więc wypełnia luki w ciągu. Weźmy
oś czasu z wydarzeniami w latach 1972, 1976 i 1990: węzeł dla każdego roku, w którym jest wydarzenie, postawiłby 1976 obok 1990, jakby dzielił je jeden rok.
Węzeł dla każdego roku od pierwszego do ostatniego zachowuje odstępy między nimi.

::: tip Bez pisania SQL
Na karcie [Mapowania](/pl/docs/mappings/#utworz-po-jednym-dla-kazdej-liczby) mapowanie węzłów, albo mapowanie krawędzi, które łączy każdy wiersz z poprzednim, pisze to zapytanie, gdy w **Więcej opcji** zaznaczysz **Utwórz po jednym dla każdej liczby**.
:::

## Kolumny

| Kolumna | Co zawiera |
| --- | --- |
| `ENUMERATE` | `TRUE`, aby włączyć pętlę. |
| `START AT` | Pierwszą liczbę. |
| `STOP AT` | Ostatnią liczbę, która jest uwzględniana. |
| `STEP BY` | Wartość dodawaną za każdym razem. Może być ujemna, aby liczyć w dół. |
| `MAX CYCLES` | Opcjonalnie. Największą liczbę wierszy, jaką może utworzyć zapytanie. |

Każda liczba zastępuje `{step}` wszędzie, gdzie jest wpisany w innych kolumnach wiersza: `Item`, `Label`, `Style Name`, `Attributes` i tak dalej.

## Przykłady

Węzeł dla co drugiej liczby:

```sql
SELECT TRUE AS [ENUMERATE], 1 AS [START AT], 5 AS [STOP AT], 2 AS [STEP BY],
       '{step}' AS [Item], 'Year {step}' AS [Label], 'Year' AS [Style Name]
```

Tworzy trzy wiersze z pozycjami `1`, `3` i `5`. Takie zapytanie nie potrzebuje tabeli, więc nie ma `FROM`.

Zakres może pochodzić z danych. To zapytanie tworzy węzeł dla każdego roku od najwcześniejszego w arkuszu do najpóźniejszego:

```sql
SELECT TRUE AS [ENUMERATE], MIN(CLng([Year])) AS [START AT], MAX(CLng([Year])) AS [STOP AT],
       1 AS [STEP BY], '{step}' AS [Item], '{step}' AS [Label]
FROM [shells$]
WHERE IsNumeric([Year])
```

Jeśli do arkusza zostanie dodany rok, następne uruchomienie ma dla niego węzeł, a także dla lat pomiędzy. `WHERE IsNumeric` pomija wartość, która nie jest rokiem, na przykład słowo `future`.

Z [`CREATE EDGES`](/pl/docs/sql-extensions/chaining/) liczby są zamiast tego łączone w łańcuch:

```sql
SELECT TRUE AS [CREATE EDGES], TRUE AS [ENUMERATE], 1965 AS [START AT], 1969 AS [STOP AT],
       1 AS [STEP BY], '{step}' AS [Item]
```

Tworzy cztery krawędzie, `1965` do `1966`, `1966` do `1967`, `1967` do `1968` i `1968` do `1969`: o jedną mniej niż liczb, bo łańcuch z pięciu ogniw ma cztery połączenia.
Łańcuch idzie za krokiem: z krokiem `-1` od `1969` do `1965` biegnie od `1969` do `1968` i dalej w dół, a z krokiem `10` łączy dekady.
Oba zapytania razem są szkieletem osi czasu: węzły z ich stylem i krawędzie między nimi.

## Co warto wiedzieć

- **Liczenie w dół.** `10 AS [START AT], 1 AS [STOP AT], -3 AS [STEP BY]` daje `10`, `7`, `4` i `1`.
- **Zakres, którego nie można osiągnąć.** Jeśli krok idzie w złą stronę, jak w `5` do `1` co `1`, zapytanie tworzy jeden wiersz, z `{step}` ustawionym na 1.
- **Limit 10 000.** Jedno zapytanie tworzy najwyżej 10 000 wierszy, co powstrzymuje pomyłkę przy pisaniu, taką jak dodatkowe zero, przed zapełnieniem siatki. `MAX CYCLES` ustawia limit niższy albo wyższy.
- **Liczby całkowite.** Trzy liczby są odczytywane jako liczby całkowite, a wartość, która nie jest liczbą, jest odczytywana jako 0.
- **Krok 0** jest odczytywany jako 1.

## Gdzie to zobaczyć

Przykład [osi czasu](/pl/examples/timeline-roadmap/) używa go, aby utworzyć węzeł dla każdego roku, i łączy je w łańcuch za pomocą `CREATE EDGES`. Jego plik do pobrania zawiera cały skrypt.
Zob. też stronę [Symbole zastępcze](/pl/docs/placeholders/), gdzie opisano `{step}` i inne liczniki, oraz [Iteracja wyników zapytań](/pl/docs/sql-extensions/iterate/), gdzie opisano drugi rodzaj pętli.
