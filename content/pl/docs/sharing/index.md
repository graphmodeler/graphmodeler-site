---
description: "Zapisz kopię projektu dla innej osoby i wybierz, co przekazać: wszystko, model bez wyników albo tylko graf."
---

# Zapisz kopię do udostępnienia

**Zapisz** zachowuje wszystko i o nic nie pyta, ponieważ służy do Twojej własnej pracy. **Zapisz kopię do udostępnienia** służy do innej sytuacji:
chcesz komuś przekazać projekt i chcesz wybrać, co ma się w nim znaleźć.

::: info Twój projekt się nie zmienia
Polecenie tworzy osobny plik i nigdy nie zmienia otwartego projektu ani pliku, w którym ten projekt jest zapisany.
:::

| Gdzie | Polecenie |
| --- | --- |
| [Lewy panel](/pl/docs/left-pane/) | Przycisk obok **Zapisz jako**. |
| Menu **Plik** | **Zapisz kopię do udostępnienia**. |
| [Tryb prosty](/pl/docs/simple-mode/) | Niedostępne: tryb prosty nie ma nic własnego do udostępnienia. |

<img class="shot shot-light" src="/shots/sharing-light.png" alt="Okno zapisywania kopii do udostępnienia z trzema opcjami i listą tego, co zawiera kopia">
<img class="shot shot-dark" src="/shots/sharing-dark.png" alt="Okno zapisywania kopii do udostępnienia w ciemnym motywie">

## Co zawiera plik projektu

Plik projektu nie zawiera Twojego arkusza kalkulacyjnego. Zawiera **wiersze grafu**, **style**, **ustawienia** oraz **SQL** skryptu
z ustawieniem **źródła danych**, czyli nazwą pliku i jego katalogu.

Dlatego projekt, który został już uruchomiony, zawiera swój graf bez arkusza kalkulacyjnego.

Projekt zawiera też [listy](/pl/docs/mappings/#listy), które dają symbolowi zastępczemu jego opcje.

::: info Projekt z listą otworzy tylko nowszy program
Projekt, który ma listę, jest zapisywany w nowszej postaci pliku, a starszy Graph Modeler odmawia jego otwarcia, aby nie zgubić listy. Projekt bez list otwiera się w każdej wersji.
:::

::: warning Co nadal może coś zdradzić
Treść grafu, czyli jego etykiety, podpowiedzi i właściwości, oraz treść SQL: nazwy arkuszy i kolumn, Twoje filtry oraz
nazwa i ścieżka pliku z danymi.
:::

## Trzy opcje

| Opcja | Co zawiera kopia | Co może zrobić odbiorca |
| --- | --- | --- |
| **Wszystko** | Model i wyniki ostatniego uruchomienia. | Obejrzeć graf i uruchomić model, jeśli ma plik z danymi. |
| **Tylko model** | Model bez wyników. | Wybrać własny plik z danymi i nacisnąć **Uruchom**. |
| **Tylko graf** | Graf bez SQL, filtrów i źródła danych. | Obejrzeć graf, ale nie zobaczyć, jak powstał. |

- Pominięcie zarówno wyników, jak i SQL dałoby pusty plik, więc ta możliwość nie jest oferowana.
- Projekt bez SQL nie ma czego pomijać, więc okno o nic nie pyta: kopia jest taka sama jak projekt.

### Lista zawartości kopii

Lista pod opcjami pokazuje, co znajdzie się w kopii, i zmienia się wraz z wyborem: graf z liczbą wierszy, style,
ustawienia, SQL z liczbą wierszy skryptu oraz źródło danych. Wszystko, co zostanie pominięte, jest przekreślone.

::: tip Przeczytaj obie uwagi przed wysłaniem pliku
Mówią, co zostanie przekazane: graf pokazuje treść swoich etykiet, podpowiedzi i właściwości, a SQL wymienia plik z danymi, jego kolumny i Twoje filtry.
:::

## Otwórz w trybie prostym

Przy opcjach **Wszystko** i **Tylko model** pole wyboru pyta, czy kopia ma się **otwierać w trybie prostym**. To rozwiązanie dla osób, które
tylko uruchamiają model; tryb pełny jest o jedno kliknięcie stąd, na [pasku tytułu](/pl/docs/title-bar/).

- Pole jest początkowo ustawione tak, jak prosi już projekt.
- Kopia z opcją **Tylko graf** zawsze otwiera się w trybie prostym, ponieważ graf bez SQL służy tylko do oglądania.
- Prośba jest zapisywana w pliku, w jego ustawieniach. Naciśnięcie przełącznika w oknie nigdy jej nie zmienia.

## Sprawdzenie przed udostępnieniem

Gdy kopia zawiera SQL i prosi o tryb prosty, program przegląda skrypt, zanim zapyta, gdzie zapisać plik. W trybie prostym
odbiorca wybiera własny plik z danymi i naciska **Uruchom**, więc niektóre wiersze nie zachowałyby się tak, jak oczekuje.

Program wymienia je, każdy z jego wierszem na karcie SQL:

| Wiersz | Dlaczego jest na liście |
| --- | --- |
| Plik z katalogiem, na przykład `data\sales.csv` | Katalog wybrany przez odbiorcę go nie dotyczy. |
| Pełna ścieżka, na przykład `C:\data\sales.csv` | Plik znajdzie się tylko na Twoim komputerze. |
| Wiersz `SET DATA FILE` | Wiersze po nim czytają jego plik, niezależnie od pliku wybranego przez odbiorcę. |
| [Lista](/pl/docs/mappings/#listy), która czyta plik z katalogiem lub pełną ścieżką | Osoba, która wybiera plik, jej nie zmienia. Są wypisane pod własnym nagłówkiem, z nazwami list. |

<img class="shot shot-light" src="/shots/sharing-check-light.png" alt="Sprawdzenie przed udostępnieniem z listą wiersza z katalogiem i wiersza z pełną ścieżką">
<img class="shot shot-dark" src="/shots/sharing-check-dark.png" alt="Sprawdzenie przed udostępnieniem w ciemnym motywie">

Okno pyta: **Czy na pewno tego chcesz?**

| Przycisk | Działanie |
| --- | --- |
| **Wróć** | Wraca do opcji i nic nie zapisuje. |
| **Mimo to zapisz kopię** | Kontynuuje zapisywanie. |

- Model, w którym nie ma nic do wymienienia, nie jest sprawdzany.
- Nazwy bez katalogu, na przykład `sales.csv`, nigdy nie trafiają na listę: podążają za katalogiem wybranym przez odbiorcę.

## Zapisywanie

**Zapisz kopię…** pyta o nazwę pliku i proponuje nazwę projektu z końcówką, która odróżnia kopie:

| Opcja | Końcówka |
| --- | --- |
| **Tylko model** | **- tylko model** |
| **Tylko graf** | **- tylko graf** |
| **Wszystko** | **- kopia** |

Po zapisaniu panel informuje o tym pod przyciskami. Twój projekt pozostaje bez zmian.

## Co widzi osoba, która otwiera kopię

| Kopia | Otwiera się z |
| --- | --- |
| **Wszystko**, z prośbą o tryb prosty | Narysowanym grafem i gotową sekcją uruchamiania. |
| **Tylko model** | Pustym diagramem. Odbiorca wybiera plik z danymi i naciska **Uruchom**. |
| **Tylko graf** | Swoim grafem, bez sekcji uruchamiania, ponieważ nie ma czego uruchamiać. |

Kopia, która nie prosi o tryb prosty, otwiera się w trybie pełnym, jak każdy projekt.

::: tip Dla osoby bez programu Graph Modeler
Aby udostępnić obraz komuś, kto nie ma programu Graph Modeler, użyj funkcji [Publikuj](/pl/docs/publishing/).
:::

## Projekt od innej osoby

Projekt może wskazywać pliki na serwerze sieciowym, zapisane jako `\\serwer\udział\...`: jako katalog z danymi, plik z danymi albo obrazek,
który pokazuje styl. W systemie Windows połączenie z serwerem może przekazać mu Twoje dane logowania, więc zanim Graph Modeler się połączy,
pyta **Ten projekt odczytuje dane z serwera**, podając nazwę serwera. Zezwól tylko wtedy, gdy znasz ten serwer.

| Przycisk | Co się dzieje |
| --- | --- |
| **Zezwól** | Aplikacja łączy się i na tym komputerze nie pyta więcej o ten serwer. |
| **Anuluj** | Aplikacja się nie łączy. Dane i obrazki z serwera nie są czytane, diagram, który ich potrzebuje, nie jest rysowany, a komunikat mówi **Nie zezwolono na odczyt z serwera**. Aplikacja zapyta ponownie po następnym otwarciu projektu. |

Pytania nie ma dla:

- serwera, na którym leży plik projektu,
- pliku lub katalogu wybranego samodzielnie jednym z przycisków aplikacji,
- zmapowanego dysku, na przykład `Z:`.

Aby aplikacja znów zapytała o serwer, na który zezwolono, zamknij ją i usuń plik `network-servers.json` z katalogu danych aplikacji. Jego
położenie pokazuje wiersz **Data folder** w informacjach dla pomocy technicznej na stronie [O programie](/pl/docs/about/).
