---
description: "Znajduj tekst na kartach Dane, Style, SQL, DOT i Graf wiedzy za pomocą Ctrl+F, a na kartach, na których edytujesz, zamieniaj go za pomocą Ctrl+H."
---

# Znajdź i zamień

Jeden mały pasek znajduje tekst na karcie, którą oglądasz, a na kartach, na których wpisujesz dane, może go też zamienić.

Otwiera się w prawym górnym rogu okna, obok kart, i niczego na stronie nie przesuwa.

<img class="shot shot-light" src="/shots/find-light.png" alt="Karta Dane z otwartym paskiem wyszukiwania, pokolorowanymi komórkami zawierającymi tekst i wyraźniejszą bieżącą komórką">
<img class="shot shot-dark" src="/shots/find-dark.png" alt="Karta Dane z otwartym paskiem wyszukiwania w ciemnym motywie">

| Karta | Znajdź (Ctrl+F) | Zamień (Ctrl+H) |
| --- | --- | --- |
| [Dane](/pl/docs/data/), [Style](/pl/docs/styles/), [SQL](/pl/docs/sql/) | Tak | Tak |
| [DOT](/pl/docs/dot/), [Graf wiedzy](/pl/docs/knowledge-graph/) | Tak | Nie: służą do czytania |
| Inne karty, na przykład Ustawienia | Pasek nie jest pokazywany | Nie |

## Znajdowanie

Naciśnij **Ctrl+F** na karcie, którą można przeszukiwać, i zacznij pisać. Jeśli był zaznaczony tekst, pasek zaczyna od niego.

Pasek pokazuje miejsce wśród trafień, na przykład **3 z 17**, a karta oznacza każde trafienie, przy czym bieżące ma wyraźniejszy kolor i jest przewijane do widoku.

| Klawisz | Co robi |
| --- | --- |
| **Ctrl+F** | Otwiera pasek albo wraca do jego pola z zaznaczonym tekstem, więc pisanie zastępuje szukaną frazę. |
| **Enter** i **Shift+Enter** | Następne i poprzednie trafienie. Na końcach przechodzą na drugi koniec. |
| **F3** i **Shift+F3** | To samo, z dowolnego miejsca. |
| **Alt+C** | Rozróżnia wielkość liter: gdy jest włączone, `Node` nie znajduje `node`. Na początku jest wyłączone. |
| **Esc** | Zamyka pasek i ustawia kursor na trafieniu, przy którym byłeś, albo zaznacza je w tekście DOT. |

- Pasek należy do okna, a nie do karty. Zachowuje to, co wpisałeś, gdy przejdziesz na inną kartę, i szuka ponownie na tej karcie.
- Karta szuka ponownie także wtedy, gdy zmienia się jej tekst, więc licznik pozostaje prawdziwy podczas edycji.

### Co przeszukuje każda karta

| Karta | Co jest przeszukiwane | Co liczy się jako trafienie |
| --- | --- | --- |
| Dane, Style i SQL | Tekst w komórkach, wiersz po wierszu. Wiersze zamienione w komentarz są przeszukiwane jak każde inne. | **Komórka**, więc komórka zawierająca frazę dwa razy liczy się raz. |
| DOT | Tekst. | Każde miejsce, w którym jest fraza, malowane na tle kolorowego tekstu. |
| Graf wiedzy | Surowy tekst według wierszy, a drzewo według kluczy i wartości. Przełączenie między widokiem **Surowy** a **Drzewo** powoduje ponowne wyszukanie w nowym widoku. | Wiersz albo klucz lub wartość. |

- Na kartach Dane, Style i SQL nie są przeszukiwane nagłówki kolumn ani kolumny ukryte w menu **Kolumny**.
- Wielkie i małe litery są traktowane jednakowo, chyba że włączysz **Rozróżniaj wielkość liter**.

::: info Znaki diakrytyczne mają znaczenie
Litery ze znakami diakrytycznymi nie są traktowane jak litery bez nich: `zolw` nie znajduje `żółw`.
:::

## Zamienianie

Na kartach, na których edytujesz, naciśnij **Ctrl+H**, aby pokazać wiersz Zamień pod polem Znajdź, albo naciśnij strzałkę po lewej stronie paska. Wpisz nowy tekst, a następnie:

| Element | Działanie |
| --- | --- |
| **Zamień** (lub **Enter** w polu Zamień) | Zmienia bieżące trafienie i przechodzi do następnego. |
| **Zamień wszystko** (lub **Ctrl+Alt+Enter**) | Zmienia każde trafienie na karcie, a na przycisku podaje, ile komórek zmieni, na przykład **Zamień wszystko (58)**. |

Zamiana dotyczy komórek, w których można pisać: kolumn tekstowych kart Dane, Style i SQL. Zmienia je tak, jak zmieniłoby je pisanie, więc diagram, tekst DOT i graf wiedzy podążają za zmianą.

- **To jeden krok do cofnięcia.** Zamień wszystko to jeden wpis o nazwie **Zamień w komórkach**, a jedno **Ctrl+Z** przywraca każdą komórkę. Pojedyncza zamiana nazywa się **Zamień w komórce**.
- **Działa na bieżącej karcie.** Zamień wszystko nigdy nie zmienia innej karty.
- **Wiersze zamienione w komentarz też są zmieniane**, tak jak robiło to narzędzie Excel.
- **Nowy tekst jest brany dosłownie.** Nic w nim nie jest wzorcem: `$` i `\` to zwykłe znaki, puste pole Zamień usuwa znaleziony tekst, a nowy tekst nie jest
  ponownie przeszukiwany, więc zamiana `a` na `ab` nie zapętla się.

::: warning Niektórych komórek nie da się zamienić
Komórki, w której wybiera się wartość z listy, na przykład **Nazwa stylu** lub **Rodzaj stylu**, oraz kolumny, która jest tylko wyświetlana, zamiana nie zmieni.
Pasek podaje, ile takich komórek zawierało tekst, więc nic nie jest pomijane po cichu, a możesz je zmienić ręcznie.
:::

::: tip Sprawdź, zanim zamienisz wszystko
Najpierw przejdź przez kilka trafień i przeczytaj liczbę na przycisku. Jeśli jest większa, niż się spodziewałeś, włącz **Rozróżniaj wielkość liter** albo wydłuż frazę. Zamiana, która
poszła za daleko, jest jedno Cofnij dalej, ale łatwiej jej nie potrzebować.
:::

## Czego nie robi

- Nie ma wzorców (wyrażeń regularnych) ani opcji całych słów.
- Nie przeszukuje wszystkich kart naraz. Wyszukiwanie znajduje tekst na jednej karcie, a zamiana zmienia jedną kartę.
