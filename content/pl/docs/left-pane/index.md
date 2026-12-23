---
description: "Lewy panel zawiera to, co dotyczy całego projektu: otwieranie i zapisywanie, wartości, o które prosi skrypt, cofanie, widoki, publikowanie i komunikaty o tym, co znalazła aplikacja."
---

# Lewy panel

Panel po lewej stronie pozostaje na miejscu, gdy przechodzisz z karty na kartę. Zawiera to, co dotyczy całego projektu: jego otwieranie i zapisywanie,
wartości, o które prosi skrypt, cofanie, wybór widoku, publikowanie i komunikaty o tym, co znalazła aplikacja.

Ta strona omawia go od góry. [Tryb prosty](/pl/docs/simple-mode/) pokazuje jego mniejszą wersję.

<img class="shot shot-light" src="/shots/left-pane-light.png" alt="Lewy panel: nazwa projektu, przyciski, Edycja, Widok stylów i Publikowanie z listą zapisanych plików">
<img class="shot shot-dark" src="/shots/left-pane-dark.png" alt="Lewy panel w ciemnym motywie">

## Zwężanie panelu

Na małym ekranie albo w oknie, które dzieli ekran z innym, panel zajmuje miejsce potrzebne kartom. Można go zwęzić do wąskiego paska.

| Element | Działanie |
| --- | --- |
| Przycisk w prawym górnym rogu panelu, z obrazkiem zamykającego się panelu | Zwęża panel do paska. |
| Ten sam przycisk u góry paska, teraz z obrazkiem otwierającego się panelu | Przywraca panel. |
| **Ctrl+B** (Command+B na Macu) | Robi jedno albo drugie. |

Aplikacja zapamiętuje, w jakim stanie zostawiłeś panel, na następne uruchomienie. Pasek jest też w trybie prostym, podobnie jak przycisk.

### Co pokazuje pasek

| Na pasku | Co oznacza |
| --- | --- |
| Nowy, Otwórz, Zapisz, Zapisz jako, Zapisz kopię do udostępnienia, Cofnij, Ponów, Publikuj i Publikuj wszystkie widoki | Te same przyciski co w panelu. [Tryb prosty](/pl/docs/simple-mode/) nie ma Cofnij ani Ponów. |
| Czerwona kropka na **Zapisz** | Projekt ma niezapisane zmiany. |
| Czerwona liczba pod przyciskami | Ile problemów mają dane albo ilu plików nie udało się otworzyć. Naciśnij ją, aby otworzyć cały panel i zobaczyć ich listę. |
| Liczba na szarym znaczku, nad nią ikona przywracania | Ile [wartości parametrów](#parametry) różni się od tych w skrypcie, aby uruchomienie nigdy nie zależało od wartości, której nie widać. Naciśnij ją, aby otworzyć panel. |

Wszystko inne, co pokazuje panel, na przykład katalog, nazwa pliku i komunikaty, czeka, aż znów go otworzysz.

### Przycisk Uruchom na pasku

Pasek ma przycisk uruchamiania wszędzie tam, gdzie ma go panel, czyli zawsze, gdy projekt ma SQL: **Uruchom SQL** po Cofnij i Ponów albo w
[trybie prostym](/pl/docs/simple-mode/) **Uruchom** po Otwórz.

- Robi to samo co przycisk w panelu, więc poprawiony skoroszyt można uruchomić ponownie przy zwężonym panelu, a diagram zachowuje miejsce.
- Zatrzymaj na nim wskaźnik, a wymieni wartości, których użyje, na przykład `year = 2026`.
- Jeśli uruchomienie jest niemożliwe, bo plik danych nie jest wybrany lub nie został znaleziony albo skryptu w ogóle nie da się uruchomić, naciśnięcie przycisku otwiera panel, który pokazuje, czego brakuje.
- W trybie prostym czerwona liczba liczy też wiersze uruchomienia, które się nie powiodły.

## Projekt

U góry panelu jest **Nazwa projektu**, w polu, w którym można pisać. Nowy projekt nazywa się Bez tytułu.

::: info Nazwa projektu to nie nazwa pliku
Nazwa jest przechowywana w pliku projektu i jest nazwą grafu w pierwszym wierszu kodu [DOT](/pl/docs/dot/), na przykład
`digraph "Order fulfillment"`. Możesz zmienić nazwę projektu lub pliku niezależnie od siebie.
:::

- Naciśnij Enter lub kliknij gdzie indziej, aby zachować nową nazwę, albo naciśnij Esc, aby przywrócić starą.
- Pusta nazwa nie jest akceptowana.
- Zmianę nazwy można cofnąć jak każdą inną zmianę.

Kropka obok słów **Nazwa projektu** i czerwona kropka na **Zapisz** oznaczają niezapisane zmiany. Pod polem jest plik, w którym zapisano projekt, albo
**Jeszcze nie zapisano**, liczba wierszy, które coś zawierają, i liczba stylów.

| Przycisk | Co robi | Klawisze |
| --- | --- | --- |
| **Nowy** | Zaczyna pusty projekt ze stylami, które ma każdy projekt. Jeśli są niezapisane zmiany, aplikacja pyta, zanim je odrzuci. | |
| **Otwórz** | Otwiera plik projektu. Otwiera też pliki wymiany [narzędzia Excel](/pl/docs/from-excel/). Strzałka obok niego pokazuje ostatnio otwierane projekty. Zob. [Otwórz ostatnie](#otworz-ostatnie). | Ctrl+O |
| **Zapisz** | Zapisuje projekt do jego pliku. Za pierwszym razem, a także dla pliku wymiany narzędzia Excel, pyta o nazwę. | Ctrl+S |
| **Zapisz jako** | Zapisuje projekt do nowego pliku. | Ctrl+Shift+S |
| **Zapisz kopię do udostępnienia** | Zapisuje kopię dla kogoś innego i pyta, co przekazać. Projekt i jego plik się nie zmieniają. Zob. [Zapisz kopię do udostępnienia](/pl/docs/sharing/). | |

Na Macu klawisze używają Command zamiast Ctrl.

::: tip Upuść plik, aby go otworzyć
Przeciągnij plik projektu z menedżera plików i upuść go w dowolnym miejscu okna; wskaźnik myszy pokazuje, że można go upuścić. Otwiera się tak samo,
jak przez **Otwórz**, łącznie z wcześniejszym pytaniem o niezapisane zmiany.
:::

Naraz można upuścić tylko jeden plik i tylko taki, którego nazwa kończy się na `.json`. Pliki wymiany narzędzia Excel też kończą się na `.json` i otwierają się tak samo.

### Otwórz ostatnie

Strzałka obok **Otwórz**, w pełnym panelu i na wąskim pasku, pokazuje listę ostatnich dziesięciu projektów, które otwarto lub zapisano, od najnowszego. Każdy pokazuje nazwę pliku, a pod nią jego katalog, a po zatrzymaniu wskaźnika całą ścieżkę.

<img class="shot shot-light" src="/shots/open-recent-light.png" alt="Lista pod strzałką obok Otwórz: sześć projektów, każdy z katalogiem, jeden z nich przekreślony z napisem Nie znaleziono pliku, a na dole Wyczyść listę ostatnich">
<img class="shot shot-dark" src="/shots/open-recent-dark.png" alt="Lista ostatnich projektów, w ciemnym motywie">

- Kliknij projekt, aby go otworzyć. Program zadaje to samo pytanie o niezapisane zmiany co **Otwórz**.
- **Wyczyść listę ostatnich**, na dole, opróżnia listę. Żaden plik projektu nie jest ruszany.
- Każdy plik jest sprawdzany przy otwieraniu listy. Projekt, którego plik przeniesiono lub usunięto, jest przekreślony i przygaszony, zamiast katalogu ma napis **Nie znaleziono pliku** i się nie otwiera. Zostaje, dopóki go nie usuniesz: kliknij go prawym przyciskiem albo naciśnij **Delete** i wybierz **Usuń z listy**.
- **Plik > Otwórz ostatnie**, pierwsza pozycja menu Plik, pokazuje tę samą listę, z poleceniem **Wyczyść listę ostatnich**. Bez projektów jest tam napis **Brak ostatnich projektów**. Dwa projekty o tej samej nazwie pliku pokazują swoje katalogi, a projekt, którego pliku już nie ma, jest wyszarzony, bo menu nie może przekreślić nazwy.
- Działa też w [trybie prostym](/pl/docs/simple-mode/).

Lista jest przechowywana na tym komputerze, w katalogu danych programu, w pliku `recent-projects.json`, który zawiera same ścieżki i nic więcej. Nie jest częścią projektu i nie jest z nim udostępniana.

### Gdy pliku nie można otworzyć ani zapisać

- Przyczyna jest pokazywana pod przyciskami.
- Projekt, nad którym pracowałeś, pozostaje bez zmian.
- **Zapisz** pyta wtedy o nazwę pliku i nie nadpisuje pliku, którego nie udało się odczytać.

Projekt to zwykły plik JSON, a **przetwarzanie końcowe SVG** jest wyłączane przy każdym otwarciu projektu.

## Uruchom SQL

Zawsze, gdy projekt ma SQL, panel ma przycisk **Uruchom SQL**, pod przyciskami projektu albo pod parametrami, i podaje, ile wierszy utworzyło uruchomienie.
To ten sam przycisk, który ma [karta SQL](/pl/docs/sql/), więc właśnie zapisane mapowanie można uruchomić stąd, bez przechodzenia na inną kartę.

### Gdy wiersze są nieaktualne

Na przycisku pojawia się mała kropka: tutaj, na pasku i na karcie SQL. Wiersz nad kartą mówi dlaczego i ma przycisk **Uruchom SQL**. Ten wiersz
jest na każdej karcie poza Ustawieniami i SVG, a nie ma go na stronie O programie, więc widać go po zapisaniu mapowania.

Wiersze są nieaktualne, gdy:

- SQL albo wpisana dla niego wartość zmieniły się od utworzenia wierszy (jednym z przykładów jest dodanie nazwy stylu do mapowania) lub
- plik danych został zmieniony po rozpoczęciu uruchomienia. Jest to sprawdzane, gdy wracasz do okna, na przykład z programu, który zapisał skoroszyt.

Uruchomienie skryptu to usuwa. Zmiana wyglądu, na przykład formatu stylu, nie wymaga uruchomienia, więc się nie pojawia.

::: info Liczą się tylko uruchomienia od otwarcia projektu
Program wie tylko o uruchomieniach wykonanych od otwarcia projektu.
:::

## Parametry

Gdy skrypt projektu ma [symbole zastępcze](/pl/docs/placeholders/#własne-symbole-zastepcze), czyli wiersze takie jak `SET PLACEHOLDER year = 2026`, pojawia się sekcja
**Parametry** z polem dla każdego z nich. Pozwala wypróbować wartość bez opuszczania bieżącej karty.

Projekt bez symboli zastępczych nie ma takiej sekcji.

- **Etykieta** pola to nazwa symbolu zastępczego w nawiasach klamrowych, na przykład `{tube line}`, czyli to, co należy pisać w instrukcjach, które go używają. Najedź na nią wskaźnikiem, aby przeczytać pytanie, które zadaje symbol zastępczy, czyli jego komentarz w skrypcie.
- **Pole** zaczyna od wartości, którą podaje skrypt. Wpisz inną i naciśnij **Enter** albo naciśnij przycisk **Uruchom SQL** pod polami. To ten sam przycisk, który ma [karta SQL](/pl/docs/sql/), i robi to samo: uruchamia skrypt i zastępuje wiersze jako
  jedną zmianę, którą cofa **Cofnij**, a jeśli wiersze, które miałby zastąpić, zostały wpisane ręcznie, najpierw pyta.
- **Karta się nie zmienia**, gdy skrypt jest uruchamiany, więc możesz obserwować kartę Dane, Diagram lub Graf wiedzy, próbując różnych wartości. Panel podaje, ile wierszy utworzyło uruchomienie, chyba że otwarta jest karta SQL, która podaje to sama.
- **Wpisana wartość** nie jest zapisywana w skrypcie. Jest przechowywana na tym komputerze, dla tego pliku, a karta SQL używa jej przy uruchamianiu. Jest zabezpieczana przed cudzysłowami, więc `O'Connell` działa tam, gdzie skrypt umieszcza wartość w cudzysłowie.
  Pole z wartością inną niż w skrypcie ma obok mały przycisk, który przywraca wartość ze skryptu.
- **Aby zmienić wartość podawaną przez skrypt**, zmień sam symbol zastępczy, na [karcie Mapowania](/pl/docs/mappings/#symbole-zastepcze) lub w jego wierszu `SET PLACEHOLDER`. Zapisanie go tam usuwa wpisaną dla niego wartość.

W [trybie prostym](/pl/docs/simple-mode/) te same pola mają za etykiety swoje pytania, a sekcja ma przycisk **Uruchom** tego okna.

### Pole z listą

Symbol zastępczy, który wskazuje [listę](/pl/docs/mappings/#listy), pokazuje jej opcje zamiast pola do wpisywania.

<img class="shot shot-light" src="/shots/list-pick-light.png" alt="Sekcja Parametry z symbolem zastępczym tubelines: na liście opcji zaznaczono Central i DLR, pod polem wyszukiwania z przyciskami Wybierz wszystkie i Wyczyść">
<img class="shot shot-dark" src="/shots/list-pick-dark.png" alt="Sekcja Parametry z otwartą listą linii metra, w ciemnym motywie">

- **Jedna wartość.** Wpisz coś w polu, aby zawęzić opcje, albo naciśnij strzałkę, aby je zobaczyć. Pole pokazuje to, co widzi osoba, a skrypt dostaje wartość, która za tym stoi.
- **Kilka wartości.** Przycisk mówi, co wybrano, na przykład `Central, DLR` albo `Wybrano: 3`, i otwiera listę pól do zaznaczenia, z polem **Wyszukaj**, poleceniami **Wybierz wszystkie** i **Wyczyść**. **(All)**, jeśli lista go ma, czyści pozostałe.
- **Okrągła strzałka** obok listy czytanej z pliku z danymi czyta ją ponownie, gdy plik się zmienił. Lista jest czytana, gdy panel jest pokazany, i ponownie, gdy plik zmieni się na dysku albo wybrano inny plik, nigdy podczas pisania.
- **Wartość, której nie ma już na liście,** zostaje, oznaczona **(nie ma na liście)**, i można ją zastąpić.
- **Gdy listy nie można pokazać,** pole do wpisywania zostaje, a pod nim jest wiersz, który mówi dlaczego: listy nie ma w projekcie, brakuje jej pliku lub arkusza albo nie można go przeczytać, nie ma opcji albo pokazano tylko pierwsze 5000 opcji. Lista nigdy nie wstrzymuje uruchomienia.
- Wybór jest przechowywany na tym komputerze, dla tego pliku, tak jak wpisana wartość.

## Edycja

**Cofnij** i **Ponów** przechodzą przez Twoje zmiany, po jednej. Wklejenie, wypełnienie lub uruchomienie skryptu SQL to jedna zmiana.

| Element | Działanie | Klawisze |
| --- | --- | --- |
| **Cofnij** | Cofa ostatnią zmianę. Panel podaje, co zostałoby cofnięte, na przykład **Cofnij: Zmień ustawienie**. | Ctrl+Z |
| **Ponów** | Przywraca ją. | Ctrl+Y |

## Widok stylów

Lista pojawia się, gdy projekt ma więcej niż jeden [widok](/pl/docs/styles/#widoki). Wybrany widok decyduje, które style są używane, więc
zmienia diagram, kod DOT, graf wiedzy i to, co zapisuje **Publikuj**.

Nazwa pliku może zawierać nazwę widoku i w ten sposób odróżnia się zestawy plików z różnych widoków.

## Publikowanie

**Publikuj** zapisuje graf do plików. Nigdy ich nie otwiera i nigdy nie zmienia projektu. Pierwsze publikowanie jest opisane w
[Pierwszych krokach](/pl/docs/getting-started/#publish).

| Przycisk | Działanie |
| --- | --- |
| **Publikuj** | Zapisuje pliki dla wybranego widoku. |
| **Publikuj wszystkie widoki** | Zapisuje zestaw plików dla każdego widoku. |

- W panelu oba przyciski są po polach **Katalog**, **Nazwa pliku**, **Zapisz** i **Dodaj do nazwy**, opisanych niżej.
- W oknie niższym niż 800 pikseli przyciski i lista zapisanych plików pozostają widoczne u dołu panelu.
- Oba przyciski są wygaszone, gdy nie wybrano nic do zapisania, a podpowiedź na przycisku to mówi. Są też wygaszone, jeśli wybrano tylko diagram, a Graphviz nie został znaleziony.

### Gdzie trafiają pliki

| Wybór | Co robi |
| --- | --- |
| **Katalog** | Gdzie zapisywane są pliki. Dopóki go nie wybierzesz, jest to katalog otwartego pliku projektu, a gdy go jeszcze nie ma, folder Dokumenty. |
| **Nazwa pliku** | Początek nazwy każdego pliku. Wiersz pod polem pokazuje nazwę, której użyje **następne** publikowanie, i rodzaje plików, które zapisze, na przykład `Graph All Styles 002.svg .json .gv`. |
| **Dodaj do nazwy** | Chroni przed nadpisaniem poprzedniego publikowania. **Nic** zastępuje pliki, **Data i godzina** dodaje czas publikowania, a **Licznik** dodaje 001, 002 i tak dalej, kontynuując od najwyższego numeru w katalogu. |

- Katalog jest pokazywany w jednym wierszu, skrócony w środku; wskaż go, aby przeczytać całą ścieżkę. Przycisk katalogu wybiera inny.
- Wybrany katalog jest zachowywany do zamknięcia aplikacji albo do otwarcia lub utworzenia innego projektu i nie jest zapisywany w projekcie.
- Reszta nazwy, na przykład miejsce widoku i numeru, pochodzi z **Szablonu nazwy pliku** na karcie [Ustawienia](/pl/docs/settings/). [Publikowanie](/pl/docs/publishing/) objaśnia szablon, symbole zastępcze i style.

### Co jest zapisywane

Trzy przyciski **Zapisz** wybierają rodzaje plików. Są podświetlone, gdy są włączone, i dozwolone jest dowolne ich połączenie.

| Przycisk | Plik | Uwagi |
| --- | --- | --- |
| Obrazek | Diagram w formacie ustawionym na karcie [Ustawienia](/pl/docs/settings/): SVG, PNG, PDF i inne | Wymaga [Graphviz](/pl/download/#zainstaluj-graphviz). Bez niego przycisk jest wygaszony, a publikowanie pomija diagram i to zgłasza. |
| Trzy połączone kropki | [Graf wiedzy](/pl/docs/knowledge-graph/), plik `.json` | Nie wymaga Graphviz. |
| Nawiasy ostrokątne | Kod źródłowy [DOT](/pl/docs/dot/), plik `.gv` | Nie wymaga Graphviz. |

Pliki z jednego publikowania mają wspólną nazwę i różnią się rozszerzeniem.

::: info Czego Publikuj nie nadpisze
Aplikacja nie nadpisze **otwartego pliku projektu** ani pliku `.json`, który nie jest grafem wiedzy. Nazwa, która trafiłaby na
jeden z nich, jest odrzucana: nic nie jest zapisywane, a panel podaje, którą nazwę zmienić.
:::

### Zapisane pliki

Po publikowaniu panel wymienia zapisane pliki. Lista jest zastępowana przez następne publikowanie i znika, gdy zaczniesz lub otworzysz inny projekt albo zamkniesz aplikację.

- Kliknij nazwę, aby otworzyć plik w programie, którego komputer używa dla tego rodzaju plików.
- Strzałka obok **Zapisano 3 pliki** pokazuje pierwszy z nich w katalogu.
- Plik SVG zawierający skrypt, który może dodać [przetwarzanie końcowe](/pl/docs/svg/), najpierw pyta.

### Przetwarzanie końcowe SVG

Wiersz tuż nad przyciskami mówi, czy [przetwarzanie końcowe SVG](/pl/docs/svg/) jest **włączone**, czy **wyłączone**. Włącza się je na karcie SVG,
a przy każdym otwarciu projektu jest wyłączone. Zmienia tylko pliki SVG.

## Komunikaty

Pod sekcją **Publikowanie** panel wymienia, co znalazła aplikacja. Nagłówek jest tam tylko wtedy, gdy ma coś do powiedzenia, a niektóre należą do jednej karty.

Nagłówek z liczbą ma oznaczenie: zielony znacznik, gdy nic nie ma, czerwone dla **Problemy** i bursztynowe dla **Komunikaty Grafu wiedzy** i **Komunikaty Graphviz**.

| Nagłówek | Kiedy jest widoczny | Co zawiera |
| --- | --- | --- |
| **Problemy** | Na każdej karcie poza Grafem wiedzy | Wiersze, których nie można było użyć, z numerem wiersza i przyczyną, na przykład wiersz krawędzi bez niczego w kolumnie **Pozycja powiązana** albo nawias zamykający bez otwierającego. Liczba 0 oznacza, że nie ma żadnych. |
| **Widoki** | Gdy zmiana widoków została odrzucona | Dlaczego, na przykład usunięcie ostatniego widoku, czego nie można zrobić. |
| **Podglądy stylów** | Gdy podgląd się nie udał | Ilu obrazków nie udało się narysować i pierwsza przyczyna. |
| **Komunikaty Graphviz** | Przy diagramie i na karcie DOT | Ostrzeżenia Graphviz. Gdy włączone są **Szczegółowe komunikaty Graphviz**, także jego opis tego, co robi. |
| **Komunikaty Grafu wiedzy** | Na karcie Graf wiedzy | Co zostało pominięte w pliku, na przykład wiersz ze stylem, który nie jest używany w widoku. |
| **SQL**, **Problemy SQL**, **Kolumny filtrów**, **Katalog z danymi** | Na karcie SQL | Wynik ostatniego uruchomienia, każdy wiersz, który się nie powiódł, i przyczyna, filtr, którego nie udało się zastosować, i katalog z danymi, którego nie udało się odczytać. |
