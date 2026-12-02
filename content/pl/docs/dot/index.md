---
description: "Karta DOT pokazuje kod źródłowy DOT Graphviz, który Graph Modeler zapisuje z Twoich wierszy i stylów, więc widać dokładnie, co robi dane ustawienie."
---

# Karta DOT

DOT to tekst, który czyta Graphviz. Graph Modeler zapisuje go z Twoich wierszy i stylów, a karta DOT pokazuje go tak, jak zostanie wysłany do Graphviz.

Nigdy nie musisz sam pisać kodu DOT, ale jego czytanie to najszybszy sposób, aby zobaczyć, co dokładnie robi ustawienie lub styl.

<img class="shot shot-light" src="/shots/dot-light.png" alt="Karta DOT z kolorowanym kodem źródłowym i numerem obok każdego wiersza">
<img class="shot shot-dark" src="/shots/dot-dark.png" alt="Karta DOT w ciemnym motywie">

Tekst jest kolorowany, aby łatwiej go czytać: słowa kluczowe, takie jak `digraph` i `subgraph`, nazwy atrybutów, teksty w cudzysłowie, liczby, strzałki i komentarze
mają każde swój kolor.

::: info Bardzo duży graf jest pokazywany bez kolorów
Graf dłuższy niż pół miliona znaków jest pokazywany bez kolorów, aby karta działała szybko.
:::

## Przyciski

| Element | Działanie |
| --- | --- |
| **Kopiuj** | Umieszcza cały tekst w schowku. |
| **Zapisz** | Zapisuje go do wybranego pliku `.gv`. |
| **Wcięcie** | Ustawia, o ile spacji wcinany jest każdy poziom, od zera do ośmiu. Zmienia tekst, a nie graf. |
| **Ctrl+F** | Przeszukuje tekst i maluje każde trafienie na tle kolorów, przy czym bieżące jest wyraźniejsze i przewijane do widoku. |

- Kod DOT służy do czytania, więc wyszukiwanie nie ma funkcji Zamień. Zob. [Znajdź i zamień](/pl/docs/find-and-replace/).
- Pasek u dołu liczy znaki i wiersze.

::: tip Zapisuj kod DOT przy każdym publikowaniu
Plik DOT można też zapisywać za pomocą **Publikuj**. Włącz w lewym panelu trzeci przycisk **Zapisz**, ten z nawiasami kątowymi.
:::

## Co zawiera

| Część kodu DOT | Skąd pochodzi |
| --- | --- |
| Nazwa grafu | Nazwa projektu. |
| Ustawienia zapisane w grafie | Ustawienia takie jak kierunek, kolejność rysowania i wszelkie dodatkowe opcje wpisane na karcie Ustawienia. |
| Węzeł lub krawędź dla każdego wiersza | Atrybuty jego stylu, a potem wiersza. |
| `subgraph` dla każdego klastra | Styl wiersza, który go otwiera. |
| Surowy kod DOT | Każdy wiersz utworzony z `>`, zapisany dokładnie tak, jak go wpisano. |

Problemy, które aplikacja znajduje w danych, są wymieniane w lewym panelu.

## Użycie w innych miejscach

Tekst jest zwykłym kodem DOT. Wklej go do dowolnego narzędzia, które czyta Graphviz, uruchom go poleceniem `dot` albo przechowuj razem z dokumentami.

Strony Graphviz opisują ten język na [graphviz.org](https://graphviz.org/doc/info/lang.html).
