---
title: Pierwsze kroki z Graph Modeler
description: "Zbuduj pierwszy graf w kilka minut: utwórz projekt, wpisz wiersze, nadaj im wygląd, rozmieść je, opublikuj pliki i zapisz projekt."
---

# Pierwsze kroki

To zajmuje kilka minut i kończy się grafem na ekranie oraz plikiem, który zapisałeś.

::: info Wymagania
Potrzebujesz programu Graph Modeler, a żeby zobaczyć obraz, także Graphviz: kopii [dołączonej do programu](/pl/docs/builtin-graphviz/) albo
[zainstalowanej przez Ciebie](/pl/download/#zainstaluj-graphviz). Wszystko, co jest przed obrazem, działa bez niego.
:::

## 1. Utwórz projekt

Otwórz aplikację. Zaczyna od nowego projektu: kilku pustych wierszy na karcie **Dane** i stylów, które ma każdy projekt.

Karty są w czterech szarych tabletkach, a każda ma małą ikonę w kolorze swojej grupy. Otwarta karta jest obwiedziona:

| Tabletka | Karty |
| --- | --- |
| Zielona | Dane, Mapowania i SQL |
| Fioletowa | Projektant stylów i Style |
| Czerwona | Diagram, Graf wiedzy i DOT |
| Szara | Ustawienia i SVG |

Przycisk **O programie** jest na pasku tytułu.

[Lewy panel](/pl/docs/left-pane/) zawiera nazwę projektu i przyciski **Nowy**, **Otwórz**, **Zapisz** i **Zapisz jako**, potem **Cofnij** i **Ponów**, a potem
**Publikuj**. Projekt jest zapisywany jako plik `.json`.

## 2. Wpisz elementy

1. Na karcie **Dane** wpisz nazwę w kolumnie **Pozycja** w pierwszym wierszu: `Zamówienie przyjęte`. To węzeł, a jego wiersz ma niebieską elipsę.
2. W następnym wierszu wpisz `Sprawdzenie płatności`, a w kolejnym `Wysyłka zamówienia`.
3. Aby połączyć dwa z nich, wpisz jeden w kolumnie **Pozycja**, a drugi w kolumnie **Pozycja powiązana**. Wiersz z `Zamówienie przyjęte` i `Sprawdzenie płatności` to krawędź od pierwszego do drugiego, a jego oznaczeniem jest pomarańczowa strzałka.
4. W ten sam sposób dodaj krawędź od `Sprawdzenie płatności` do `Wysyłka zamówienia`.

Diagram pojawia się obok danych, więc widzisz, jak zmienia się podczas pisania. Jeśli nie widzisz obrazu, zob. [Bez Graphviz](/pl/docs/diagram/#bez-graphviz).

<img class="shot shot-light" src="/shots/data-light.png" alt="Karta Dane z wpisanym małym grafem">
<img class="shot shot-dark" src="/shots/data-dark.png" alt="Karta Dane w ciemnym motywie">

::: tip Więcej miejsca na dane
Przycisk z podzielonym oknem na pasku narzędzi ukrywa diagram, aby dane zajęły całą szerokość. Diagram jest zawsze na karcie **Diagram**.
:::

## 3. Nadaj im wygląd

Każdy dotychczasowy węzeł i krawędź używa zwykłego stylu domyślnego, więc wszystkie wyglądają tak samo. Zmienia to styl.

1. Otwórz kartę **Projektant stylów** i wybierz **Węzeł**.
2. Wybierz kształt, na przykład zaokrąglony prostokąt, i kolor wypełnienia. Podgląd zmienia się wraz z wyborem.
3. Jako **Nazwa stylu** wpisz `Krok` i naciśnij **Zapisz w stylach**.
4. Wróć na kartę **Dane** i wpisz `Krok` w komórce **Nazwa stylu** wierszy węzłów albo wybierz go z listy.

Każdy wiersz, który używa stylu `Krok`, podąża za nim, więc gdy znów zmienisz styl, wszystkie zmienią się razem. Zob. [Projektant stylów](/pl/docs/designer/) i
[kartę Style](/pl/docs/styles/).

## 4. Powiedz, co oznaczają

Styl mówi, jak coś wygląda. Może też mówić, czym to jest, i to właśnie przenosi graf wiedzy.

1. Na karcie **Style** kliknij komórkę **Format** stylu `Krok` i naciśnij ołówek, który otwiera styl w **Projektancie stylów**.
2. Wpisz **Opis**, na przykład `Krok procesu`.
3. Naciśnij ołówek obok **Właściwości** i dodaj jedną lub dwie właściwości: **Nazwa**, na przykład `właściciel`, i **Wartość**, na przykład `"Dział realizacji"`.
4. Naciśnij **Zapisz w stylach**.

::: tip Jak odczytywana jest wartość
Sama liczba lub `true` jest odczytywana jako liczba lub wartość prawda/fałsz, a wartość w cudzysłowie jest tekstem.
:::

Na obrazie nic się nie zmienia. Otwórz kartę **Graf wiedzy**, a styl będzie tam z opisem i właściwościami. Zob. [Projektant stylów](/pl/docs/designer/#opis-i-własciwosci).

## 5. Rozmieść je

Otwórz kartę **Diagram**. Przyciski nad obrazem zmieniają układ, więc wypróbuj kilka. Zob. [kartę Diagram](/pl/docs/diagram/).

- Proces łatwiej czytać od lewej do prawej.
- Silniki układu rozmieszczają węzły na różne sposoby.

## 6. Opublikuj {#publish}

W lewym panelu, w sekcji **Publikowanie**:

| Wybór | Co zrobić |
| --- | --- |
| **Katalog** | Wybierz, dokąd trafiają pliki. Na początku jest to katalog pliku projektu albo folder Dokumenty, jeśli projekt nie jest jeszcze zapisany. |
| **Nazwa pliku** | Wpisz nazwę. Podgląd pokazuje, jak będzie się nazywał następny plik. |
| **Zapisz** | Włącz to, czego chcesz: diagram, graf wiedzy, kod źródłowy DOT lub dowolne ich połączenie. |
| **Dodaj do nazwy** | Nic, datę i godzinę albo licznik. Dzięki licznikowi każde publikowanie tworzy nowy plik, zamiast zastępować poprzedni. |

Naciśnij **Publikuj**, a zapisane pliki zostaną wymienione; kliknij jeden, aby go otworzyć. **Publikuj wszystkie widoki** zapisuje zestaw dla każdego [widoku](/pl/docs/styles/#widoki).
Panel jest opisany na [osobnej stronie](/pl/docs/left-pane/).

- Diagram może być plikiem SVG, PNG, PDF i innym; format ustawia się na karcie **Ustawienia**. Dołączony Graphviz zapisuje tylko SVG, więc PNG i PDF wymagają [zainstalowanego Graphviz](/pl/download/#zainstaluj-graphviz).
- Graf wiedzy to plik JSON, opisany na stronie [karty Graf wiedzy](/pl/docs/knowledge-graph/).

## 7. Zapisz projekt

**Zapisz** zapisuje projekt do pliku `.json`. Otwórz go później ponownie, a Twoje wiersze, style i ustawienia wrócą.

Plik jest zwykłym tekstem, który możesz czytać, przechowywać w systemie kontroli wersji albo generować z innego programu.

## Co dalej

- Buduj wiersze z arkusza kalkulacyjnego, zamiast je wpisywać: wybierz jego kolumny na [karcie Mapowania](/pl/docs/mappings/) albo napisz zapytania na [karcie SQL](/pl/docs/sql/).
- Nadaj kolory rodzajom elementów, dając każdemu rodzajowi własny styl, i użyj [widoków](/pl/docs/styles/#widoki), aby z tych samych wierszy uzyskać przegląd i
  szczegółowy obraz.
- Przekaż swój graf narzędziu AI za pomocą [grafu wiedzy](/pl/docs/knowledge-graph/).
- Przekaż gotowy model komuś, kto musi go tylko uruchomić: [Tryb prosty](/pl/docs/simple-mode/) i [Zapisz kopię do udostępnienia](/pl/docs/sharing/).
