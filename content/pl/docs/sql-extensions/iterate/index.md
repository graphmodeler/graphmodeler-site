---
title: "Iteracja wyników zapytań"
description: "ITERATE uruchamia drugie zapytanie dla każdej wartości zwróconej przez pierwsze, więc skrypt może narysować grupę wierszy dla każdego roku, działu lub klienta. Zobacz kolumny i przykład."
---

# Iteracja wyników zapytań

`ITERATE` uruchamia jedno zapytanie dla każdej wartości, którą zwraca inne zapytanie. Pierwsze zapytanie wymienia wartości, drugie jest uruchamiane raz dla każdej z nich, a wiersze
każdego uruchomienia trafiają do grafu jeden po drugim. W ten sposób skrypt rysuje grupę dla każdego roku, działu lub klienta, gdy nie wie z góry,
jakie one są.

To nie to samo co [generowanie sekwencji](/pl/docs/sql-extensions/enumerate/). Generowanie liczy przez zakres liczb i tworzy nowe dane. Iteracja przechodzi
przez wartości, które już są w danych, i używa każdej z nich, aby zadać pytanie.

## Kolumny

| Kolumna | Co zawiera |
| --- | --- |
| `ITERATE` | `TRUE`, aby ją włączyć. |
| `SQL FOR ID` | Zapytanie, które zwraca kolumnę o nazwie `ID`: wartości, przez które trzeba przejść. |
| `SQL FOR DATA` | Zapytanie uruchamiane raz dla każdego identyfikatora, z `{id}` zastąpionym wartością. |

Oba zapytania są tekstem, więc każdy apostrof w nich zapisuje się dwukrotnie. Kolumna `ID` jest wymagana: zapytanie, które jej nie zwraca, nie tworzy wierszy.
Wartość, która jest pusta albo już została obsłużona, jest pomijana, a wiersz skryptu, który zawiera te trzy kolumny, nie tworzy własnego wiersza.

## Przykład

Arkusz `shells` ma kolumny `Year` i `Shell`. To zapytanie tworzy jeden wiersz `rank="same"` dla każdego roku, który mówi Graphviz, aby umieścił powłoki z danego roku na jednym poziomie:

```sql
SELECT
  'SELECT DISTINCT [Year] AS [ID] FROM [shells$] WHERE [Year] IS NOT NULL AND IsNumeric([Year])' AS [SQL FOR ID],
  'SELECT [Shell] AS [ITEM], TRUE AS [CREATE RANK], ''same'' AS [RANK]
     FROM [shells$] WHERE [Year] = ''{id}''' AS [SQL FOR DATA],
  TRUE AS [ITERATE]
```

Pierwsze zapytanie zwraca `1972`, `1976`, `1978` i pozostałe lata. Drugie jest uruchamiane dla każdego z nich, a jego wiersze są zbierane przez [`CREATE RANK`](/pl/docs/sql-extensions/ranks/) w jeden wiersz:

```
{ rank="same"; "Thompson"; }
{ rank="same"; "Bourne"; "Mashey"; }
{ rank="same"; "Formshell"; "csh"; }
...
```

Zwykłe zapytanie umieściłoby każdą powłokę w jednym wierszu, bo `CREATE RANK` zbiera wiersze jednego zapytania. Uruchomienie zapytania raz dla każdego roku daje wiersz dla każdego z nich.

## Co warto wiedzieć

- **Liczniki liczą dalej.** `{rsc}`, miejsce wiersza w wynikach, liczy dalej od jednego uruchomienia do następnego, więc `sortv={rsc}` w wartości porządkuje wiersze całego skryptu, a nie każdego uruchomienia.
- **Każde uruchomienie jest osobnym zapytaniem.** Kolumny `SQL FOR DATA` są zwykłymi kolumnami, więc jego wiersze mogą mieć etykiety, style i atrybuty.
- **Błąd jest widoczny.** Jeśli jedno z zapytań się nie powiedzie, wiersz skryptu kończy się niepowodzeniem, a jego komunikat mówi dlaczego.
- **Te same kolumny z `CONCATENATE`** łączą wiersze każdego uruchomienia w jedną wartość, zamiast tworzyć wiersze. Zob. [Łączenie wartości](/pl/docs/sql-extensions/concatenate/).

## Gdzie to zobaczyć

Przykład [osi czasu](/pl/examples/timeline-roadmap/) używa `ITERATE`, aby umieścić wydarzenia z danego roku na jednym poziomie, a jego plik do pobrania zawiera cały skrypt.
