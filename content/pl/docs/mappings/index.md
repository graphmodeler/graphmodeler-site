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

Lista zawiera wszystkie mapowania projektu w kolejności skryptu, węzły i krawędzie razem, każde z etykietką **Węzeł**, **Krawędź** lub
**Symbol zastępczy**. Umieszczenie mapowania krawędzi obok dwóch potrzebnych mu mapowań węzłów ułatwia przeglądanie projektu.

Każdy wiersz ma uchwyt i cztery przyciski, takie same jak na karcie SQL:

| Przycisk | Działanie |
| --- | --- |
| Uchwyt z sześcioma kropkami | Przeciągnij go, aby przenieść mapowanie w inne miejsce skryptu. Linia pokazuje, gdzie trafi, a **Esc** je cofa. |
| **Edytuj** | Wczytuje mapowanie do edytora. |
| **W górę**, **W dół** | Przesuwają je w skrypcie, za sąsiednie mapowanie. Karta SQL pokazuje tę samą kolejność, bo to ten sam skrypt. |
| **Usuń** | Usuwa mapowanie i jego wiersz SQL. **Cofnij** je przywraca. |

- Przyciski są widoczne w wierszu pod wskaźnikiem i w wybranym wierszu, a gdy nic nie jest wybrane, w pierwszym wierszu.
- Kliknij dwukrotnie nazwę, aby ją zmienić.
- Pod listą wiersz o nazwie **SQL** otwiera obszar tylko do odczytu, który pokazuje w kolorze SQL edytowanego mapowania albo tego, które kliknięto. Przy pierwszym użyciu karty jest zamknięty, a program pamięta, czy zostawiono go otwartym.

Lista nie pokazuje poleceń ani wierszy napisanych ręcznie. Są one na karcie SQL, która decyduje też, które wiersze są uruchamiane, a które
są wyłączone lub pominięte przez filtr.

### Edytor

Po prawej jest edytor, w którym tworzy się lub zmienia mapowanie.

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

## Więcej opcji

Reszta znajduje się w zwiniętych sekcjach pod **Więcej opcji**. Każda używana sekcja ma etykietkę na pasku, na przykład **Filtr: 2**, więc nic ukrytego nie jest zaskoczeniem.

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

### Grupuj w klastry

Karta dla każdego poziomu klastra, z polami **Klaster**, **Etykieta** i **Nazwa stylu** w postaci takich samych rzędów pól jak każde inne pole, oraz łączem **Atrybuty i podpowiedź**.
**Dodaj poziom wewnętrzny** dodaje kolejną kartę, maksymalnie do 25 poziomów, a poziom wewnętrzny ma przycisk **Usuń poziom**.

Program zapisuje numerowane kolumny `CLUSTER1`, `CLUSTER2` i kolejne. Zob. [Grupowanie w klastry](/pl/docs/sql-extensions/clusters/).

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

Trzy kolejne sekcje mają w programie na razie angielskie nazwy, więc tak są tu zapisane.

### Put on one rank

Dla mapowania węzłów. Gdy jest zaznaczone, mapowanie nie tworzy węzłów: tworzy jeden wiersz, który każe Graphviz ustawić węzły z jego
wierszy na jednym poziomie. Etykietka ma postać `rank=same`. Zob. [Wyrównywanie węzłów na jednym poziomie](/pl/docs/sql-extensions/ranks/).

- Wybierz poziom tak, jak zapisuje go Graphviz: `same`, `min`, `max`, `source` lub `sink`.
- **One for each value of** z kolumną tworzy poziom dla każdej jej wartości, na przykład dla każdego roku. Pozostawione na **(wybierz kolumnę)** umieszcza wszystkie wiersze na jednym poziomie.
- Używane są tylko **Pozycja** i filtr, więc pozostałe pola i sekcje są ukryte, dopóki jest zaznaczone. Ich wartości zostają i wracają po odznaczeniu.
- Umieść ten wiersz po mapowaniach, które tworzą jego węzły. Graphviz nie wyrównuje węzłów leżących w różnych klastrach.

### Link each row to the one before

Dla mapowania krawędzi. Gdy jest zaznaczone, każdy wiersz staje się krawędzią od wiersza przed nim, więc lista staje się łańcuchem.
Etykietka ma postać `CREATE EDGES`. Zob. [Łączenie węzłów w łańcuch](/pl/docs/sql-extensions/chaining/).

- **Pozycja powiązana** i klastry są ukryte, bo drugim końcem jest wiersz poprzedni. **Etykieta**, **Nazwa stylu** i reszta opisują krawędź kończącą się na danym wierszu.
- Kolejność wierszy jest kolejnością łańcucha, więc wybierz ją w **Sortuj wiersze**.
- **One for each value of** z kolumną tworzy łańcuch dla każdej jej wartości, na przykład dla każdej linii kolei.

### Make one for each number

Dla mapowania węzłów oraz dla mapowania krawędzi, które łączy każdy wiersz z poprzednim. Tworzy węzeł albo krawędź dla każdej liczby
z zakresu, na przykład dla każdego roku od 1965 do 1995, aby oś czasu nie miała luk. Etykietka pokazuje oba końce zakresu. Zob.
[Generowanie sekwencji liczb](/pl/docs/sql-extensions/enumerate/).

Sekcja to jeden wiersz: **From** liczba **to** liczba **by** krok.

- Każdy koniec to wpisana liczba (**liczba**) albo kolumna. Obok kolumny wybierz **lowest** lub **highest**: jej najmniejszą albo największą liczbę.
- Pusty krok oznacza 1. Krok ujemny liczy w dół: od największej do najmniejszej z krokiem `-1`.
- Pola przyjmują tekst z `{step}`, na przykład `{step}` jako **Pozycję** i `Rok {step}` jako **Etykietę**. Pole, które używa kolumny, blokuje **Zapisz**, a komunikat je wymienia. Wiersze **Przykład** pokazują pierwszą liczbę.
- Przy dwóch wpisanych liczbach żaden plik nie jest czytany, a filtr jest ukryty. Przy kolumnie filtr decyduje, które wiersze wyznaczają zakres, a wiersz, którego wartość nie jest liczbą, jest pomijany.
- **Użyj każdej pozycji tylko raz**, **Sortuj wiersze**, **Grupuj w klastry** i **One for each value of** łańcucha są ukryte, dopóki jest zaznaczone.

Dwa mapowania tworzą szkielet osi czasu: mapowanie węzłów, które tworzy węzeł dla każdego roku, i mapowanie krawędzi, które łączy każdy
wiersz z poprzednim i tworzy krawędź dla każdego roku, więc lata następują po kolei.

## Zapisywanie

::: warning Zapisz nie uruchamia skryptu
**Zapisz** zapisuje mapowanie jako wiersz skryptu. Edytor wyświetla komunikat **Dodano mapowanie „nazwa”. Uruchom je na karcie „SQL”.** (lub **Zaktualizowano**),
z przyciskiem **Uruchom SQL**, który od razu uruchamia skrypt, oraz przyciskiem przechodzącym do karty SQL.
:::

Zapisanie to jeden krok, który **Cofnij** wycofuje.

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

- Nowy symbol zastępczy trafia na **początek** skryptu, ponieważ wartość widzą tylko wiersze po nim. Przesuń go przyciskami, jeśli ma być gdzie indziej.
- Symbol zastępczy napisany ręcznie na karcie SQL też jest na liście i można go tutaj edytować.

Zob. [Symbole zastępcze](/pl/docs/placeholders/), aby dowiedzieć się, jak działają.

## Niezapisane zmiany

To, co edytujesz, jest zachowywane, gdy przejdziesz na inną kartę i wrócisz.

Jeśli naciśniesz **Edytuj** przy innym mapowaniu, gdy edytor zawiera niezapisane zmiany, program zapyta **Odrzucić swoje zmiany?** i nic nie zrobi, dopóki nie odpowiesz.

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
