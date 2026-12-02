---
title: "Dzielenie długich etykiet"
description: "SPLIT LENGTH i LINE ENDING dzielą długą etykietę na wiersze o wybranej długości, gdy zapytanie tworzy wiersze. Zobacz kolumny, zakończenia wierszy i na co uważać."
---

# Dzielenie długich etykiet

Długa etykieta poszerza węzeł i rozciąga diagram. `SPLIT LENGTH` dzieli etykietę na wiersze, gdy zapytanie tworzy wiersz, więc tekst zadania, stacji lub wydarzenia
pozostaje w zwartym węźle, bez ręcznego dodawania podziałów wierszy do danych.

## Kolumny

| Kolumna | Co zawiera |
| --- | --- |
| `SPLIT LENGTH` | Największą liczbę znaków w wierszu. Liczba większa od 0 włącza dzielenie. |
| `LINE ENDING` | Tekst, który łączy wiersze. Opcjonalnie: bez niego wiersze są łączone przez `\n`. |

Obie kolumny są w wierszu, którego dotyczą, więc jedno zapytanie może dzielić niektóre etykiety, a inne nie, albo używać różnych długości.

```sql
SELECT [Task] AS [Item], [Description] AS [Label], 14 AS [SPLIT LENGTH]
FROM [tasks$]
```

Opis taki jak `This is a very long label that stretches the node` staje się czterema wierszami: `This is a very`, `long label`, `that stretches` i `the node`.

## Gdzie następuje podział

- **Tylko na spacjach.** Wiersz jest tak długi, jak może być bez przekroczenia limitu, i kończy się na ostatniej spacji przed nim. Słowo dłuższe niż limit pozostaje całe, w osobnym wierszu:
  przy długości 10 `Internationalization of the extraordinarily long identifiers` daje `Internationalization`, `of the`, `extraordinarily`, `long` i `identifiers`.
- **Podziały, które już są, pozostają.** `\n`, `\r`, `\l`, `<br/>` albo prawdziwy znak nowego wiersza w tekście są zachowywane jako podział, a każda część jest dzielona osobno. Wszystkie są zastępowane wybranym zakończeniem wiersza.
- **Spacje są porządkowane.** Powtórzone spacje stają się jedną, a tekst jest przycinany.
- **Liczniki są pierwsze.** Symbol zastępczy taki jak `{rsc}` jest zastępowany przed zmierzeniem etykiety, więc liczy się długość gotowego tekstu.
- **Tylko etykiety.** Kolumny działają na `Label` i `External Label`. Podpowiedź, etykieta końca i etykieta początku pozostają tak, jak je zapisano.
- **Bez dzielenia.** `SPLIT LENGTH`, które jest 0, jest ujemne albo nie jest liczbą, zostawia etykietę bez zmian.

## Zakończenia wierszy

Zakończenie wiersza decyduje, jak Graphviz wyrównuje każdy wiersz, albo jakiego rodzaju jest podział.

| Zakończenie wiersza | Co robi |
| :---: | --- |
| `\n` | Nowy wiersz, z wierszami wyśrodkowanymi. To ustawienie domyślne. |
| `\l` | Nowy wiersz, z wierszami wyrównanymi do lewej. |
| `\r` | Nowy wiersz, z wierszami wyrównanymi do prawej. |
| `\|` | Podział kształtu rekordu, który zapisuje swoje pola obok siebie albo jedno pod drugim. |
| `<br/>` | Podział etykiety podobnej do HTML. |

Zapisuj je jako pokazane dwa znaki, ukośnik odwrotny i literę, a nie jako nowy wiersz. Zakończeniem wiersza może być też dowolny inny tekst.

```sql
SELECT [Task] AS [Item], [Description] AS [Label], 14 AS [SPLIT LENGTH], '\l' AS [LINE ENDING]
FROM [tasks$]
```

Daje to te same cztery wiersze, wyrównane do lewej.

## Etykiety podobne do HTML

Etykietę zapisaną jako HTML, taką jak `<<b>Fix Crash on Save</b><br/><br/>Resolve the crash>`, można podzielić za pomocą `'<br/>' AS [LINE ENDING]`. Znaczniki `<br/>`, które już w niej są, są zachowywane, a nowe są dodawane tam, gdzie dzielą się wiersze. Dwie rzeczy, które warto wiedzieć:

- **Znaczniki się liczą.** Znaczniki są częścią mierzonego tekstu, więc długość 24 pozwala na mniej widocznego tekstu w wierszu, który zawiera znacznik.
- **Spacja wewnątrz znacznika może być podziałem.** Dzielenie nie wie, czym jest znacznik, więc znacznik ze spacjami, taki jak `<font face='Verdana'>`, może zostać przecięty na dwie części. Zachowaj prosty zapis w etykiecie albo umieść czcionkę w stylu.

## Gdzie to zobaczyć

[Tablica kanban](/pl/examples/kanban-board/) dzieli tekst każdej karteczki na 24 znakach z `<br/>` jako zakończeniem wiersza, aby zmieścił się na karteczce. Przykład [osi czasu](/pl/examples/timeline-roadmap/)
dzieli etykiety swoich krawędzi na 20 znakach. Każdy plik do pobrania zawiera cały skrypt.
