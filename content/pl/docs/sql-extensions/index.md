---
title: "Rozszerzenia SQL"
description: "Kolumny o specjalnych nazwach zamieniają SELECT w pętlę, iterację lub przechodzenie po drzewie. Zobacz, co robią rozszerzenia SQL programu Graph Modeler i gdzie opisano każde z nich."
---

# Rozszerzenia SQL

Zapytanie na [karcie SQL](/pl/docs/sql/) zwykle przekształca każdy wiersz wyniku w jeden wiersz grafu. **Rozszerzenia** to kolumny o specjalnych nazwach, dzięki którym
zapytanie może zrobić więcej: powtarzać się dla każdej liczby z zakresu, uruchamiać drugie zapytanie dla każdej wartości zwróconej przez pierwsze albo przechodzić przez
hierarchię w dół od wskazanego punktu. Dzięki nim kilka krótkich zapytań może zbudować oś czasu, schemat organizacyjny lub mapę tras z tabeli, która sama ich nie zawiera.

**Polecenie** to wiersz skryptu, na przykład `RESET` lub `PUBLISH`, opisany na stronie [karty SQL](/pl/docs/sql/#polecenia). **Rozszerzenie** jest częścią instrukcji
`SELECT`.

## Jak to działa

- **Kolumna włącza rozszerzenie.** Dodaj do `SELECT` kolumnę, na przykład `TRUE AS [ENUMERATE]`, razem z kolumnami, które jej towarzyszą.
- **Zapis nazw jest elastyczny.** Wielkość liter, spacje, podkreślenia i łączniki nie mają znaczenia: `[Start At]`, `[START_AT]` oraz `[startat]` to ta sama kolumna.
- **TRUE oznacza włączone.** Kolumna przełączająca jest włączona, gdy zawiera `TRUE`, `yes` lub liczbę różną od 0.
- **Pozostałe kolumny działają jak zwykle.** Zapytanie nadal podaje `Item`, `Related Item`, `Label`, `Style Name` i pozostałe kolumny, które tworzą wiersze grafu.
- **Zapytanie wewnątrz zapytania jest tekstem.** `ITERATE` i `TREE QUERY` przekazują całe zapytanie jako wartość, więc pojedynczy apostrof w jego treści zapisuje się dwukrotnie: `''{id}''`.

Skrypt napisany dla [narzędzia Excel](/pl/docs/from-excel/), który ich używa, działa tutaj bez zmian.

## Rozszerzenia

<ExtensionCards />

Na stronie [Symbole zastępcze](/pl/docs/placeholders/) wymieniono liczniki, takie jak `{step}` i `{id}`, których używają te zapytania.
