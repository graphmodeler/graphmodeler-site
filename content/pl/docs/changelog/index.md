---
description: "Co zmieniło się w każdej wersji Graph Modeler, od najnowszej: nowe funkcje, poprawki i zmiany od pierwszej wersji beta."
---

# Historia zmian

Co zmieniła każda wersja Graph Modeler, od najnowszej. Wersje przed 1.0.0 były wersjami beta, więc ich numery są małe, a zmian jest wiele. Instalatory są na stronie
[Pobieranie](/pl/download/). Gdy zmiana jest objaśniona na osobnej stronie, jest do niej łącze.

<!--
## Wersja 1.11.0 (XX grudnia 2026 r.)

**Nowe**

- **Graf wiedzy ma własne przełączniki etykiet i podpowiedzi.** Można pominąć podpowiedzi w pliku dla narzędzia AI, a zostawić je na diagramie, albo odwrotnie. Zob. [Etykiety i podpowiedzi](/pl/docs/settings/#etykiety-i-podpowiedzi).
- **Uwzględnij na karcie Graf wiedzy** włącza i wyłącza każdy rodzaj, pokazuje, ile szacowanych tokenów kosztuje, i wybiera układ publikowanych plików. Zob. [Pomijanie etykiet i podpowiedzi](/pl/docs/knowledge-graph/#pomijanie-etykiet-i-podpowiedzi).
- **Ctrl+Enter uruchamia skrypt** na karcie SQL.

**Zmienione**

- **Jedna nazwa i jedno miejsce do uruchamiania skryptu.** To **Uruchom SQL** w obu trybach, w lewym panelu i u góry wąskiego paska. Karta SQL nie ma już własnego przycisku.
- **Ustawienia mają jedną tabelę Etykiety i podpowiedzi** zamiast pól Uwzględniaj i list dla pustych wartości.
- **Nowy projekt publikuje zwarty Graf wiedzy.** Zapisane projekty zachowują swój układ.
- **Zapisane projekty wyglądają jak dotąd.** Przełączniki Grafu wiedzy zaczynają tak, jak były ustawione przełączniki diagramu.
-->

## Wersja 1.10.2 (22 grudnia 2026)

Poprawki dotyczące utraty pracy. Wynikają z przeglądu Graph Modeler przeprowadzonego z użyciem najnowszych modeli AI. **Zalecamy aktualizację.**

**Poprawione**

- **Odświeżenie mogło opróżnić plik projektu.** **Odśwież** w menu widoku rozpoczynało bez pytania pusty projekt, a następne **Zapisz** nadpisywało nim otwarty wcześniej plik. **Odśwież** i **Wymuś odświeżenie** nie są już w menu. Na komputerze Mac to samo mogło się stać po zamknięciu okna i otwarciu go ponownie z Docka.
- **Tekst wpisany w komórce zostaje, gdy klikniesz gdzie indziej.** Kliknięcie **Zapisz** lub innej karty bez naciśnięcia Enter lub Tab go odrzucało. Escape nadal go odrzuca.
- **Zamykanie pyta o niezapisane szkice.** Edytowane mapowanie, symbol zastępczy, lista lub projektowany styl przepadały bez pytania. Liczy się też nazwa, która jest jeszcze wpisywana.
- **Przerwany zapis zostawia stary plik w całości,** na przykład gdy na dysku brakuje miejsca.
- **Zmiany wprowadzone, gdy zapis jeszcze trwa,** nie są już uznawane za zapisane.

**Zmienione**

- **Tryb prosty może zapisywać.** Ma **Zapisz**, **Zapisz jako** i **Zapisz kopię do udostępnienia**, a uruchomienie lub kliknięcie węzła, które zmienia wiersze, oznacza projekt jako zmieniony. Zob. [Tryb prosty](/pl/docs/simple-mode/).

## Wersja 1.10.1 (22 grudnia 2026 r.)

Wydanie poprawiające bezpieczeństwo. Te zmiany wynikają z przeglądu bezpieczeństwa Graph Modeler przeprowadzonego z użyciem najnowszych modeli AI,
a nie z rzeczywistych incydentów. Zamykają sposoby, w jakie projekt przygotowany przez inną osobę mógł działać na Twoim komputerze. **Jeśli otwierasz projekty, które przysyłają Ci inni, zaktualizuj program.**

**Poprawione**

- **Program leżący obok projektu nie jest już uruchamiany (Windows).** Plik o nazwie `dot.exe` w katalogu projektu był uruchamiany zamiast zainstalowanego Graphviz, gdy tylko projekt został otwarty.
- **Aplikacja pyta, zanim połączy się z serwerem sieciowym wskazanym przez projekt (Windows).** Samo otwarcie projektu mogło połączyć z dowolnym serwerem, co może przekazać mu Twoje dane logowania do systemu Windows. Poprawka sprawia też, że skrypt SQL nie może bez Twojej wiedzy wysłać na serwer tego, co przeczytał, w ścieżce obrazka. Zob. [Projekt od innej osoby](/pl/docs/sharing/#projekt-od-innej-osoby).
- **Ostrzeżenie, że plik SVG zawiera skrypt,** wykrywa teraz także łącze zapisane w postaci zakodowanej.

**Zmienione**

- **Wybrany katalog publikowania nie przechodzi do następnego projektu.** Po otwarciu lub utworzeniu innego projektu pliki trafiają znów do jego własnego katalogu, więc jego skrypt nie może nadpisać plików w katalogu wybranym dla innego. Zob. [Gdzie trafiają pliki](/pl/docs/left-pane/#gdzie-trafiaja-pliki).

## Wersja 1.10.0 (21 grudnia 2026 r.)

**Nowe**

- **Kliknij węzeł, aby zobaczyć model od niego.** Oznacz symbol zastępczy jako ten, który wybiera kliknięcie, na karcie Mapowania albo wierszem komentarza `@click`, a kliknięcie węzła na diagramie ustawia go na nazwę węzła i uruchamia skrypt ponownie, więc możesz poruszać się w górę i w dół schematu organizacyjnego albo od aplikacji do jej sąsiadów. **Wstecz** i **Naprzód** nad diagramem prowadzą z powrotem tą samą drogą. Można klikać wszystkie węzły albo tylko węzły wybranych stylów. Zob. [Klikanie węzłów](/pl/docs/diagram/#klikanie-wezłow) i [Symbole zastępcze](/pl/docs/placeholders/#niech-klikniecie-wybiera-wartosc).
- **Wybieraj wartość symbolu zastępczego z listy.** Nowe mapowanie **Lista** daje symbolowi zastępczemu jego wybory, odczytane z kolumny pliku danych albo wpisane, na przykład `TRUE, FALSE`. W lewym panelu i w trybie prostym symbol zastępczy pokazuje wtedy listę do wyboru, z polem wyszukiwania, a lista, która pozwala na kilka wartości, ma **Wybierz wszystkie** i **Wyczyść**. Używają jej przykłady: krajobraz aplikacji, schemat organizacyjny i London Underground. Zob. [Listy](/pl/docs/mappings/#listy), [Wybór z listy](/pl/docs/placeholders/#wybor-z-listy) i [Pole z listą](/pl/docs/left-pane/#pole-z-lista).
- **Podpowiedzi są widoczne na karcie Diagram, a łącze w rysunku otwiera się w przeglądarce.** Diagram jest teraz częścią strony programu, rysowaną z oczyszczonej kopii tego, co napisał Graphviz, a nie obrazem. Podpowiedź ustawiona na węźle, krawędzi lub klastrze pojawia się, gdy wskaźnik na niej zatrzyma się, bez potrzeby przetwarzania końcowego SVG. Zob. [Podpowiedzi](/pl/docs/diagram/#podpowiedzi) i [Jak pokazywany jest obraz](/pl/docs/diagram/#jak-pokazywany-jest-obraz).
- **Otwórz ostatnie.** Strzałka obok **Otwórz** i **Plik > Otwórz ostatnie** pokazują dziesięć ostatnio otwartych lub zapisanych projektów. Projekt, którego plik został przeniesiony lub usunięty, jest przekreślony, a **Usuń z listy** go usuwa. **Wyczyść listę ostatnich** opróżnia listę. Zob. [Otwórz ostatnie](/pl/docs/left-pane/#otworz-ostatnie).

**Zmienione**

- **Tryb prosty pokazuje, gdzie szuka plików z danymi.** Gdy nie wybrano katalogu z danymi, wiersz **Katalog z danymi** pokazuje katalog pliku projektu, a plik, którego nie można znaleźć, jest wymieniony z nazwą i katalogiem. Zob. [Tryb prosty](/pl/docs/simple-mode/).
- **Tryb prosty pamięta wybory projektu według ścieżki jego pliku,** a nie według nazwy, więc kopia przykładu w innym katalogu ma własne wybory. Wybory zapamiętane w wersji 1.9.0 nie są przenoszone.

**Poprawione**

- **`{name}` napisane w komentarzu wiersza SQL** nie jest już zgłaszane jako niezastąpione, gdy uruchamiasz z wartością wpisaną w lewym panelu.

## Wersja 1.9.0 (15 grudnia 2026 r.)

**Nowe**

- **Grupuj w jednym klastrze z mapowaniem powyżej.** Pole w **Grupuj w klastry** umieszcza węzły dwóch mapowań, które czytają ten sam plik, w tych samych klastrach, dla osób, które wolą nie pisać SQL. Ikona łącza przy wierszu na liście to pokazuje, na czerwono, gdy się nie da. Zob. [Mapowania](/pl/docs/mappings/#grupuj-w-jednym-klastrze-z-mapowaniem-powyzej).
- **Mapowanie grafu.** Czwarty rodzaj, obok Węzła, Krawędzi i Symbolu zastępczego, ustawia etykietę, styl albo atrybuty całego grafu, bez pliku danych. Zob. [Mapowania](/pl/docs/mappings/#mapowanie-grafu).
- **Ogranicz wiersze.** Mapowanie może pominąć część wierszy i użyć najwyżej tylu, każde jako liczba lub symbol zastępczy, aby graf był mały podczas tworzenia albo aby przeglądać plik porcjami. Zob. [Mapowania](/pl/docs/mappings/#ogranicz-wiersze).
- **Odstępy.** Grupa **Odstępy** na karcie Ustawienia ustawia odstęp między kolumnami i wierszami, między pierścieniami, między węzłami, między krawędziami a węzłami, długość krawędzi i odstęp wokół rysunku, jako długości w jednostce projektu. Zob. [Ustawienia](/pl/docs/settings/#odstepy).
- **Przycisk Odstępy na karcie Diagram** i **Ctrl+Shift+G** otwierają małe okno, w którym te długości można zmieniać krok po kroku, gdy obraz jest widoczny. Zob. [Karta Diagram](/pl/docs/diagram/#odstepy).
- **Przycisk Zatrzymaj dla wolnego rysowania.** Po sekundzie pasek pod diagramem podaje silnik układu i sekundy, a **Zatrzymaj** kończy rysowanie. Rysowanie kończy też nowsza zmiana. Zob. [Karta Diagram](/pl/docs/diagram/#rysowanie).

**Zmienione**

- **Karty są w szarych tabletkach,** po jednej dla każdej grupy, z małą ikoną w kolorze grupy i kółkiem wokół otwartej karty. Nazw grup już nie ma. Zob. [Pierwsze kroki](/pl/docs/getting-started/).
- **Karta Mapowania jest łatwiejsza do śledzenia.** Kliknięcie wiersza otwiera go w edytorze, a ołówka już nie ma. **+** zaczyna pokazany rodzaj, **Zacznij od nowa** czyści edytor, usunięcie pokazanego mapowania go opróżnia, a obok każdego pola stoi mała ikona. Etykietka otwiera swoją sekcję. Po pierwszym zapisaniu powiadomienie mówi, że wiersze są nieaktualne. Zob. [Mapowania](/pl/docs/mappings/#lista).
- **Dopasowanie nigdy nie schodzi poniżej 5%,** więc bardzo szeroki lub wysoki diagram jest pokazany mały i można go przewijać, a nie wygląda tak, jakby nic nie narysowano.
- **Plik z więcej niż około 5 milionami komórek jest odrzucany** z komunikatem, który mówi, co zrobić, a wcześniej zawodził lub brakowało mu pamięci. Dotyczy to arkuszy, plików CSV i TSV. Zob. [SQL](/pl/docs/sql/#plik-ktory-jest-za-duzy).
- **Projektant stylów trzyma Zapisz w stylach w zasięgu wzroku** u dołu kolumny, a jego pole Ciąg formatu zaczyna się mniejsze.
- **Grupy przycisków i wybory zwijane do jednego przycisku** mają ten sam szary kolor co karty, tak samo jak przyciski surowego widoku i drzewa w grafie wiedzy.

## Wersja 1.8.0 (4 grudnia 2026 r.)

**Nowe**

- **Poziomy, łańcuchy i zakresy na karcie Mapowania.** W **Więcej opcji** mapowanie węzłów można umieścić na jednym poziomie (**Umieść na jednym poziomie**), mapowanie krawędzi może łączyć każdy wiersz z poprzednim (**Połącz każdy wiersz z poprzednim**), a każde z nich może tworzyć pozycję dla każdej liczby zakresu (**Utwórz po jednym dla każdej liczby**), na przykład dla każdego roku osi czasu, w górę lub w dół. Zob. [Mapowania](/pl/docs/mappings/#umiesc-na-jednym-poziomie).
- **Jeden poziom albo jeden łańcuch dla każdej grupy.** Kolumna `FOR EACH` tworzy poziom albo łańcuch dla każdej wartości kolumny, na przykład dla każdego roku lub każdej linii kolei, bez `ITERATE`. Zob. [Wyrównywanie węzłów na jednym poziomie](/pl/docs/sql-extensions/ranks/#poziom-dla-kazdej-grupy) i [Łączenie węzłów w łańcuch](/pl/docs/sql-extensions/chaining/#łancuch-dla-kazdej-grupy).
- **Łańcuch w klastrach.** Mapowanie, które łączy każdy wiersz z poprzednim, może umieścić swoje krawędzie w klastrach, na przykład w klastrze dla każdego roku z klastrem dla każdego kwartału w nim, z jednego mapowania. Zob. [Łączenie węzłów w łańcuch](/pl/docs/sql-extensions/chaining/#łancuch-w-klastrach).
- **Przeciąganie wiersza w inne miejsce.** Wiersze karty SQL, reguły karty SVG i mapowania na liście Mapowań mają uchwyt z sześcioma kropkami. **Esc** cofa wiersz na miejsce.

**Zmienione**

- **Więcej opcji łatwiej znaleźć i przeczytać.** Gdy jest zwinięte, pokazuje, ile ma sekcji, jego sekcje są w trzech grupach z nagłówkami, każdy przełącznik ma podpis **Włączone**, a zakres czyta się jak zdanie z osobnym wierszem na każdą lukę. Zob. [Mapowania](/pl/docs/mappings/#wiecej-opcji).
- **Edytor mapowań mówi, co stoi na przeszkodzie.** Komunikat wskazuje pole, które blokuje **Zapisz**, i przenosi do niego, obszar SQL mówi, dlaczego nie ma SQL, a wiersz pod polami pokazuje wynik zapisu zamiast tego, co by zrobił.
- **Pytanie o licencję pojawia się później,** od 14. dnia po pierwszym uruchomieniu programu, gdy wiesz już, czy licencja jest dla Ciebie warta zakupu. W tym czasie nic nie jest blokowane. Zob. [O programie](/pl/docs/about/).
- **Diagram jest zawsze rysowany, gdy jest widoczny.** Przełącznik rysowania po każdej zmianie zniknął, a zmiany wprowadzone podczas rysowania dużego grafu czekają, więc rysowana jest tylko najnowsza. **Odśwież diagram** rysuje ponownie po zmianie spoza projektu. Zob. [kartę Diagram](/pl/docs/diagram/#rysowanie).
- **Węzeł, Krawędź i Symbol zastępczy są u góry karty Mapowania,** obok **+**, więc edytor zaczyna się od pliku i arkusza.
- **Pierwsze Zapisz pliku wymiany narzędzia Excel pyta o nazwę,** więc plik, który czyta narzędzie Excel, nie zostaje nadpisany. Okno zapisu otwiera się w folderze otwartego pliku. Zob. [Przejście z narzędzia Excel](/pl/docs/from-excel/).
- **Sama `*` na liście „jest jednym z” zachowuje wszystkie wiersze,** więc symbol zastępczy może oznaczać „wszystko”. Zob. [Mapowania](/pl/docs/mappings/).
- **`{view}` i `{project}` w wierszu SQL nie są oznaczane na bursztynowo,** bo są wstawiane przy rysowaniu grafu.
- **Wąska lista Mapowań pokazuje na etykietkach tylko ikonę,** więc nazwy mają miejsce.

**Poprawione**

- **Łańcuch liczb z krokiem innym niż 1** łączył każdą liczbę z następną liczbą całkowitą. Liczenie w dół rysowało się w złą stronę, a krok 10 łączył 1960 z 1961. Teraz idzie za krokiem. Zob. [Generowanie sekwencji liczb](/pl/docs/sql-extensions/enumerate/).
- **Lista opublikowanych plików zostawała** po rozpoczęciu lub otwarciu innego projektu.
- **Przeciągnięcie diagramu na lewy panel** było brane za upuszczony plik, z czerwonym komunikatem, który nie znikał.
- **Kilka wybranych wierszy pokazywało swoje przyciski,** które działają tylko na jeden wiersz.

## Wersja 1.7.0 (28 listopada 2026 r.)

**Nowe**

- **O programie jest na pasku tytułu,** obok przycisku pomocy, w trybie pełnym i w trybie prostym. Otwiera tę samą stronę co wcześniej, więc klucz licencyjny można teraz wprowadzić także w trybie prostym. Zob. [pasek tytułu](/pl/docs/title-bar/).
- **Tryb prosty pokazuje kartę DOT.** Ma trzy karty grupy Wyniki, pod jej nazwą, więc kod DOT zapisany z sekcji Publikowanie można przeczytać. Zob. [Tryb prosty](/pl/docs/simple-mode/).
- **Po kartach można się poruszać klawiszami strzałek.** Home i End przechodzą do pierwszej i ostatniej, a Enter lub spacja otwiera kartę.

**Zmienione**

- **Nowy wygląd.** Jedna skala pisma, spokojniejsze przyciski pasków narzędzi z podpisem pod każdą grupą, połączone przyciski wyboru, płaskie sekcje w Ustawieniach i Projektancie stylów, jedna ramka dla każdego okna, wąskie paski przewijania i niebieski kolor dla tego, co jest zaznaczone.
- **Kształty dla rodzajów wierszy.** Na karcie Dane węzeł to elipsa, krawędź to strzałka, klaster to ramka, słowo kluczowe to romb, a natywny DOT to trójkąt, więc rodzaje można odróżnić bez koloru. Zob. [kartę Dane](/pl/docs/data/).
- **Kod w kolorze.** Kolumny Format i Właściwości na karcie Style, kolumny Atrybuty i Właściwości na karcie Dane, instrukcje SQL, okno SQL oraz pola ciągu formatu i właściwości w Projektancie stylów są kolorowane tak jak karta DOT.
- **Ustawienia i SVG stoją osobno,** za cienką linią, bez nazwy grupy.
- **Lewy panel** ma słowa obok głównych przycisków. Publikuj jest po swoich opcjach i pozostaje widoczny w niskim oknie. Zob. [lewy panel](/pl/docs/left-pane/#publikowanie).
- **Główny przycisk jest pierwszy,** a Anuluj drugi, w każdym oknie.
- **Projektant stylów pokazuje kolor raz,** na przycisku, który otwiera selektor kolorów, a ten zaczyna od koloru samego Graphviz. Lista, która nie jest ustawiona, pokazuje „(domyślne)”. Zob. [Projektant stylów](/pl/docs/designer/).
- **Wiersz, który podaje, jaki Graphviz rysował,** jest na pasku u dołu karty Diagram, a obraz leży na tle tak, jak narysował go Graphviz.
- **Uwzględniaj etykietę zewnętrzną jest zaznaczone dla węzłów** w nowym projekcie, więc etykieta zewnętrzna wpisana na karcie Dane jest rysowana. Zapisane projekty zachowują swoje ustawienie.
- **Wiersze z zawijanym tekstem są mierzone,** więc ich tekst nie jest już ucinany.

**Poprawione**

- **Pionowa kreska w atrybucie lub właściwości ucinała wartość,** więc etykieta rekordu, taka jak `label="{in|out}"`, była psuta.
- **Cudzysłów zapisany jako `\"` w atrybucie w cudzysłowie kończył go,** a Graphviz odrzucał diagram.
- **Po Nowy, Otwórz lub upuszczeniu pliku edytor Mapowania zachowywał mapowanie poprzedniego projektu,** a Zapisz mogło zapisać je w nowym.
- **Czerwonego oznaczenia wiersza z problemem nie było widać** w jasnym motywie.
- **Języki w Ustawieniach nie były w kolejności alfabetycznej.**

## Wersja 1.6.0 (24 listopada 2026 r.)

**Nowe**

- **Graphviz jest dostarczany z programem,** skompilowany do WebAssembly, aby komputer bez Graphviz mógł rysować diagramy. Za pierwszym razem, gdy potrzebny jest obraz, program pyta, który Graphviz ma rysować: dołączony czy zainstalowany na Twoim komputerze, a odpowiedź jest na karcie **Ustawienia**. Dołączony tworzy obrazy SVG (oraz DOT i JSON), rysuje ten sam obraz w każdym systemie i nie zgłasza ostrzeżeń; PNG i PDF wymagają zainstalowanego. Zob. [Dołączony Graphviz](/pl/docs/builtin-graphviz/).
- **Symbole zastępcze w filtrze mapowania.** **jest jednym z** przyjmuje symbol zastępczy, który zawiera listę (`DLR, Bakerloo`), a pozycja z przecinkiem trafia do podwójnych cudzysłowów: `DLR, "Garvin, Fred"`. Wiersz skryptu SQL, który się wykonał, ale nadal ma `{nazwa}`, której nie zastąpił żaden symbol zastępczy, dostaje teraz bursztynowe oznaczenie i komunikat. Zob. [Mapowania](/pl/docs/mappings/).
- **Obrazy w węzłach można udostępniać.** W Projektancie stylów obraz wybrany z katalogu projektu lub z katalogu pod nim jest zapisywany jako ścieżka od katalogu projektu (`images/alarm.png`), więc projekt i jego katalog `images` można komuś przekazać takie, jakie są. **Użyj ścieżki względnej** jest dla obrazów z innych miejsc i jest wyłączone, dopóki projekt nie zostanie zapisany. Gdy projekt jest zapisywany po raz pierwszy albo w innym katalogu, obrazy wskazane przez jego style dostają pasujące ścieżki względne.
- **Miejsce w środku, w Projektancie stylów.** Grupa **Margines wewnętrzny** z przyciskami minus i plus dla odstępu między tekstem węzła a jego brzegiem albo między węzłami klastra a jego brzegiem. Zob. [Projektant stylów](/pl/docs/designer/).

**Zmienione**

- **Licencje są razem z programem.** Karta O programie wymienia Graphviz (teraz na licencji Eclipse Public License v2.0), pakiet, który go kompiluje, i Expat, a ich teksty są w katalogu `licenses` obok programu. Informacje o wszystkim innym, co jest wbudowane w Graph Modeler, są w tym samym katalogu, w `THIRD-PARTY-NOTICES.txt`.
- **Nowe teksty są przetłumaczone** na dziesięć języków dostarczanych z programem; nowe teksty są wersjami roboczymi, dopóki nie sprawdzi ich człowiek.

## Wersja 1.5.1 (20 listopada 2026 r.)

**Nowe**

- **Uruchom SQL jest tam, gdzie go szukasz.** Lewy panel i wąski pasek mają przycisk **Uruchom SQL** zawsze, gdy projekt ma SQL. Po zapisaniu mapowania jego komunikat i przycisk **Zapisz** pozostają widoczne, z przyciskiem **Uruchom SQL** obok **Przejdź do karty „SQL”**. Zob. [lewy panel](/pl/docs/left-pane/) i [kartę Mapowania](/pl/docs/mappings/).
- **Wiersze, które mówią, kiedy są nieaktualne.** Kropka na przyciskach uruchamiania i pasek nad kartą pokazują, że SQL, wartość lub plik danych zmieniły się od utworzenia wierszy. Zmiana stylu lub nazwy nigdy nie wymaga uruchomienia. Zob. [lewy panel](/pl/docs/left-pane/).
- **Karty są pogrupowane i kolorowe:** Dane, Wygląd, Wyniki i Więcej.
- **Rząd wyborów karty Diagram mieści się w małym oknie.** Sposób prowadzenia krawędzi, kierunek i silnik układu zwijają się zależnie od szerokości, każdy do jednego przycisku. Zob. [kartę Diagram](/pl/docs/diagram/).
- **Przycisk Filtry na karcie SQL** mieści elementy sterujące filtra, z kropką, gdy filtr jest włączony. Zob. [kartę SQL](/pl/docs/sql/).

**Zmienione**

- **Panel można zawsze zwęzić,** także w trybie prostym, a pasek zachowuje przycisk uruchamiania. Zob. [Tryb prosty](/pl/docs/simple-mode/).
- **SQL pod listą Mapowania można zwinąć** i na początku jest zwinięty.
- **Nowe teksty są przetłumaczone** na dziesięć języków dostarczanych z programem; nowe teksty są wersjami roboczymi, dopóki nie sprawdzi ich człowiek.

## Wersja 1.5.0 (18 listopada 2026 r.)

**Nowe**

- **Karta Mapowania: wybierz kolumny zamiast pisać SQL.** Wybierz arkusz kalkulacyjny, plik CSV lub bazę danych, wskaż, które kolumny zawierają nazwy, etykiety i style, a Graph Modeler napisze za Ciebie wiersz SQL. Filtr, sortowanie, klastry, inne kolumny tekstowe, atrybuty i właściwości są w **Więcej opcji**. Mapowanie to wiersz skryptu, więc karta SQL uruchamia je razem z resztą, a gdy chcesz przejąć kontrolę, możesz zamienić je w zwykły SQL. Zob. [kartę Mapowania](/pl/docs/mappings/).
- **Symbole zastępcze mają własne miejsce.** Trzeci przycisk zapisuje wiersz `SET PLACEHOLDER` z pytaniem, a wartość filtra może go używać. Zob. [Symbole zastępcze](/pl/docs/placeholders/).
- **Parametry w lewym panelu.** Każdy symbol zastępczy skryptu ma pole w obu trybach, z przyciskiem **Uruchom SQL** obok, więc możesz wypróbować wartość i obserwować graf na dowolnej karcie. Zob. [lewy panel](/pl/docs/left-pane/#parametry).
- **Tryb prosty.** Przełącznik na pasku tytułu zamienia okno w mniejsze, dla osoby, która dostaje gotowy model: wybierz plik, wpisz wartości, o które prosi, naciśnij Uruchom. Zob. [Tryb prosty](/pl/docs/simple-mode/) i [pasek tytułu](/pl/docs/title-bar/).
- **Zapisz kopię do udostępnienia.** Przekaż projekt komuś innemu, z wynikami lub bez nich, albo tylko graf, po sprawdzeniu, co nie zadziałałoby u odbiorcy. Zob. [Zapisz kopię do udostępnienia](/pl/docs/sharing/).
- **Wszystko, co nowe, jest przetłumaczone** na dziesięć języków dostarczanych z programem: polski, niemiecki, francuski, hiszpański, rosyjski, chiński, włoski, japoński, portugalski i koreański. Nowe teksty są wersjami roboczymi, dopóki nie sprawdzi ich człowiek. **Szczególne podziękowania** na [karcie O programie](/pl/docs/about/) dziękują Arkowi Czakowi, którego propozycja prostszego wejścia dla nowych użytkowników doprowadziła do powstania karty Mapowania.

**Zmienione**

- **Plik danych podany bez katalogu** jest szukany najpierw w katalogu z danymi, a potem, jak wcześniej, obok pliku projektu, więc katalog plików można co miesiąc zmienić jednym krokiem.
- **Komentarz nad poleceniem SQL** jest dozwolony. To tam symbol zastępczy przechowuje swoje pytanie.
- **Dokumentacja jest przebudowana** wokół okna: paska tytułu, lewego panelu i kart.

## Wersja 1.4.0 (14 listopada 2026 r.)

**Nowe**

- **Graph Modeler mówi w innych językach.** Jest dostarczany z polskim, przetłumaczonym i sprawdzonym przez Arka Czaka, oraz z niemieckim, francuskim, hiszpańskim, rosyjskim, chińskim (uproszczonym), włoskim, japońskim, portugalskim (brazylijskim) i koreańskim, które są tłumaczeniami maszynowymi, których nie sprawdził jeszcze żaden człowiek. Angielski z pisownią brytyjską jest wybierany dla angielskiego w Kanadzie, Wielkiej Brytanii, Australii i innych krajach, które nie piszą tak jak Stany Zjednoczone. Program uruchamia się w języku Twojego komputera, a inny możesz wybrać na karcie **Ustawienia**. Zob. [Języki](/pl/docs/languages/).
- **Pasek menu jest przetłumaczony,** razem z pytaniem o licencję przy pierwszym uruchomieniu, sekcją licencji na karcie **O programie**, tekstami podpowiedzi karty **Graf wiedzy** i nazwami, od których zaczyna nowy projekt (po angielsku Untitled, All Styles, Filter 1, Graph, Label). Sam tekst licencji pozostaje w języku angielskim.

**Zmienione**

- **Licencja ma nagłówek „Graph Modeler License v1.0”.** Nagłówek brzmiał wcześniej „Personal Use License”, co nie opisywało licencji, która ma część komercyjną. Zmienił się tylko nagłówek.
- **Pytania o licencję przy pierwszym uruchomieniu nie zamyka klawisz Esc,** aby zawsze otrzymało odpowiedź.
- **Nazwa jednostki,** millimeters lub millimetres w wersji angielskiej, zależy od regionu Twojego komputera, a nie od wybranego języka.

## Wersja 1.3.0 (12 listopada 2026 r.)

**Nowe**

- **Znajdź i zamień.** **Ctrl+F** otwiera jeden pasek wyszukiwania, który znajduje tekst na kartach [Dane](/pl/docs/data/), [Style](/pl/docs/styles/), [SQL](/pl/docs/sql/), [DOT](/pl/docs/dot/) i [Graf wiedzy](/pl/docs/knowledge-graph/), z oznaczonymi trafieniami i pokazanym miejscem wśród nich, na przykład 3 z 17. **Ctrl+H** dodaje wiersz Zamień na kartach, na których piszesz, a **Zamień wszystko** zmienia od razu każdą komórkę karty, jednym krokiem, który cofa jedno Cofnij. Zob. [Znajdź i zamień](/pl/docs/find-and-replace/).
- **Podstawy dla innych języków.** Karta **Ustawienia** ma grupę **Język**. Program może pokazywać karty, przyciski i komunikaty z pliku językowego dodanego bez nowego instalatora, w tym z plików zapisywanych przez Poedit. Ta wersja jest dostarczana tylko z angielskim; tłumaczenia mają przyjść w późniejszej wersji, a karta O programie wymieni osoby, które je przygotowały. Witryna i licencja pozostają w języku angielskim. Zob. [Języki](/pl/docs/languages/).

**Zmienione**

- **Przeglądarka grafu wiedzy ma wygląd samej aplikacji,** jasny lub ciemny, a jej wyszukiwanie to ten sam pasek co na innych kartach. Przycisk **Pomoc** jest przy prawej krawędzi rzędu przycisków, jak na innych kartach.
- **Drzewo grafu wiedzy można przeszukiwać** według kluczy i wartości, a gałąź zawierająca trafienie jest rozwijana za Ciebie.

**Poprawione**

- **Przeglądarka grafu wiedzy traciła kolory w wierszu, który zawierał szukaną frazę.** Fraza jest teraz oznaczana wewnątrz kolorowego tekstu.

## Wersja 1.2.0 (10 listopada 2026 r.)

**Nowe**

- **Przycisk ujmuje wiersze w klaster.** Na karcie [Dane](/pl/docs/data/) wybierz wiersze i naciśnij **Ujmij wiersze w klaster**. Dodaje wiersz z `{` nad nimi i wiersz z `}` pod nimi, jako jedną zmianę, którą cofa jedno Cofnij, więc nawiasy klamrowe nigdy nie są niesparowane podczas pracy. Jeśli Twój wybór przecina klaster, z `{` bez jego `}` lub odwrotnie, przycisk to mówi i niczego nie zmienia, bo nowa para przesunęłaby wiersze do tego klastra lub z niego.

**Zmienione**

- **Karta zachowuje swoje miejsce.** Przejście na kartę Diagram, aby obejrzeć zmianę, i powrót do długiej karty Dane zaczynały wcześniej znowu od wiersza 1. Każda karta wraca teraz do wiersza, do którego była przewinięta, z Twoim zaznaczeniem, dopóki nie otworzysz innego projektu.
- **Lista Nazwa stylu otwiera się jednym kliknięciem.** Mały uchwyt wypełniania siatki leżał nad strzałką zaznaczonej komórki, więc kliknięcie strzałki tylko zaznaczało komórkę i potrzebne było dwukrotne kliknięcie. Strzałka jest teraz z dala od uchwytu, a kolumna jest nieco szersza.
- **Strona Dane** mówi, że sam `{` wystarcza do rozpoczęcia klastra: nazwa jest nadawana za Ciebie, a sam nadajesz ją tylko po to, aby odwołać się do klastra z krawędzi. Zob. [Klastry](/pl/docs/data/#klastry).

## Wersja 1.1.0 (8 listopada 2026 r.)

**Nowe**

- **Zapytanie może zaczynać się od `WITH`.** SQL może nazwać wynik i użyć go w następnej części zapytania, a rekurencyjne `WITH RECURSIVE` przechodzi po drzewie: w dół od wiersza początkowego, w górę od niego, do określonej głębokości albo do wyczerpania danych. Daje te same krawędzie co `TREE QUERY`, a `TREE QUERY` pozostaje dla skryptów z narzędzia Excel. Komentarze przed zapytaniem są dozwolone. Zob. [Przechodzenie po drzewie](/pl/docs/sql-extensions/tree-query/).
- **Zapytanie zwraca najwyżej 100 000 wierszy.** Zapytanie rekurencyjne, które nigdy się nie kończy, jest zatrzymywane, a jego wiersz mówi dlaczego, zamiast zawieszać aplikację.

**Zmienione**

- **Łączenie zachowuje spacje na końcach `PREFIX`, `SEPARATOR` i `SUFFIX`**, więc `', '` i `'The countries are '` działają, a połączona etykieta może brzmieć jak zdanie. Zob. [Łączenie wartości](/pl/docs/sql-extensions/concatenate/).
- **Wiersz zamykający numerowanego klastra jest nazywany od klastra, który zamyka.** Mógł mieć nazwę stylu innego klastra, więc widok, który wyłączał style Begin i End jednego klastra, mógł zostawić niesparowane nawiasy klamrowe i zepsuć diagram. Wiersz bez klastra na środkowym poziomie `Cluster1`, `Cluster2` i dalszych jest teraz w klastrze powyżej, a dwa klastry na głębszym poziomie są obok siebie, a nie zagnieżdżone. Zob. [Grupowanie w klastry](/pl/docs/sql-extensions/clusters/).

## Wersja 1.0.1 (6 listopada 2026 r.)

**Zmienione**

- **Graf wiedzy podąża za diagramem.** Ustawienia **Uwzględniaj samodzielne węzły** i **Uwzględniaj krawędzie, które wskazują niezdefiniowane węzły** były przestrzegane przez rysunek i pomijane przez graf wiedzy,
  więc graf wiedzy widoku mógł wymieniać każdy węzeł projektu, podczas gdy jego diagram rysował tylko połączone. Oba używają teraz tej samej reguły: przy wyłączonych samodzielnych węzłach węzły, których nie dotyka żadna krawędź, są
  pomijane, podobnie jak klastry, które zostały puste; przy wyłączonym ustawieniu krawędzi pomijana jest krawędź, której koniec nie jest zdefiniowanym węzłem. Oba ustawienia są domyślnie włączone, więc nic się nie zmienia, chyba że je wyłączyłeś.
  Zob. [kartę Graf wiedzy](/pl/docs/knowledge-graph/).
- **Nazwy stylów są dopasowywane bez względu na wielkie litery i powtórzone spacje.** Zapytanie SQL, które budowało nazwę stylu z dodatkową spacją, na przykład nazwę stylu klastra kończącą się spacją, połączoną ze słowem Begin lub End
  przez maskę nazw, nie znajdowało stylu i klaster był tracony. Teraz jest znajdowany, tak jak w narzędziu Excel. Zob. [Style](/pl/docs/styles/).

## Wersja 1.0.0 (5 listopada 2026 r.)

Pierwsze wydanie, które nie jest wersją beta. Zawiera wszystko z wersji beta.

**Zmienione**

- **Przyciski na końcu wiersza reagują na każde kliknięcie.** Po usunięciu jednego wiersza następne kliknięcie w tym samym miejscu mogło trafić w uchwyt wypełniania siatki i tylko zaznaczyć komórkę. Naciśnięcie
  przycisku wiersza pozostaje teraz poza siatką. Dotyczy to przycisków przesuwania, dodawania i usuwania na kartach Dane, Style i SQL.
- **Dwukrotne kliknięcie instrukcji SQL otwiera ją.** Okno całej instrukcji otwiera się tak jak z ołówka, podobnie jak dwukrotne kliknięcie otwiera komórkę do edycji w arkuszu kalkulacyjnym. Zob.
  [Pisanie długiej instrukcji](/pl/docs/sql/#pisanie-długiej-instrukcji).
- **Ołówek w komórce jest z dala od uchwytu wypełniania**, więc kliknięcie go nie jest przechwytywane przez uchwyt, gdy komórka jest zaznaczona.

## Wersja 0.1.6, beta 7 (4 listopada 2026 r.)

**Nowe**

- **Aplikacja dla Maca jest podpisana i notaryzowana.** Ma podpis Apple Developer ID i została sprawdzona przez Apple, więc macOS otwiera ją bez kroków „Otwórz mimo to” z wcześniejszych wersji beta.
  Za pierwszym razem macOS pyta raz, czy chcesz otworzyć aplikację pobraną z internetu. Zob. [Pobieranie](/pl/download/#macos).
- **Symbole zastępcze `{view}` i `{project}`.** Wstawiają nazwę rysowanego widoku i nazwę projektu do etykiety lub podpowiedzi, do wartości w kolumnie **Atrybuty** lub w Formacie stylu albo do natywnego
  wiersza DOT, aby graf mógł mówić, co pokazuje, a każdy opublikowany widok miał własną nazwę. Są zastępowane w kodzie DOT i w grafie wiedzy. Zapytanie SQL przekazuje je dalej. Zob.
  [Symbole zastępcze](/pl/docs/placeholders/#widok-i-projekt).

**Zmienione**

- **Rysunek, który Graphviz mógł dokończyć tylko częściowo, jest pokazywany.** Gdy Graphviz zgłasza błąd, ale mimo to rysuje graf, jak może się zdarzyć przy prostokątnym prowadzeniu krawędzi, gdy zgubi krawędź, diagram pojawia się
  z czerwonym komunikatem zamiast niczego. Wszystko, co mówi Graphviz, w tym długi opis z **Szczegółowych komunikatów Graphviz**, jest wymienione w lewym panelu w sekcji **Komunikaty Graphviz**, na przewijanej liście.
  Zob. [kartę Diagram](/pl/docs/diagram/#rysowanie).
- **Pola Uwzględniaj podpowiedź mówią, gdzie pokazują się podpowiedzi.** Są zapisywane w kodzie DOT i w publikowanych plikach SVG, gdzie pokazuje je przeglądarka. Obraz na karcie Diagram jest obrazem i nie może ich pokazać,
  chyba że przetwarzanie końcowe SVG jest włączone. Zob. [Podpowiedzi](/pl/docs/diagram/#podpowiedzi).
- **Strona w centrum oprogramowania systemu Linux.** Gdy Graph Modeler zostanie zainstalowany z pliku `.deb`, jego strona pokazuje licencję (Proprietary), klasyfikację dla każdego wieku, opis i adresy internetowe. Okno, które
  otwiera się dla pobranego pliku `.deb` przed instalacją, może nadal pokazywać „Unknown License”, bo to okno czyta tylko podstawowe dane pakietu.

## Wersja 0.1.5, beta 6 (2 listopada 2026 r.)

**Nowe**

- **Powiększenie, które można wpisać.** Powiększenie diagramu to pole, które przyjmuje dowolny pełny procent od 5 do 800, z listą typowych wartości. Przyciski minus i plus robią większe kroki, gdy obraz rośnie, a trzy przyciski
  dopasowania (do okna, do jego szerokości, do jego wysokości) są obrazkami, a nie słowami na liście. Zob. [kartę Diagram](/pl/docs/diagram/#przyciski).
- **Linia podziału między danymi a grafem.** Przeciągnij linię między siatką a diagramem na karcie Dane, aby dać więcej miejsca jednemu z nich. Dwukrotne kliknięcie przywraca ją, a klawisze strzałek ją przesuwają. Jest zapisywana razem z projektem.
  Zob. [kartę Dane](/pl/docs/data/#podglad-grafu).
- **Szerokości kolumn są zapisywane.** Kolumna przeciągnięta do nowej szerokości zachowuje ją na kartach Dane, Style i SQL, gdy opuszczasz kartę oraz gdy zapisujesz i otwierasz projekt. **Resetuj szerokości** w menu kolumn je przywraca.
- **Kilka wierszy naraz.** **Dodaj wiersz powyżej** i **Dodaj wiersz poniżej** dodają tyle wierszy, ile wybrałeś.
- **Potwierdzenie użytku osobistego.** Wybranie bezpłatnego użytku osobistego w pierwszym pytaniu prowadzi do jeszcze jednego kroku, z polem do zaznaczenia. Zob. [Twoja licencja](/pl/docs/about/#twoja-licencja).
- **Graf wiedzy w dokumentacji.** Strona Projektanta stylów objaśnia Opis i Właściwości stylu, a strona Grafu wiedzy mówi, skąd pochodzi każda część pliku.
- **Opis dla centrum oprogramowania systemu Linux.** Plik `.deb` zawiera opis programu w formacie AppStream: jego licencję, klasyfikację dla każdego wieku i adresy internetowe. Okno, które otwiera się, gdy otworzysz pobrany
  plik `.deb` przed instalacją, może nadal pokazywać „Unknown License” i „No age rating information available”, bo to okno czyta tylko podstawowe dane pakietu.

**Zmienione**

- **Paski narzędzi stawiają najczęściej używane przyciski na początku.** Na karcie Dane elementy grafu są przed przyciskiem kolumn, a **Wyczyść dane** i robaczek są na samym końcu. Na każdej karcie z siatką przyciski kolumn
  i zawijania są tuż przed Pomocą. Na karcie Diagram najpierw jest powiększenie, potem typ grafu, silnik układu, kierunek, sposób prowadzenia krawędzi i kolejność rysowania.
- **Przycisk z podzielonym oknem** pokazuje lub ukrywa diagram obok danych, zamiast menu **Graph**.
- **Kup licencję** otwiera stronę Cennik, gdzie przycisk zakupu jest dobrze widoczny.

**Poprawione**

- Naciśnięcie Powiększ na diagramie dopasowanym do okna przeskakiwało do 105%, bez względu na dopasowanie. Teraz krok zaczyna się od powiększenia, które daje dopasowanie.
- Wiersz, którego pozycją jest `node` lub `edge`, oferował w kolumnie **Nazwa stylu** style słów kluczowych. Teraz oferuje style węzłów lub style krawędzi.

## Wersja 0.1.4, beta 5 (31 października 2026 r.)

**Nowe**

- **Twoja licencja.** Przy pierwszym uruchomieniu program pyta, czy wprowadzisz klucz licencji komercyjnej, czy będziesz go używać do celów osobistych i niekomercyjnych.
  Karta **O programie** pokazuje odpowiedź: dla kogo jest licencja, klucz z większą częścią ukrytą i kiedy był ostatnio sprawdzany. Klucz jest sprawdzany w Polar, gdy go wprowadzasz,
  i mniej więcej co 30 dni, a nieudana próba połączenia z Polar nigdy niczego nie zmienia. Nic nie jest wyłączane, z kluczem lub bez. Zob.
  [Twoja licencja](/pl/docs/about/#twoja-licencja) i [Politykę prywatności](/pl/privacy/), która teraz mówi, co wysyła sprawdzenie.
- **Sprawdź aktualizacje.** Przycisk na karcie O programie sprawdza, czy wydano nowszą wersję. Działa tylko wtedy, gdy go naciśniesz. Zob.
  [Aktualizacje](/pl/docs/about/#aktualizacje).

**Poprawione**

- Strona licencji w instalatorze dla systemu Windows pokazywała znak towarowy jako trzy dziwne znaki. Teraz pokazuje go poprawnie.

## Wersja 0.1.3, beta 4 (30 października 2026 r.)

**Nowe**

- **Otwieranie projektu przez upuszczenie pliku.** Przeciągnij plik projektu z menedżera plików i upuść go w dowolnym miejscu okna. Otwiera się tak jak przez **Otwórz**, po zwykłym
  pytaniu o niezapisane zmiany. Jeden plik naraz i tylko plik, którego nazwa kończy się na `.json`. Zob. [lewy panel](/pl/docs/left-pane/#projekt).
- **Podpisany instalator dla systemu Windows.** Instalator dla systemu Windows i program są podpisane certyfikatem wystawionym na Jeffreya Longa, więc podczas instalacji widać wydawcę.
  Windows może nadal ostrzegać za pierwszym razem, dopóki podpisany plik nie zostanie pobrany przez wystarczająco wiele osób. Wersja dla Maca nie jest jeszcze notaryzowana przez Apple; zob.
  [Pobieranie](/pl/download/#instalacja).

**Zmienione**

- **Plik, którego nie udało się otworzyć, jest liczony na wąskim pasku.** Czerwona liczba pod przyciskami obejmuje teraz komunikat o nim, więc odrzucony plik nie przechodzi niezauważony.

**Poprawione**

- Po otwarciu pliku, którego nie udało się odczytać, **Zapisz** nadal było ustawione na zapis do tego pliku. Teraz pyta o nazwę pliku, a plik, którego nie udało się odczytać, pozostaje nietknięty.

## Wersja 0.1.2, beta 3 (28 października 2026 r.)

**Nowe**

- **Lewy panel zwęża się do paska.** Na małym ekranie lub w oknie ułożonym obok innych przycisk u góry panelu albo Ctrl+B zwęża panel do kolumny jego przycisków, z
  kropką na Zapisz dla niezapisanych zmian i liczbą problemów. Naciśnij przycisk lub Ctrl+B ponownie, aby przywrócić panel. Aplikacja pamięta Twój wybór. Zob.
  [lewy panel](/pl/docs/left-pane/#zwezanie-panelu).

## Wersja 0.1.1, beta 2 (27 października 2026 r.)

**Nowe**

- **Ostrzeżenie, zanim stracisz pracę.** Zamknięcie okna przez Zakończ, przycisk zamykania lub Alt+F4, gdy projekt ma niezapisane zmiany, pyta teraz, czy
  **Zapisz i zamknij**, **Zamknij bez zapisywania** czy **Anuluj**. Jeśli anulujesz okno Zapisz jako, które otwiera Zapisz i zamknij, aplikacja pozostaje otwarta.
- **Jednostki.** Długości są pokazywane i wpisywane w calach lub milimetrach, jako ustawienie projektu i Twoja preferencja dla nowych projektów. Jednostka jest wybierana według Twojego regionu
  za pierwszym razem, a słowo jest pisane tak, jak pisze je Twój region. Pole Millimetres w projektancie zniknęło, bo jednostkę przechowuje teraz projekt. Zob.
  [Jednostki i pakowanie](/pl/docs/units-and-packing/#jednostki).
- **Pakowanie dla każdego układu poza patchwork.** Odstęp między oddzielnymi częściami grafu i tryb pakowania są ustawieniami całego grafu, ze wszystkimi czterema trybami pakowania
  (node, clust, graph i array) i opcjami pakowania w siatce. Odstęp jest wymieniany w Twojej jednostce i sięga do 2 cali lub 50 milimetrów. Zob.
  [Jednostki i pakowanie](/pl/docs/units-and-packing/#pakowanie).
- **Ikony przed słowami na przyciskach.** Przełącznik Węzeł, Krawędź i Klaster w projektancie ma mały obrazek każdego z nich, w kolorach kolumny Rodzaj na karcie Dane, podobnie jak
  przyciski, które zapisują, anulują, kopiują, wybierają plik, zaczynają od nowa i odpowiadają na komunikat o jednostkach. Słowa nadal tam są.
- **Wymagania systemowe** na stronie [Pobieranie](/pl/download/#wymagania-systemowe): komputer 64-bitowy i macOS 13 lub nowszy.

**Zmienione**

- **Obrazki portu końca i portu początku** są narysowane na nowo jako SVG, więc pozostają ostre na każdym ekranie: koło pośrodku ze strzałką, która dochodzi do jednego z jego punktów
  kompasu lub od niego wychodzi. Są wymienione zgodnie z ruchem wskazówek zegara od północy, a potem środek.
- **Tryb pakowania i odstęp** w stylu klastra dla układu osage używają Twojej jednostki, a tryb pakowania oferuje node i graph, a także clust i array.

**Poprawione**

- Tryby pakowania `node` i `graph` powodowały, że Graphviz zatrzymywał się z błędem składni, bo DOT rezerwuje te słowa dla siebie. Teraz są zapisywane w cudzysłowach.
- Styl przywrócony do projektanta w milimetrach jest przeliczany, więc jego wysokość i szerokość oznaczają ten sam rozmiar.

## Wersja 0.1.0, beta 1 (26 października 2026 r.)

Pierwsza wersja beta, dla systemów Windows, macOS i Linux. Zawiera karty Dane, Diagram, Graf wiedzy, DOT, Projektant, Style, SQL, SVG, Ustawienia i O programie, buduje wiersze SQL ze
skoroszytów Excel i LibreOffice, plików CSV i TSV, baz danych Access i baz danych SQLite oraz publikuje obrazy, grafy wiedzy i pliki DOT. Otwiera pliki wyeksportowane z
narzędzia Excel. Na stronie [Pobieranie](/pl/download/) jest opisane, na czym działa.
