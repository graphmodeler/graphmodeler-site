---
description: "Karta Mapowania zamienia kolumny arkusza kalkulacyjnego, pliku CSV lub bazy danych w graf bez pisania SQL: wybierz kolumny, a Graph Modeler napisze wiersz SQL."
---

# Karta Mapowania

Jeśli Twoje dane są już w arkuszu kalkulacyjnym, pliku CSV lub bazie danych, karta Mapowania pozwala wskazać, które kolumny zawierają nazwy, etykiety i
style, a Graph Modeler napisze za Ciebie SQL. Nie musisz znać SQL, aby z niej korzystać, a z ciekawości możesz przeczytać SQL, który powstaje.

Karta tworzy **mapowania**. Mapowanie to wiersz skryptu na karcie [SQL](/pl/docs/sql/), który został napisany za pomocą formularza, a nie ręcznie.

::: info Mapowanie nie uruchamia się samo
Karta Mapowania przechowuje listę mapowań, tak jak karta [Style](/pl/docs/styles/) przechowuje listę stylów. Skrypt uruchamia się na karcie SQL,
więc graf pojawia się na karcie [Dane](/pl/docs/data/) dopiero po uruchomieniu go tam.
:::

<img class="shot shot-light" src="/shots/mappings-light.png" alt="Karta Mapowania: lista trzech mapowań po lewej i edytor mapowania krawędzi Reports to po prawej, z tworzonym przez nie kodem SQL pod listą">
<img class="shot shot-dark" src="/shots/mappings-dark.png" alt="Karta Mapowania w ciemnym motywie">

## W skrócie

1. Otwórz kartę **Mapowania** i naciśnij **+**. Wybierz plik oraz arkusz lub tabelę, jeśli jest ich kilka.
2. Wybierz u góry karty, obok **+**, **Węzeł** lub **Krawędź**. Wskaż kolumnę, która nazywa każdą pozycję, a jeśli chcesz, także kolumny etykiety i stylu.
3. Naciśnij **Zapisz**. Mapowanie zostanie zapisane w skrypcie.
4. Przejdź na kartę **SQL** i naciśnij **Uruchom SQL**. Wiersze pojawią się na karcie Dane i można z nich narysować diagram.

::: tip Większość grafów potrzebuje więcej niż jednego mapowania
Zwykle jednego dla krawędzi oraz jednego lub dwóch dla łączonych przez nie węzłów. Zob. [Krawędzie i ich węzły](#krawedzie-i-ich-wezły).
:::

## Dwie części karty

Karta jest podzielona na dwie części: listę po lewej i edytor po prawej. Linię podziału można przeciągać, jej położenie jest zapamiętywane
w projekcie, a dwukrotne kliknięcie linii przywraca ją do położenia początkowego.

### Lista

Lista zawiera wszystkie mapowania projektu w kolejności skryptu, węzły i krawędzie razem, każde z etykietką **Węzeł**, **Krawędź**, **Graf** lub
**Symbol zastępczy**. Umieszczenie mapowania krawędzi obok dwóch potrzebnych mu mapowań węzłów ułatwia przeglądanie projektu.

Kliknij wiersz, aby otworzyć jego mapowanie w edytorze. Zacieniony wiersz to mapowanie, które trzyma edytor, a gdy edytor trzyma nowe mapowanie, żaden wiersz nie jest zacieniony.
Jeśli edytor ma niezapisane zmiany, program najpierw pyta **Odrzucić swoje zmiany?**, a **Anuluj** zostawia wszystko tak, jak było.

Każdy wiersz ma uchwyt i trzy przyciski, takie same jak na karcie SQL:

| Przycisk | Działanie |
| --- | --- |
| Uchwyt z sześcioma kropkami | Przeciągnij go, aby przenieść mapowanie w inne miejsce skryptu. Linia pokazuje, gdzie trafi, a **Esc** je cofa. |
| **W górę**, **W dół** | Przesuwają je w skrypcie, za sąsiednie mapowanie. Karta SQL pokazuje tę samą kolejność, bo to ten sam skrypt. |
| **Usuń** | Usuwa mapowanie i jego wiersz SQL. **Cofnij** je przywraca. |

- Przyciski są widoczne w wierszu pod wskaźnikiem i w wybranym wierszu, a gdy nic nie jest wybrane, w pierwszym wierszu.
- Kliknij dwukrotnie nazwę, aby ją zmienić. Jeśli to mapowanie, które trzyma edytor, edytor przejmuje nową nazwę.
- Klawisze strzałek przesuwają obwódkę z wiersza na wiersz, niczego nie otwierając. **Enter** otwiera wiersz, na którym jest obwódka, a **Delete** go usuwa.
- Mała ikona łącza za nazwą wiersza oznacza, że mapowanie tworzy klastry razem z mapowaniem powyżej. Jest czerwona, a po zatrzymaniu na niej wskaźnika pokazuje powód, gdy się nie da. Zob. [Grupuj w jednym klastrze z mapowaniem powyżej](#grupuj-w-jednym-klastrze-z-mapowaniem-powyzej).
- Pod listą wiersz o nazwie **SQL, który edytujesz** otwiera obszar tylko do odczytu, który pokazuje w kolorze SQL tego, co trzyma edytor. Przy pierwszym użyciu karty jest zamknięty, a program pamięta, czy zostawiono go otwartym. Aby przeczytać SQL innego mapowania, otwórz je albo zajrzyj na kartę [SQL](/pl/docs/sql/), która pokazuje każdy wiersz.

Nie ma w niej list, które dają symbolowi zastępczemu jego opcje. Mają one własną sekcję pod nią. Zob. [Listy](#listy).

Lista nie pokazuje poleceń ani wierszy napisanych ręcznie. Są one na karcie SQL, która decyduje też, które wiersze są uruchamiane, a które
są wyłączone lub pominięte przez filtr.

### Edytor

Po prawej jest edytor, w którym tworzy się lub zmienia mapowanie.

- **+** u góry karty zaczyna nowe mapowanie rodzaju, który jest pokazany: krawędź, gdy edytor pokazuje krawędź, symbol zastępczy, gdy pokazuje symbol zastępczy. Węzeł jest początkiem, gdy nie wybrano żadnego rodzaju.
- **Zacznij od nowa**, przed **Zapisz**, wstawia puste mapowanie tego samego rodzaju, pliku i arkusza w miejsce pokazanego. Pyta **Odrzucić swoje zmiany?** tylko wtedy, gdy są zmiany. Zapisane mapowanie nie jest ruszane.
- Usunięcie mapowania, które pokazuje edytor, zaczyna edytor od nowa, więc wartości mapowania, którego już nie ma, nie zostaną przez pomyłkę zapisane ponownie. Szkic ze zmianami zostaje, a **Zapisz** dodaje go jako nowe mapowanie. **Cofnij** usunięcia pokazuje mapowanie w edytorze z powrotem.

## Wybór pliku

Za pierwszym razem edytor pokazuje **Wybierz plik…**, podobnie jak przycisk **+**, gdy nie ma jeszcze pliku. Otwierające się okno pokazuje
plik, listę jego arkuszy lub tabel z liczbą wierszy każdego z nich oraz pierwsze pięć wierszy, aby można było sprawdzić, czy to właściwy plik.

- Pierwszy wiersz jest odczytywany jako nazwy kolumn, a kolumna bez nagłówka otrzymuje nazwę od swojej pozycji, na przykład `F3`.
- Można wybrać arkusze kalkulacyjne (`.xlsx` i `.ods`), pliki CSV i TSV oraz bazy danych Access i SQLite, czyli te same pliki, które czyta [karta SQL](/pl/docs/sql/#skad-pochodza-dane).

Okno pyta też, do czego służy plik (**Użyj tego pliku dla**):

| Opcja | Co jest zapamiętywane | Kiedy jej użyć |
| --- | --- | --- |
| **tylko tego mapowania** | Mapowanie zapamiętuje sam plik. | Projekt czyta kilka plików. |
| **całego projektu** | Plik staje się **Źródłem danych** projektu, tym, które pokazuje pasek narzędzi karty SQL, a mapowanie czyta plik projektu. | Co miesiąc wybierasz inny plik: skrypt pozostaje taki sam. |

::: warning Pełna ścieżka nie zostanie znaleziona na innym komputerze
Plik w katalogu z danymi projektu jest zapamiętywany tylko po nazwie, a plik w innym miejscu po pełnej ścieżce. Projekt, który nie został jeszcze zapisany,
nie ma katalogu, obok którego mógłby leżeć plik, więc najpierw zapisz go w katalogu z plikiem.
:::

Uwaga pod opcjami mówi, co jest zapamiętywane. Następnie edytor pokazuje plik i arkusz, z przyciskiem **Zmień…** do wybrania innego.

Każde nowe mapowanie zaczyna od pliku i arkusza użytych ostatnio, więc drugie mapowanie z tego samego arkusza wymaga tylko przycisków **Węzeł** i **Krawędź**.

## Tworzenie mapowania

Wybierz u góry karty, obok **+**, **Węzeł** lub **Krawędź**. Węzeł potrzebuje **Pozycji**, a krawędź **Pozycji** i **Pozycji powiązanej**, czyli dwóch końców połączenia.
Mała ikona stoi obok nazwy każdego pola.

| Pole | Co to jest |
| --- | --- |
| **Pozycja** | Kolumna, która nazywa każdy węzeł albo pierwszy koniec każdej krawędzi. |
| **Pozycja powiązana** | W przypadku krawędzi kolumna, która nazywa drugi koniec. |
| **Etykieta** | Tekst rysowany na węźle lub krawędzi. Etykieta węzła podąża za kolumną Pozycja, dopóki jej nie zmienisz. Krawędź nie ma etykiety, dopóki jej nie nadasz. |
| **Nazwa stylu** | Kolumna lub stały tekst, który podaje nazwę stylu. |

::: tip Nic nie jest zgadywane
Jeśli kolumna nie zostanie wybrana, **Zapisz** podaje, której brakuje.
:::

- **Nazwa mapowania**, nad polami, to nazwa widoczna na liście; program proponuje wymyśloną nazwę.
- **Przykładowy wiersz** ma strzałki, którymi przechodzi się przez pierwsze wiersze pliku.
- **Przykład**, pod każdym polem, pokazuje, co pole tworzy dla przykładowego wiersza, więc wynik widać przed zapisaniem.
- **Użyj każdej pozycji tylko raz** jest od początku zaznaczone dla węzła, więc węzeł występujący w wielu wierszach jest tworzony raz. Wiersze bez Pozycji są pomijane.

### Pola złożone z kilku kolumn

Każde pole tekstowe to rząd pól: **Tekst przed**, **kolumna** i **Tekst po**. Przycisk plus dodaje kolejną część za bieżącą, a
przycisk minus ją usuwa, więc jedno pole można zbudować z kilku kolumn:

| Tekst przed | Kolumna | Tekst po | Daje |
| --- | --- | --- | --- |
| `personnel_` | `ID` | | `personnel_1047` |
| | `Last name` | `, ` | `Long, ` |
| | `First name` | | `Long, Anna` |

- Część, której kolumna jest w danym wierszu pusta, **pomija swój tekst przed i po**. Wiersz bez imienia daje `Long`, a nie `Long, `, a wiersz podpowiedzi, który jest tylko podpisem, na przykład `Postcode: `, znika, gdy nie ma kodu pocztowego.
- Zostaw kolumnę jako **(brak kolumny)**, aby użyć stałego tekstu. Etykieta krawędzi `inherits from`, taka sama na każdej krawędzi, to część z tekstem i bez kolumny.
- Tekst jest tylko tekstem. Wpisane w polu `COUNT(` jest zapisywane jako te znaki i nie jest uruchamiane jako funkcja. Do tego napisz SQL ręcznie.
- [Licznik](/pl/docs/placeholders/#w-wartosciach-zapytania-sql), taki jak `{clc}` lub `{rsc}`, też jest tekstem i jest wypełniany podczas uruchamiania skryptu.
- Podziały wierszy wpisane jako `\n`, `\l`, `\r` lub `<br/>` są przekazywane do Graphviz bez zmian.

### Zawijanie długich etykiet

Pod wierszem **Etykieta** pole **Zawijaj długie etykiety po** przyjmuje liczbę całkowitą znaków. Słowa nie są dzielone, więc słowo dłuższe niż ta liczba pozostaje całe.

Po wpisaniu liczby pojawiają się pole **Koniec linii** oraz przykład zawiniętej etykiety. Koniec linii wpisuje się dosłownie:

| Koniec linii | Efekt |
| --- | --- |
| `\n` | Wyśrodkowuje każdy wiersz. |
| `\l` | Wyrównuje każdy wiersz do lewej. |
| `\r` | Wyrównuje każdy wiersz do prawej. |
| `\|` | Pasuje do kształtu record. |
| `<br/>` | Pasuje do etykiety w stylu HTML. |

- Etykieta zewnętrzna jest zawijana tak samo. Zob. [Dzielenie długich etykiet](/pl/docs/sql-extensions/split-labels/).
- Etykieta, która kończy się na `\l` lub `\r`, zachowuje wyrównanie ostatniego wiersza; wpisz ten znak w polu **Tekst po** etykiety.

### Mapowanie grafu

**Graf**, między **Krawędź** a **Symbol zastępczy**, tworzy wiersz, który coś ustawia dla całego grafu: jego etykietę, styl albo atrybuty, takie jak `nodesep`. Zapisuje jeden wiersz
z Pozycją `graph`, w ten sposób grafowi podaje się opcje na kartach [Dane](/pl/docs/data/) i [SQL](/pl/docs/sql/).

<img class="shot shot-light" src="/shots/mappings-graph-light.png" alt="Karta Mapowania z wybranym rodzajem Graf: Etykieta i Nazwa stylu oraz Więcej opcji z Atrybutami i Właściwościami">
<img class="shot shot-dark" src="/shots/mappings-graph-dark.png" alt="Karta Mapowania z wybranym rodzajem Graf, w ciemnym motywie">

- Nie czyta pliku, tak jak symbol zastępczy, więc nie wybiera się pliku, przykładowego wiersza, Pozycji ani kolumn. **Etykieta** i **Nazwa stylu** to wpisany tekst, a **Atrybuty** i **Właściwości** są pod **Więcej opcji**, z wpisanymi wartościami.
- Symbol zastępczy działa w etykiecie, jak w całym skrypcie: `Staff of {dept}` staje się `Staff of Engineering` podczas uruchamiania skryptu.
- Musi mieć coś do powiedzenia. Trzeba podać etykietę, nazwę stylu, atrybuty lub właściwości, w przeciwnym razie **Zapisz** o tym mówi.
- Jego atrybuty wygrywają z formatem jego stylu, tak jak atrybuty węzła. Jego właściwości to wartości domyślne, które [graf wiedzy](/pl/docs/knowledge-graph/) dołącza do każdego węzła i każdej krawędzi.
- Jest dodawane na końcu skryptu. Przeciągnij je tam, gdzie chcesz. Miejsce zmienia to, gdzie zaczyna się dziedziczenie, i czy etykieta jest u góry, czy na dole grafu.
- Mapowanie grafu wewnątrz klastra opisuje ten klaster.
- Możesz mieć kilka, każde z własną nazwą, i włączać je oraz wyłączać znacznikami i filtrami wierszy na karcie SQL. Nowe nazywa się **Opcje grafu**.
- Naciśnięcie **Węzeł** lub **Krawędź** na mapowaniu grafu, które nie ma pliku, prosi o plik, jak nowe mapowanie.

## Więcej opcji

Reszta znajduje się w zwiniętych sekcjach pod **Więcej opcji**, w trzech grupach. Każda grupa ma krótki nagłówek, a nagłówek znika, gdy żadna z jego sekcji nie jest dostępna dla rodzaju tworzonego mapowania.

<img class="shot shot-light" src="/shots/mappings-more-light.png" alt="Karta Mapowania z otwartymi Więcej opcji: nagłówki Które wiersze, Więcej tekstów i danych oraz Poziomy, łańcuchy i liczby, każdy nad swoimi zwiniętymi sekcjami" loading="lazy">
<img class="shot shot-dark" src="/shots/mappings-more-dark.png" alt="To samo w ciemnym motywie" loading="lazy">

| Grupa | Jej sekcje |
| --- | --- |
| **Które wiersze** | **Użyj tylko niektórych wierszy**, **Sortuj wiersze**, **Ogranicz wiersze** i **Grupuj w klastry** |
| **Więcej tekstów i danych** | **Inne kolumny tekstowe**, **Atrybuty** i **Właściwości** |
| **Poziomy, łańcuchy i liczby** | **Umieść na jednym poziomie**, **Połącz każdy wiersz z poprzednim** i **Utwórz po jednym dla każdej liczby** |

Gdy Więcej opcji jest zwinięte, mała liczba obok pokazuje, ile ma sekcji, a każda używana sekcja ma etykietkę na pasku, na przykład **Filtr: 2**, więc nic ukrytego nie jest zaskoczeniem. Naciśnij etykietkę, aby otworzyć jej sekcję.

### Użyj tylko niektórych wierszy

Lista warunków, z których każdy to kolumna, warunek i wartość. Wybierz, czy wiersz jest zachowywany, gdy prawdziwe są **wszystkie** warunki, czy **którykolwiek** z nich.

Warunki to: **jest równe**, **nie jest równe**, **zawiera**, **zaczyna się od**, **kończy się na**, **jest jednym z**, **jest większe niż**, **jest większe lub równe**, **jest mniejsze niż**, **jest mniejsze lub równe**, **jest puste** i **nie jest puste**.

- **nie jest równe** zachowuje wiersze, w których kolumna jest pusta. Porównanie, które pomijałoby je bez ostrzeżenia, nie jest tym, czego oczekuje większość osób.
- **jest jednym z** przyjmuje listę oddzieloną przecinkami: `DLR, Bakerloo`. Element zawierający przecinek ujmuje się w cudzysłów, jak w pliku CSV: `DLR, "Garvin, Fred"` to dwa elementy. Cudzysłów wewnątrz cudzysłowu zapisuje się dwukrotnie. Listą może być symbol zastępczy (`{lines}`), którego wartość jest dzielona na elementy podczas uruchamiania skryptu. Sama `*`, wpisana lub jako wartość symbolu zastępczego, zachowuje wszystkie wiersze, także puste; `"*"` w cudzysłowie oznacza sam znak.
- Warunki liczbowe wymagają liczby.
- Warunek bez kolumny lub bez wartości jest pomijany.
- Pod listą przykładowe wiersze odrzucane przez filtr są przekreślone, a wiersz tekstu podaje, ile z pokazanych wierszy filtr zachowuje. Cały plik jest liczony podczas uruchamiania skryptu.

Wartością może być [symbol zastępczy](#symbole-zastepcze), na przykład `{employee_id}`. Przykład nie może pokazać, które wiersze zostaną zachowane, bo wartość nie jest znana przed uruchomieniem skryptu, więc zamiast tego pokazuje uwagę.

### Sortuj wiersze

Lista kolumn, każda **Rosnąco** lub **Malejąco**, zapisana jako `ORDER BY`. Kolejność ma znaczenie dla układów, które podążają za kolejnością wierszy, takich jak `sortv={rsc}` z układem osage, oraz przy [łączeniu węzłów krawędziami](/pl/docs/sql-extensions/chaining/).

- Wielkość liter jest pomijana, a liczby są sortowane według wartości, więc `9` jest przed `10`.
- Puste wartości są pierwsze, a przy sortowaniu malejącym ostatnie.
- Gdy mapowanie ma klastry, wiersze są sortowane wewnątrz każdego klastra.
- Kolejność dotyczy jednej instrukcji, więc kolejność między mapowaniami to kolejność wierszy na karcie SQL.

### Ogranicz wiersze

Dwa pola, **Wiersze do pominięcia** i **Maksymalna liczba wierszy**. Utrzymują graf małym, gdy go tworzysz, a z symbolem zastępczym przeglądają plik porcjami. Etykietka brzmi **Limit: 1** lub **Limit: 2**, zależnie od tego, ile pól jest wypełnionych.

- Każde pole przyjmuje liczbę całkowitą albo [symbol zastępczy](#symbole-zastepcze), na przykład `{rows}`, jako całą wartość. Skrypt wypełnia symbol zastępczy przed uruchomieniem instrukcji, więc model może przechodzić przez plik, zmieniając jedną wartość w **Parametrach** w [lewym panelu](/pl/docs/left-pane/). Cokolwiek innego jest problemem, pokazanym pod polami i obok **Zapisz**.
- Instrukcja kończy się `LIMIT` i `OFFSET`, po ewentualnym sortowaniu. Samo pominięcie zapisuje `LIMIT -1 OFFSET`, a pominięcie 0 nie zapisuje nic.
- Wiersze są brane po filtrze, pominięciu wierszy bez Pozycji i sortowaniu. Bez sortowania przychodzą w kolejności z pliku, więc posortuj je, aby za każdym razem pomijać te same wiersze.
- Mapowanie węzłów liczy różne pozycje, a mapowanie krawędzi liczy krawędzie. Dwa mapowania jednego arkusza z tym samym limitem nie biorą tych samych wierszy, więc koniec krawędzi może nie mieć własnego węzła.
- Limit liczy wiersze, które czyta SQL, a nie wiersze karty Dane. Gdy klastry są włączone, wiersze klastrów dochodzą do limitu.
- [Sprawdzenie stylów](#sprawdzenie-stylow) czyta nazwy stylów ze wszystkich wierszy, które zachowuje filtr, i nie patrzy na limit.
- Nie jest dostępny dla wiersza poziomu ani zakresu, które nie mają wierszy do ograniczenia.

### Grupuj w klastry

Karta dla każdego poziomu klastra, z polami **Klaster**, **Etykieta** i **Nazwa stylu** w postaci takich samych rzędów pól jak każde inne pole, oraz łączem **Atrybuty i podpowiedź**.
**Dodaj poziom wewnętrzny** dodaje kolejną kartę, maksymalnie do 25 poziomów, a poziom wewnętrzny ma przycisk **Usuń poziom**.

Program zapisuje numerowane kolumny `CLUSTER1`, `CLUSTER2` i kolejne. Zob. [Grupowanie w klastry](/pl/docs/sql-extensions/clusters/).

#### Grupuj w jednym klastrze z mapowaniem powyżej

Klastry powstają po jednym mapowaniu naraz, więc węzły czytane przez różne mapowania, takie jak aktorzy i aplikacje z jednego arkusza, nie trafiają do tego samego klastra. Pole
**Grupuj w jednym klastrze z mapowaniem powyżej**, pierwsza rzecz w tej sekcji, łączy je. Klaster o tej samej nazwie w obu mapowaniach staje się jednym klastrem, a jego etykietę i styl ustala mapowanie położone wyżej.

<img class="shot shot-light" src="/shots/mappings-join-light.png" alt="Sekcja Grupuj w klastry mapowania Managers z zaznaczonym polem Grupuj w jednym klastrze z mapowaniem powyżej oraz ikoną łącza obok Managers na liście">
<img class="shot shot-dark" src="/shots/mappings-join-dark.png" alt="To samo w ciemnym motywie">

Osoby z działu i jego kierownicy to dwa mapowania jednego arkusza, **People** i **Managers**, każde z działem jako klastrem. Gdy pole jest zaznaczone przy **Managers**, dział jest jednym pudełkiem z oboma:

<img class="shot shot-light" src="/shots/mappings-join-diagram-light.png" alt="Diagram: jeden klaster Engineering z Alex Chen, Sofia Rossi i Priya Nair">
<img class="shot shot-dark" src="/shots/mappings-join-diagram-dark.png" alt="Ten sam diagram w ciemnym motywie">

- Oba mapowania muszą tworzyć ten sam rodzaj elementów, węzły z węzłami albo krawędzie z krawędziami, i czytać ten sam plik danych. Mapowanie musi być tuż pod drugim. Puste wiersze nie są liczone.
- **Użyj każdej pozycji tylko raz** działa wewnątrz każdego mapowania, a nie między dwoma.
- Kilka mapowań z rzędu może mieć to pole zaznaczone i wszystkie grupują się razem z pierwszym.
- Skrypt zachowuje wiersz każdego mapowania i łączy je dopiero podczas uruchamiania. Każde zachowuje własne sortowanie i limit, a nic połączonego nie jest zapisywane, więc nie może się zestarzeć.
- Gdy się nie da, pole jest wyszarzone i podaje powód, na przykład **Nie jest to tutaj możliwe, ponieważ wiersz powyżej nie jest mapowaniem.** Mapowanie z zaznaczonym polem, które nie może się połączyć, zostaje zaznaczone, z powodem na czerwono. Działa osobno, a karta SQL mówi **uruchomiono osobno, ponieważ** i podaje powód.
- Powody to: wiersz powyżej nie jest mapowaniem, mapowanie powyżej nie zostało uruchomione (jest wyłączone albo filtr je pomija), tworzy inny rodzaj elementu, odczytuje inny plik danych, a mapowania grafu, poziomu, łańcucha lub zakresu liczb nie można połączyć.
- Wiersz, który został połączony, na karcie SQL ma **uruchomiono razem z wierszem** i numer.
- Przesunięcie mapowania w obrębie połączonego zestawu zachowuje zestaw połączony.
- Nie jest dostępne dla mapowania grafu, poziomu, łańcucha ani zakresu liczb.

::: warning Każdy styl klastra potrzebuje stylu Begin i End
Klaster jest rysowany ze stylami **Begin** i **End**, więc poziom, którego nazwa stylu to `Region`, potrzebuje stylów `Region Begin` i `Region End`.
Słowa te pochodzą z karty Ustawienia: zob. [Nazwy stylów klastrów](/pl/docs/styles/#nazwy-stylow-klastrow). Opisane niżej sprawdzenie stylów szuka obu stylów.
:::

- Poziom z pustym wierszem **Klaster** nie jest zapisywany, podobnie jak poziomy wewnątrz niego.
- Wiersz z pustą wartością klastra pozostaje w otaczającym klastrze albo poza wszystkimi klastrami, gdy pusty jest pierwszy poziom.
- Etykieta, styl i atrybuty klastra są brane z **pierwszego wiersza**, który go otwiera. Jeśli wiersze klastra się różnią, wygrywa pierwszy.
- Klaster bez etykiety przejmuje etykietę otaczającego klastra, tak jak w Graphviz. Decyduje o tym karta Ustawienia.

### Inne kolumny tekstowe

Dla węzła **Etykieta zewnętrzna** i **Podpowiedź**. Krawędź dodaje **Etykietę początku** i **Etykietę końca**. Każde z nich to taki sam rząd pól jak pola powyżej.

### Atrybuty

Atrybuty Graphviz tylko dla tego wiersza, na przykład `color="red"`. Mają pierwszeństwo przed atrybutami stylu.

Każdy wiersz to **nazwa**, znak równości i wartość złożona z tekstu i kolumny. Program dopisuje cudzysłowy, oddziela pary i
**pomija parę, której kolumna jest pusta**, więc żadna nazwa nie zostaje bez wartości.

| Kolumna zawiera | Wartość jest zapisywana jako |
| --- | --- |
| Tekst | `kind="Finance"` |
| Liczbę | `id=1047`, więc graf wiedzy przechowuje liczbę |
| Tekst z kodem, na przykład `00501` | Tekst, ponieważ kolumna jest tekstowa |

Nazwa ze spacją, cudzysłowem lub znakiem równości blokuje **Zapisz**, a powód jest pokazywany pod wierszem.

### Właściwości

To samo dla faktów [grafu wiedzy](/pl/docs/knowledge-graph/), na przykład `kind="app"`. Należą do węzła lub krawędzi.

Właściwości stylu należą do każdej pozycji w tym stylu: zob. [Projektant stylów](/pl/docs/designer/#opis-i-własciwosci).

### Umieść na jednym poziomie

Dla mapowania węzłów. Gdy jest **Włączone**, mapowanie nie tworzy węzłów: tworzy jeden wiersz, który każe Graphviz ustawić węzły z jego
wierszy na jednym poziomie. Etykietka ma postać `rank=same`. Zob. [Wyrównywanie węzłów na jednym poziomie](/pl/docs/sql-extensions/ranks/).

- Wybierz poziom tak, jak zapisuje go Graphviz: `same`, `min`, `max`, `source` lub `sink`.
- Kolumna wybrana w **Po jednym dla każdej wartości kolumny** tworzy poziom dla każdej jej wartości, na przykład dla każdego roku. Gdy lista zostaje na **(wybierz kolumnę)**, wszystkie wiersze są na jednym poziomie.
- Używane są tylko **Pozycja** i filtr, więc pozostałe pola i sekcje są ukryte, dopóki jest włączone. Ich wartości zostają i wracają po wyłączeniu.
- Umieść ten wiersz po mapowaniach, które tworzą jego węzły. Graphviz nie wyrównuje węzłów leżących w różnych klastrach.

### Połącz każdy wiersz z poprzednim

Dla mapowania krawędzi. Gdy jest **Włączone**, każdy wiersz staje się krawędzią od wiersza przed nim, więc lista staje się łańcuchem.
Etykietka ma postać `CREATE EDGES`. Zob. [Łączenie węzłów w łańcuch](/pl/docs/sql-extensions/chaining/).

- **Pozycja** każdego wiersza jest łączona z **Pozycją** wiersza przed nim, więc to ona jest kolumną, która nazywa rzeczy do połączenia, na przykład stacje jednej linii kolei. Gdy **Pozycja** nie ma kolumny, sekcja o tym mówi, a kliknięcie jej wiersza przenosi do **Pozycji**.
- **Pozycja powiązana** jest ukryta, bo drugim końcem jest wiersz poprzedni. **Etykieta**, **Nazwa stylu** i reszta opisują krawędź kończącą się na danym wierszu.
- Kolejność wierszy jest kolejnością łańcucha, więc wybierz ją w **Sortuj wiersze**.
- Kolumna wybrana w **Zacznij osobny łańcuch dla każdej wartości kolumny** tworzy łańcuch dla każdej jej wartości, na przykład dla każdej linii kolei. Ta kolumna dzieli wiersze na łańcuchy; nie jest kolumną, która nazywa pozycje.
- **Grupuj w klastry** zostaje: każda krawędź jest rysowana w klastrach, które wskazuje wiersz, na którym się kończy. Łańcuch dla każdego roku, z klastrem dla każdego roku i klastrem dla każdego kwartału w nim, wymaga jednego mapowania. Zob. [Łączenie węzłów w łańcuch](/pl/docs/sql-extensions/chaining/).

### Utwórz po jednym dla każdej liczby

Dla mapowania węzłów oraz dla mapowania krawędzi, które łączy każdy wiersz z poprzednim. Tworzy węzeł albo krawędź dla każdej liczby
z zakresu, na przykład dla każdego roku od 1965 do 1995, aby oś czasu nie miała luk. Etykietka pokazuje oba końce zakresu. Zob.
[Generowanie sekwencji liczb](/pl/docs/sql-extensions/enumerate/).

Sekcja to zdanie z osobnym wierszem na każdą lukę: **Od** liczba, **do** liczba, **co** krok. Wiersz nad nimi mówi, co powstanie, na przykład **Tworzy 1965, 1966, 1967 … 1995 (łącznie 31).**

- Każdy koniec ma własną listę: **liczba** (wpisz ją w polu), **najmniejsza wartość w kolumnie** albo **największa wartość w kolumnie**. Dwie ostatnie biorą najmniejszą albo największą liczbę znalezioną w kolumnie, na przykład najwcześniejszy rok.
- Pusty krok oznacza 1. Krok ujemny liczy w dół: od największej do najmniejszej z krokiem `-1`.
- Pola przyjmują tekst z `{step}`, na przykład `{step}` jako **Pozycję** i `Rok {step}` jako **Etykietę**. Włączenie sekcji wstawia `{step}` do **Pozycji**, a wyłączenie oddaje Twoją kolumnę. Pole, które używa kolumny, blokuje **Zapisz**, a komunikat je wymienia. Wiersze **Przykład** pokazują pierwszą liczbę.
- Przy dwóch wpisanych liczbach żaden plik nie jest czytany, a filtr jest ukryty. Przy kolumnie filtr decyduje, które wiersze wyznaczają zakres, a wiersz, którego wartość nie jest liczbą, jest pomijany.
- **Użyj każdej pozycji tylko raz**, **Sortuj wiersze**, **Grupuj w klastry** i **Zacznij osobny łańcuch dla każdej wartości kolumny** są ukryte, dopóki jest włączone.

Dwa mapowania tworzą szkielet osi czasu: mapowanie węzłów, które tworzy węzeł dla każdego roku, i mapowanie krawędzi, które łączy każdy
wiersz z poprzednim i tworzy krawędź dla każdego roku, więc lata następują po kolei.

## Zapisywanie

::: warning Zapisz nie uruchamia skryptu
**Zapisz** zapisuje mapowanie jako wiersz skryptu. Edytor wyświetla komunikat **Dodano mapowanie „nazwa”. Uruchom je na karcie „SQL”.** (lub **Zaktualizowano**),
z przyciskiem **Uruchom SQL**, który od razu uruchamia skrypt, oraz przyciskiem przechodzącym do karty SQL.
:::

Zapisanie to jeden krok, który **Cofnij** wycofuje.

Po zapisaniu czerwone powiadomienie u góry karty mówi, że **SQL lub jego wartości zmieniły się od utworzenia wierszy**, z przyciskiem **Uruchom SQL**. Pokazuje się też po samym pierwszym zapisaniu w projekcie, który nie był uruchamiany, więc pierwsze mapowanie nie czeka na uruchomienie, o którym nikt nie powiedział. Znika po uruchomieniu skryptu i po otwarciu innego projektu. Zaznaczenie **Grupuj w jednym klastrze z mapowaniem powyżej** liczy się jako zmiana skryptu, chociaż instrukcja jest ta sama.

### Nazwa jest kluczem

Wiersz obok przycisku mówi, co się stanie, zanim go naciśniesz: **Zostanie dodane nowe mapowanie** albo mapowanie o tej nazwie **zostanie zaktualizowane**, tak jak w przypadku stylu w Projektancie stylów.

- Nazwy są porównywane bez uwzględniania wielkości liter i powtórzonych spacji.
- Aby zachować stare mapowanie i utworzyć kopię, zmień nazwę i zapisz.
- Nazwa należąca do mapowania drugiego rodzaju jest odrzucana.
- Aby zamienić mapowanie węzłów w mapowanie krawędzi, zmień przełącznik. Edytor traktuje je wtedy jako nowe mapowanie, z wyczyszczoną nazwą, a zapisane pozostaje bez zmian.

### Sprawdzenie stylów

Jeśli mapowanie wymienia style, których nie ma na karcie [Style](/pl/docs/styles/), **Zapisz** pokazuje je w tabeli, z ich typem i liczbą wierszy, które ich używają.
Nazwy są odczytywane z całej kolumny i tylko z wierszy zachowanych przez filtr, a wielkość liter jest pomijana.

| Przycisk | Działanie |
| --- | --- |
| **Dodaj je i zapisz** | Dodaje style z pustym formatem, więc Graphviz rysuje je w domyślnym wyglądzie, dopóki nie sformatujesz ich na karcie Style lub w Projektancie stylów. |
| **Zapisz bez dodawania** | Zapisuje mapowanie. Wiersze z brakującym stylem są oznaczane na karcie Dane. |
| **Anuluj** | Wraca do edytora i nic nie zapisuje. |

- Późniejsze usunięcie mapowania nie usuwa dodanych przez nie stylów.
- Nazwa stylu zawierająca licznik, taki jak `{clc}`, powstaje podczas uruchamiania skryptu, więc nie jest sprawdzana.

## Krawędzie i ich węzły

Graf z tabeli relacji to zwykle trzy mapowania z jednego arkusza. Weźmy arkusz pracowników z kolumnami `employee_id` i `manager_id`:

1. **Krawędź:** Pozycja to `employee_id`, Pozycja powiązana to `manager_id`. Zapisz.
2. **Węzeł:** naciśnij **Węzeł**. Nazwa zostanie wyczyszczona, a pola pozostaną. Zapisz. To są pracownicy.
3. **Węzeł:** zmień Pozycję na `manager_id`. Zapisz. To są kierownicy, a osoba bez kierownika jest pomijana.

Gdy opcja **Użyj każdej pozycji tylko raz** jest włączona, węzeł występujący w obu mapowaniach jest tworzony raz. Pierwsze mapowanie nie wymaga ponownego otwierania okna pliku.

Ustaw mapowania obok siebie przyciskami w górę i w dół, a następnie uruchom skrypt na karcie SQL.

## Symbole zastępcze

**Symbol zastępczy**, trzeci przycisk u góry, tworzy symbol zastępczy zamiast mapowania: nazwę, wartość i, jeśli chcesz, pytanie. Zapisuje
wiersz `SET PLACEHOLDER`, tak jak na karcie SQL, a etykietka na liście mówi **Symbol zastępczy**.

Nazwy można potem używać w nawiasach klamrowych, na przykład `{year}`, w wartości filtra i w każdej instrukcji po nim.

| Pole | Co to jest |
| --- | --- |
| **Wartość** | Używana podczas uruchamiania skryptu. |
| **Pytanie** | Zdanie, które mówi, czym jest wartość, na przykład „Zacznij od identyfikatora pracownika”. Jest zapisywane jako komentarz `--` nad wierszem, a gdy jest puste, pokazywana jest nazwa. |
| **Lista** | Lista, która daje opcje symbolu zastępczego do wyboru w panelu po lewej zamiast pola do wpisywania. Zob. [Listy](#listy). |
| **Zezwalaj na kilka wartości** | Pozwala osobie wybrać więcej niż jedną opcję z listy. Wartością jest wtedy lista rozdzielona przecinkami, na przykład `Bakerloo,DLR`, którą czyta filtr ustawiony na „jest jednym z”. |

- **Kliknięcie węzła na diagramie wybiera tę wartość** pozwala, aby kliknięcie węzła na diagramie ustawiło wartość i uruchomiło skrypt ponownie. Wybierz **Wszystkie węzły** albo **Tylko węzły tych stylów** i zaznacz style. Tylko jeden symbol zastępczy może to mieć. Zob. [Niech kliknięcie wybiera wartość](/pl/docs/placeholders/#niech-klikniecie-wybiera-wartosc).
- Nowy symbol zastępczy trafia na **początek** skryptu, ponieważ wartość widzą tylko wiersze po nim. Przesuń go przyciskami, jeśli ma być gdzie indziej.
- Symbol zastępczy napisany ręcznie na karcie SQL też jest na liście i można go tutaj edytować.

Zob. [Symbole zastępcze](/pl/docs/placeholders/), aby dowiedzieć się, jak działają.

## Listy

**Lista** daje symbolowi zastępczemu jego opcje. W [panelu po lewej](/pl/docs/left-pane/#pole-z-lista) i w [trybie prostym](/pl/docs/simple-mode/) symbol zastępczy, który wskazuje listę, pokazuje
opcje do wyboru zamiast pola do wpisywania, więc nikt nie musi dokładnie wpisywać identyfikatora pracownika ani nazwy aplikacji. Osoba widzi nazwę, a skrypt dostaje wartość: lista
może pokazywać `Aaden Barber · Service Manager` i przekazywać `EID-0620`.

<img class="shot shot-light" src="/shots/mappings-list-light.png" alt="Karta Mapowania z listą People leaders otwartą w edytorze: jej opcje pochodzą z arkusza employees, wartością jest identyfikator pracownika, a wyświetlaną nazwą imię i nazwisko oraz stanowisko. Sekcja Listy jest pod mapowaniami">
<img class="shot shot-dark" src="/shots/mappings-list-dark.png" alt="Karta Mapowania z otwartą listą People leaders, w ciemnym motywie">

**Lista**, ostatni przycisk w rzędzie po **Utwórz:**, tworzy listę. Lista ma **Nazwę**, a jej opcje są **Z danych** albo **Wpisane**.

| Opcje | Pola | Do czego |
| --- | --- | --- |
| **Z danych** | Plik i arkusz, z przyciskiem **Zmień plik…**. **Wartość** to to, co dostaje skrypt, a **Wyświetlanie** to to, co widzi osoba; każde składa się z kolumn i tekstu, tak jak pola [mapowania](#pola-złozone-z-kilku-kolumn), a puste **Wyświetlanie** pokazuje wartość. | Pracownicy, aplikacje lub linie metra z arkusza kalkulacyjnego. |
| **Wpisana** | **Wpisy**, rozdzielone przecinkami, tak jak wpisuje się listę walidacji w Excelu. `TRUE, FALSE` tworzy dwie. `1=High, 2=Low` pokazuje **High** i przekazuje `1`. Wpis z przecinkiem umieszcza się w cudzysłowie. | Kilka stałych opcji, na przykład poziomy w górę albo TRUE i FALSE. Lista wpisana nie potrzebuje pliku z danymi. |

Lista z danych ma trzy sekcje, które się rozwijają, tak jak w edytorze mapowania:

- **Użyj tylko niektórych wierszy** zostawia wiersze spełniające warunek, na przykład tylko osoby kierujące zespołami. Lista nie może używać symbolu zastępczego w swoim filtrze.
- **Sortuj opcje** układa je według kolumny. Gdy nie wybrano żadnej, są w kolejności swoich wyświetlanych nazw.
- **Dodaj wpisy** umieszcza wpisane wpisy **Przed** opcjami z danych i **Po** nich. `*=(All)` dodaje opcję, która pokazuje **(All)** i przekazuje `*`, co filtr ustawiony na „jest jednym z” czyta jako wszystkie wiersze.
- **Zapytanie, które czyta opcje** pokazuje SQL, tylko do odczytu.

Każda opcja jest pokazywana raz, bez względu na to, ile wierszy ją zawiera, a pusta jest pomijana. Bardzo długa lista pokazuje pierwsze 5000 opcji i o tym mówi.

::: info Lista nie jest częścią skryptu
Lista nie pojawia się na karcie [SQL](/pl/docs/sql/) i nie jest uruchamiana ze skryptem. Jest przechowywana w osobnej sekcji projektu i czytana, gdy panel po lewej potrzebuje jej opcji.
:::

- **Sekcja Listy**, pod mapowaniami, zawiera wszystkie listy, z arkuszem, który czytają, albo liczbą wpisów. Kliknij wiersz, aby ją otworzyć. Nie jest w kolejności skryptu.
- **Lista ma własny plik.** Gdy żadnego nie podano, czyta plik, który czyta projekt: wybrany na liście **Źródło danych**, a w trybie prostym ten, który wybierze osoba. Sama nazwa pliku jest szukana w katalogu z danymi, a pełna ścieżka jest czytana tam, gdzie wskazuje.
- **Aby zmienić nazwę listy,** zmień jej **Nazwę** i zapisz. Symbole zastępcze, które ją wskazują, podążają za nią, jedną zmianą, którą **Cofnij** przywraca. Dwie listy nie mogą mieć tej samej nazwy.
- **Aby usunąć listę,** naciśnij minus w jej wierszu. Jeśli używają jej symbole zastępcze, program najpierw pyta, a one wracają do pola do wpisywania.
- Listy używa symbol zastępczy: wybierz ją w polu **Lista** [formularza symbolu zastępczego](#symbole-zastepcze). Zob. [Wybór z listy](/pl/docs/placeholders/#wybor-z-listy).

## Niezapisane zmiany

To, co edytujesz, jest zachowywane, gdy przejdziesz na inną kartę i wrócisz.

Jeśli klikniesz inne mapowanie na liście, gdy edytor zawiera niezapisane zmiany, program zapyta **Odrzucić swoje zmiany?** i nic nie zrobi, dopóki nie odpowiesz.

Zamknięcie programu, gdy edytor zawiera niezapisane zmiany, też najpierw pyta: nie są one częścią projektu, dopóki nie zapiszesz mapowania.

## Ręczna zmiana SQL

Mapowanie to dane w jego wierszu skryptu. SQL jest z nich tworzony i **nigdy nie jest odczytywany z powrotem**.

::: warning Ręczna edycja zmapowanego wiersza kończy mapowanie
Jeśli zmienisz SQL zmapowanego wiersza na karcie SQL, wiersz staje się zwykłym SQL, a mapowanie znika, ponieważ formularz nie mógłby już powiedzieć, co
ten SQL oznacza. Projekt otwarty z wierszem zmienionym poza kartą Mapowania, na przykład w edytorze tekstu, podaje, które wiersze stały się zwykłym SQL.
:::

- **Ołówek** przy zmapowanym wierszu na karcie SQL otwiera go na karcie Mapowania.
- Aby swobodnie zmienić zmapowany wiersz, naciśnij w edytorze **Zamień na zwykły SQL…**. Wiersz zachowuje swój SQL i przestaje być mapowaniem, więc karta Mapowania nie może go już otworzyć. **Cofnij** go przywraca.

To wyjście dla osoby, której formularz już nie wystarcza.

## Pierwszy projekt

Nowy projekt, bez niczego na karcie Dane, pokazuje kartę z pytaniem **Zaczynasz od arkusza kalkulacyjnego?** i przyciskiem, którym można zacząć.

- Zamknięcie jej albo zapisanie pierwszego mapowania ukrywa ją na stałe na tym komputerze. Ten wybór jest przechowywany na komputerze i nie jest częścią projektu.
- Pole wyboru **Pokazuj zaproszenie w pustym projekcie** w grupie **Na tym komputerze** na karcie [Ustawienia](/pl/docs/settings/) przywraca ją.

## Czego karta nie robi

- Nie uruchamia skryptu, nie rysuje diagramu ani nie pokazuje wyniku. Służą do tego karty SQL, Dane i Diagram.
- Nie łączy powtarzających się wierszy, na przykład w liczbę lub sumę na krawędzi. Napisz to w SQL, gdy mapowanie utworzy pierwszą część. Naciśnij **Zamień na zwykły SQL…**, aby zacząć od instrukcji samego mapowania.
- Nie potrafi odczytać pliku bez wiersza nagłówka jako takiego. Pierwszy wiersz jest zawsze traktowany jako nazwy kolumn.
