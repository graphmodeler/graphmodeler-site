---
description: "Karta Diagram rysuje graf za pomocą Graphviz. Zmieniaj silnik układu, sposób prowadzenia krawędzi, kierunek i powiększenie, a obraz zostanie narysowany ponownie."
---

# Karta Diagram

Karta Diagram rysuje graf za pomocą Graphviz. Obraz jest rysowany ponownie, gdy zmieniasz dane lub style.

Przyciski nad nim zmieniają sposób, w jaki Graphviz rozmieszcza graf, więc możesz przełączać opcje, aż obraz będzie taki, jak chcesz.

::: info Wymagania
Ta karta potrzebuje Graphviz: dołączonego do programu albo [zainstalowanego](https://graphviz.org/download/). Zob.
[Dołączony Graphviz](/pl/docs/builtin-graphviz/) i [Bez Graphviz](#bez-graphviz).
:::

<img class="shot shot-light" src="/shots/diagram-light.png" alt="Karta Diagram z przyciskami układu, prowadzenia krawędzi, typu grafu, kierunku i kolejności rysowania">
<img class="shot shot-dark" src="/shots/diagram-dark.png" alt="Karta Diagram w ciemnym motywie">

Diagram może też być wyświetlany obok danych: przycisk z podzielonym oknem na karcie Dane pokazuje go tam lub ukrywa. W obu przypadkach nad obrazem
są te same przyciski; zob. [Karta Dane](/pl/docs/data/#podglad-grafu).

## Przyciski

Najedź wskaźnikiem na przycisk, aby przeczytać, co robi. Najczęściej używane są pierwsze, a te, które ustawia się raz i zostawia, są za nimi. Od lewej do prawej:

| Grupa | Opcje |
| --- | --- |
| **Powiększenie** | Powiększenie i przyciski dopasowania obrazu. Zob. [Powiększenie](#powiekszenie). |
| **Typ grafu** | Skierowany, ze strzałkami, albo nieskierowany, bez strzałek. |
| **Silnik układu** | Sposób, w jaki Graphviz rozmieszcza węzły: osiem silników, od **dot** do **patchwork**. Zob. [Silniki układu](#silniki-układu). |
| **Kierunek** | W którą stronę biegną poziomy: z góry na dół, od lewej do prawej, z dołu do góry lub od prawej do lewej. Używa go tylko silnik **dot**. |
| **Sposób prowadzenia krawędzi** | Jak biegną krawędzie: krzywe (`spline`), linie proste, łamane, łuki, kąty proste (`ortho`) albo brak krawędzi. |
| **Kolejność rysowania** | **Najpierw węzły** rysuje krawędzie nad węzłami, a **Najpierw krawędzie** rysuje je pod węzłami. |
| **Odstępy** | Otwiera małe okno, w którym powiększasz lub zmniejszasz odstępy między węzłami, patrząc na obraz. Zob. [Odstępy](#odstepy). |

W przypadku prowadzenia krawędzi, kierunku i kolejności rysowania ponowne naciśnięcie włączonego przycisku przywraca wybór samego Graphviz. Te same opcje
są na karcie **Ustawienia**, z obrazkiem używanej opcji obok każdej z nich.

::: warning ortho może zgubić krawędź
Prowadzenie krawędzi `ortho` może zgubić krawędź; Graphviz zgłasza wtedy błąd, ale mimo to rysuje graf. Obraz jest pokazywany z czerwonym
komunikatem nad nim, ponieważ może być niekompletny. Wybór innego prowadzenia krawędzi lub kierunku zwykle rozwiązuje problem.
:::

### Powiększenie

Pole pokazuje powiększenie w procentach.

| Element | Działanie |
| --- | --- |
| Pole | Wpisz dowolną liczbę całkowitą od 5 do 800 albo wybierz ją z listy. |
| Minus i plus | Przechodzą do następnej wartości: co 5% do 150%, co 25% do 400% i co 100% powyżej. |
| Trzy przyciski dopasowania | Dopasowują cały obraz do okna, do szerokości okna lub do jego wysokości. |

Gdy dopasowanie jest włączone, pole pokazuje wynikające z niego powiększenie, a przyciski minus i plus zaczynają od tej wartości.

Dopasowanie nigdy nie schodzi poniżej 5%. Bardzo szeroki lub wysoki graf jest pokazany w 5% i przewijasz go, więc obraz nie kurczy się do niczego i nie wygląda tak, jakby nic nie narysowano.

### Silniki układu

<img class="shot shot-light" src="/shots/diagram-light.png" alt="Przyciski karty Diagram, wśród nich silniki układu" style="max-width: 240px;">
<img class="shot shot-dark" src="/shots/diagram-dark.png" alt="Przyciski karty Diagram, wśród nich silniki układu, w ciemnym motywie" style="max-width: 240px;">

| Silnik | Jak rozmieszcza węzły |
| --- | --- |
| **dot** | W poziomach, co pasuje do przepływów i hierarchii. |
| **neato**, **fdp** | Modele sprężynowe, które przyciągają połączone węzły do siebie. |
| **sfdp** | Model sprężynowy dla dużych grafów. |
| **circo** | Na okręgu. |
| **twopi** | W pierścieniach wokół środka. |
| **osage** | Rozmieszcza klastry. |
| **patchwork** | Rysuje mapę prostokątną (treemap). |

### Kolejność rysowania

Wybierz **Najpierw krawędzie**, gdy w dużym grafie krawędzie przecinają się za węzłem. Pozostałe dwie kolejności Graphviz, wszerz i w głąb,
rzadko są potrzebne i znajdują się na karcie Ustawienia.

### Odstępy

Przycisk **Odstępy**, za kolejnością rysowania, otwiera małe okno pod rzędem przycisków. Zawiera te długości z grupy **Odstępy** na karcie
[Ustawienia](/pl/docs/settings/#odstepy), których używa silnik układu. Dla silnika **dot** są to odstęp między kolumnami, odstęp między wierszami i odstęp wokół rysunku.
Każda długość ma przycisk minus, pole, swoją jednostkę (cale albo mm) i przycisk plus.

<img class="shot shot-light" src="/shots/diagram-spacing-light.png" alt="Karta Diagram z otwartym oknem Odstępy: odstęp między kolumnami, odstęp między wierszami i odstęp wokół rysunku">
<img class="shot shot-dark" src="/shots/diagram-spacing-dark.png" alt="Karta Diagram z otwartym oknem Odstępy, w ciemnym motywie">

- Naciśnij minus lub plus, aby zmienić długość o krok. Krok to 0,1 cala albo 2 mm, a o połowę mniej dla odstępu wokół rysunku i odstępu między krawędziami a węzłami. Długość nigdy nie jest mniejsza niż 0.
- Klawisze strzałki w górę i w dół w polu działają tak samo. Możesz też wpisać długość. Puste pole zostawia długość Graphviz, a pierwszy krok zaczyna od długości, której używa Graphviz.
- Obraz jest rysowany ponownie po każdej zmianie i zostaje na widoku, więc widzisz wynik podczas zmian. Kilka kroków z rzędu kończy się jednym rysowaniem.
- **Użyj domyślnych wartości Graphviz** czyści wszystkie długości w oknie jako jedną zmianę, a **Cofnij** przywraca je od razu.
- Jeśli podczas otwartego okna wybierzesz inny silnik układu, zmienią się jego wiersze. Długość, która w obecnych ustawieniach nic nie robi, jest wyszarzona i podaje powód, tak jak na karcie Ustawienia.

**Ctrl+Shift+G** otwiera i zamyka okno wszędzie tam, gdzie widać diagram, także obok danych. Zamyka je też jego X, przycisk, **Esc** w jego wnętrzu oraz to, że diagram znika z widoku.

### W wąskim oknie

Rząd przycisków nie zmieściłby się w jednej linii, więc niektóre grupy zamieniają się w jeden przycisk każda: najpierw prowadzenie krawędzi, potem kierunek, a potem silniki układu.

- Przycisk pokazuje wybraną opcję z małą strzałką.
- Naciśnij go, aby zobaczyć wszystkie opcje z nazwami, i naciśnij jedną, aby ją wybrać. Działa tak samo jak przycisk.
- Gdy okno znów jest szerokie, rząd przycisków wraca.
- Powiększenie, typ grafu i kolejność rysowania pozostają bez zmian.

## Rysowanie

Obraz jest rysowany ponownie po każdej zmianie danych, stylów lub ustawień, dopóki jest widoczny. Zmiany wprowadzone w trakcie rysowania
czekają na jego koniec, a potem rysowana jest tylko najnowsza, więc duży graf, który rysuje się powoli, nie zostaje w tyle.

**Odśwież diagram**, obok przycisku z podzielonym oknem na karcie Dane, rysuje go ponownie po zmianie spoza projektu, na przykład po edycji
pliku obrazu w innym programie.

Obraz leży na szarym tle tak, jak narysował go Graphviz, bez niczego dodanego wokół.

### Jak pokazywany jest obraz

Obraz jest częścią strony programu, a nie grafiką, dlatego widać na nim [podpowiedzi](#podpowiedzi), a [kliknięcie](#klikanie-wezłow) może wybrać węzeł. Jest pokazywany z oczyszczonej kopii tego, co napisał Graphviz:

- Skrypty oraz style, które sięgają poza obraz, są usuwane.
- Łącze zostaje tylko wtedy, gdy prowadzi do strony internetowej lub adresu e-mail, a kliknięcie go otwiera je w przeglądarce.
- Obraz wewnątrz zostaje tylko wtedy, gdy program umieścił go tam jako dane, tak jak robi to dla plików obrazów Twojego projektu.
- Nic się nie zmienia w kodzie DOT, w publikowanych plikach ani w projekcie. Oczyszczanie dotyczy tylko tego, co jest na ekranie.
- Gdy włączone jest [przetwarzanie końcowe SVG](/pl/docs/svg/), diagram jest pokazywany jako strona utworzona przez reguły, we własnej ramce, aby ich skrypty mogły działać.

Pasek u dołu karty podaje, który Graphviz narysował obraz, chyba że wyłączono to na karcie [Ustawienia](/pl/docs/settings/#na-tym-komputerze).

Gdy rysowanie trwa dłużej niż sekundę, pasek podaje też, który silnik układu rysuje i od ilu sekund, oraz ma przycisk **Zatrzymaj**. Układ tysięcy węzłów może trwać minuty w niektórych silnikach. **Zatrzymaj** kończy rysowanie, pasek podaje **Rysowanie zatrzymane**, a poprzedni obraz zostaje, przyciemniony, aż następna zmiana narysuje nowy.

### Komunikaty Graphviz

- **Ostrzeżenia.** Jeśli Graphviz ma coś do powiedzenia o grafie, pojawia się to w lewym panelu w sekcji **Komunikaty Graphviz**.
- **Błędy z obrazem.** Gdy Graphviz zgłasza błąd, ale mimo to rysuje graf, obraz jest pokazywany z czerwonym komunikatem nad nim.
- **Błędy bez obrazu.** Jeśli Graphviz w ogóle nie może narysować grafu, komunikat o tym informuje i przytacza błąd.

W każdym przypadku pełne komunikaty są w lewym panelu. Gdy w grupie **Rozwiązywanie problemów** na karcie Ustawienia włączone są **Szczegółowe komunikaty Graphviz**, Graphviz
opisuje wszystko, co robi, co może oznaczać setki wierszy, więc lista się przewija.

## Klikanie węzłów

Po modelu można się poruszać, klikając. Gdy jego skrypt ma symbol zastępczy, który wybiera kliknięcie, kliknięcie węzła ustawia ten symbol zastępczy na nazwę węzła i uruchamia skrypt ponownie, więc diagram jest rysowany od klikniętego węzła. Na schemacie organizacyjnym kliknięcie przesuwa się w górę i w dół linii podległości, a w krajobrazie aplikacji przechodzi do aplikacji powyżej i poniżej klikniętej.

<img class="shot shot-light" src="/shots/diagram-explore-light.png" alt="Karta Diagram po kliknięciu pracownika schematu organizacyjnego: schemat jest narysowany od tej osoby, a przycisk Wstecz w grupie Przeglądaj jest włączony">
<img class="shot shot-dark" src="/shots/diagram-explore-dark.png" alt="Karta Diagram po kliknięciu pracownika schematu organizacyjnego, w ciemnym motywie">

- Węzeł, który można kliknąć, pokazuje wskaźnik, a gdy wskaźnik myszy jest na nim, delikatną poświatę. Jeśli model wybrał tylko niektóre style, węzły pozostałych stylów tego nie mają.
- Skrypt jest uruchamiany tak samo jak przez **Uruchom SQL**. Jeśli część wierszy wpisałeś sam, program najpierw pyta, tak jak przy **Uruchom SQL**, a **Cofnij** je przywraca. [Tryb prosty](/pl/docs/simple-mode/) nie pyta i oznacza projekt jako zmieniony, gdy wiersze różnią się od tych w pliku.
- **Wstecz** i **Naprzód**, w grupie **Przeglądaj** za powiększeniem, przechodzą do węzła klikniętego wcześniej i do następnego. Pokazują się tylko wtedy, gdy model ma symbol zastępczy wybierany kliknięciem.
- Wartość wpisana w lewym panelu albo inny projekt zaczyna ścieżkę od nowa.
- Kliknięcie, które nie znajduje wierszy, mówi o tym pod diagramem: **Brak wierszy dla** nazwy węzła.
- Kliknięcie w trakcie uruchomienia jest pomijane, tak samo jak kliknięcie węzła, od którego diagram jest już narysowany.
- Węzeł, który ma łącze, przechodzi do swojego łącza i nie jest wybierany.

Kliknięcie zmienia wartość symbolu zastępczego, tego samego, który pokazuje lewy panel, i nic więcej. Kod DOT i publikowane pliki są takie same, jakbyś wpisał wartość. Autor modelu ustawia to według strony [Symbole zastępcze](/pl/docs/placeholders/#niech-klikniecie-wybiera-wartosc).

::: info Tylko myszą
Węzła nie można jeszcze wybrać klawiaturą. Wpisz zamiast tego wartość w lewym panelu.
:::

## Podpowiedzi

Podpowiedź nadana węzłowi, krawędzi lub klastrowi jest zapisywana w kodzie DOT i w każdym publikowanym pliku SVG. Na tej karcie pojawia się, gdy wskaźnik
zatrzyma się na elemencie, więc możesz ją czytać podczas pracy. W opublikowanym pliku pojawia się po otwarciu go w przeglądarce.

- Pokazywane są tu tylko podpowiedzi, które ustawiłeś. Zwykła nazwa, którą przeglądarka pokazuje dla elementu bez podpowiedzi, na przykład `Baker Street--Bond Street` dla krawędzi, jest w opublikowanym pliku SVG, a nie na tej karcie.

Kolumna **Diagram** w tabeli [Etykiety i podpowiedzi](/pl/docs/settings/#etykiety-i-podpowiedzi) na karcie Ustawienia decyduje, czy podpowiedzi są zapisywane na rysunku.

## Bez Graphviz

Ta karta potrzebuje Graphviz: dołączonego do programu albo [zainstalowanego](https://graphviz.org/download/). Gdy go nie ma, karta o tym informuje:

| W komunikacie | Działanie |
| --- | --- |
| Łącze | Pobiera Graphviz. |
| Przycisk | Używa dołączonego Graphviz. Zob. [Dołączony Graphviz](/pl/docs/builtin-graphviz/). |
| Drugi przycisk | Sprawdza ponownie. |

Zamknij komunikat, jeśli nie chcesz go widzieć. Wszystko inne w aplikacji działa bez Graphviz, w tym karty Dane i
Style, graf wiedzy i kod źródłowy DOT.

## Zapisywanie obrazu

Diagram na ekranie nie jest plikiem. Aby go zapisać, użyj **Publikuj** w lewym panelu. Zob. [Pierwsze kroki](/pl/docs/getting-started/).
