---
description: "Tryb prosty to mniejsze okno do uruchamiania gotowego modelu: wybierz plik z danymi, wpisz wartości, o które prosi, naciśnij Uruchom i obejrzyj graf."
---

# Tryb prosty

Ktoś buduje model. Ktoś inny musi go tylko używać: wybrać plik z tego miesiąca, wpisać interesujący go dział i obejrzeć graf.

**Tryb prosty** to okno dla tej drugiej osoby. Pokazuje to, co jest potrzebne do uruchomienia modelu, i żadnych narzędzi do jego edycji, więc niewiele może pójść źle.

::: info Gdzie jest przełącznik
Przełącznik jest na [pasku tytułu](/pl/docs/title-bar/). Okno jest w trybie pełnym przy każdym uruchomieniu programu, a projekt może prosić o otwarcie
w trybie prostym (zob. [Zapisz kopię do udostępnienia](/pl/docs/sharing/)).
:::

<img class="shot shot-light" src="/shots/simple-mode-light.png" alt="Okno w trybie prostym: lewy panel z plikiem z danymi, parametrem i przyciskiem Uruchom oraz diagram trzech osób">
<img class="shot shot-dark" src="/shots/simple-mode-dark.png" alt="Okno w trybie prostym w ciemnym motywie">

## Co jest w oknie

| Część | Co zawiera |
| --- | --- |
| **Trzy karty** | [Diagram](/pl/docs/diagram/), [Graf wiedzy](/pl/docs/knowledge-graph/) i [DOT](/pl/docs/dot/), w osobnej tabletce. Kart, na których powstaje model, takich jak Dane, Style i SQL, tu nie ma. |
| **Lewy panel** | **Nowy**, **Otwórz**, **Zapisz**, **Zapisz jako** i **Zapisz kopię do udostępnienia**, nazwa projektu (której nie można tu zmienić), **Plik z danymi** lub **Katalog z danymi**, **Parametry**, przycisk **Uruchom** i sekcja **Publikowanie**, która działa tak samo jak w trybie pełnym: zob. [lewy panel](/pl/docs/left-pane/#publikowanie). |
| **Przycisk O programie** | Na [pasku tytułu](/pl/docs/title-bar/), tak jak w trybie pełnym, więc tutaj także można wpisać klucz licencyjny. |

Pod przyciskami panel pokazuje wybór **Widoku stylów**, gdy projekt ma ich kilka, oraz komunikaty o grafie.

::: info Bez Cofnij i Ponów
Tryb prosty nie edytuje modelu, więc nie ma czego cofać, a skróty klawiszowe nic nie robią. **Zapisz** i jego skróty działają tak jak w [trybie pełnym](/pl/docs/left-pane/#projekt).
:::

### Na małym ekranie

Gdy model zostanie uruchomiony, zwęź panel, aby zrobić miejsce dla diagramu: przyciskiem u góry panelu lub skrótem **Ctrl+B**.

Wąski pasek zachowuje przyciski **Nowy**, **Otwórz**, **Zapisz**, **Zapisz jako**, **Zapisz kopię do udostępnienia**, **Uruchom** i **Publikuj**, więc model można uruchomić ponownie, na przykład po zmianie
skoroszytu, bez rozwijania panelu. Zob. [Zwężanie panelu](/pl/docs/left-pane/#zwezanie-panelu).

## Uruchamianie modelu

1. Jeśli model czyta wybrany przez Ciebie plik, panel ma pole **Plik z danymi** z przyciskiem katalogu obok. Wybierz własną kopię pliku. Wybór jest zapamiętywany na tym komputerze.
2. W sekcji **Parametry** każda wartość, o którą prosi model, ma pole z pytaniem. Wpisz wartość albo zostaw tę, którą podaje model.
3. Naciśnij przycisk **Uruchom**, ten sam, który jest na karcie SQL. Panel poda, ile wierszy powstało, a graf pojawi się na karcie **Diagram**.

- Model, którego skrypt kończy się wierszem `PREVIEW AS KNOWLEDGE GRAPH`, pokazuje zamiast tego kartę **Graf wiedzy**.
- Naciśnij **Enter** w polu parametru, aby uruchomić model z klawiatury.
- Jeśli autor to umożliwił, kliknij węzeł diagramu, aby zobaczyć model od tego węzła, a przyciskami **Wstecz** i **Naprzód** nad diagramem wróć. Zob. [Klikanie węzłów](/pl/docs/diagram/#klikanie-wezłow).

::: info Po uruchomieniu może być co zapisać
Uruchomienie zastępuje wiersze grafu. Jeśli nowe wiersze różnią się od tych w pliku, projekt jest oznaczany jako zmieniony: **Zapisz** je zachowuje, a zamknięcie programu najpierw pyta. Uruchomienie, które daje znów te same wiersze co w pliku, niczego nie oznacza.
:::

Dopóki nie zapiszesz, nowe wiersze są tylko w pamięci, a **Publikuj** je zapisuje do plików. Kolejne uruchomienie je zastępuje. Jeśli zamkniesz bez zapisywania, w pliku zostaje to, co w nim było.

## Parametry

Każdy parametr to [symbol zastępczy](/pl/docs/placeholders/#własne-symbole-zastepcze) ze skryptu modelu. Autor nadaje mu wartość, którą pole
pokazuje, dopóki nie wpiszesz innej, oraz pytanie, które jest etykietą pola.

Bez pytania etykietą pola jest nazwa symbolu zastępczego, ze spacjami w miejscu podkreśleń.

- Parametr, któremu autor dał [listę](/pl/docs/mappings/#listy), pokazuje opcje do wyboru, tak jak [panel po lewej](/pl/docs/left-pane/#pole-z-lista), zamiast pola do wpisywania.
- Wpisana przez Ciebie wartość zastępuje wartość autora we wszystkich wierszach skryptu, które ustawiają ten symbol zastępczy.
- Wartość może zawierać apostrof lub znak &, na przykład `O'Connell` lub `Asia & Europe`, a model nadal się uruchomi. Gdy skrypt umieszcza wartość w cudzysłowie, program zabezpiecza ją.
- Pole z wartością inną niż wartość modelu ma obok mały przycisk, który przywraca wartość modelu.
- Wartości są przechowywane na tym komputerze, dla tego pliku, i nie są częścią projektu. Plik, który nigdy nie był zapisany, nie może ich przechować, więc obowiązują do jego zamknięcia.

## Pliki, które czyta model

To, o co prosi panel, zależy od tego, jak autor napisał skrypt.

| Panel pokazuje | Kiedy | Co zrobić |
| --- | --- | --- |
| **Plik z danymi** | Wiersz skryptu czyta plik wybrany na [karcie SQL](/pl/docs/sql/#jak-wybierany-jest-plik-dla-wiersza). | Wybierz własną kopię przyciskiem katalogu. |
| **Katalog z danymi** i lista nazw plików | Skrypt podaje nazwy swoich plików, na przykład `sales.csv` i `orders.csv`, bez katalogu. | Wybierz katalog, w którym się znajdują. Każda nazwa jest na liście, a nazwa, której nie ma w katalogu, jest czerwona. |
| **Pliki stałe** | Wiersz podaje plik z katalogiem lub pełną ścieżką, na przykład `C:\data\sales.csv`. | Nic: są czytane tam, gdzie wskazują. Nazwa, której nie znaleziono, jest czerwona, a jej podpowiedź pokazuje ścieżkę. |

Lista, która czyta plik z danymi, liczy się jak wiersz, który go czyta. Gdy nie podano pliku, czyta wybrany przez Ciebie **Plik z danymi**, a sama nazwa jest szukana w **Katalogu z danymi**, więc panel prosi o nie, zanim opcje będą mogły być pokazane.

::: warning Uruchom czeka, aż wszystkie pliki zostaną znalezione
Czerwona nazwa wskazuje brakujący plik. Program nie mówi nic więcej, ponieważ osobą, która może to naprawić, jest autor modelu.
:::

Jeśli wiersz skryptu zawiedzie z innego powodu, panel podaje, ile wierszy miało problem, oraz że autor modelu może je obejrzeć
w trybie pełnym. Wiersze utworzone przez pozostałe wiersze skryptu są nadal rysowane.

## Powrót do trybu pełnego

Naciśnij ponownie przełącznik na pasku tytułu. Nic nie ginie.

Jeśli model został uruchomiony, utworzone przez niego wiersze są na karcie Dane, a projekt jest oznaczony jako zmieniony, gdy różnią się od tych w pliku.

## Jak przygotować model, który dobrze działa w trybie prostym

Jeśli jesteś autorem:

- Umieść zmieniające się wartości w [symbolach zastępczych](/pl/docs/placeholders/#własne-symbole-zastepcze), z komentarzem nad każdym jako pytaniem. [Karta Mapowania](/pl/docs/mappings/#symbole-zastepcze) może je napisać za Ciebie, a lewy panel ma pole dla każdego z nich podczas pracy, więc możesz wypróbować wartość i nacisnąć przycisk **Uruchom SQL**.
- Podawaj nazwy plików z danymi bez katalogu i trzymaj je razem. Wtedy osoba uruchamiająca model wybiera katalog, a to łatwo zmienić co miesiąc.
- Zakończ skrypt wierszem `PREVIEW`, jeśli chcesz, aby graf był pokazywany po każdym uruchomieniu.
- Wypróbuj go: naciśnij przełącznik trybu prostego i uruchom model tak, jak zrobi to odbiorca.
- Gdy działa, [zapisz kopię do udostępnienia](/pl/docs/sharing/) i zdecyduj, czy kopia ma zawierać wyniki.
