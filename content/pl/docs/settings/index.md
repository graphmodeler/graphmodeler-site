---
description: "Karta Ustawienia zawiera wybory, które dotyczą całego projektu, takie jak układ, jednostki i to, co jest zapisywane w grafie. Są zapisywane razem z projektem."
---

# Karta Ustawienia

Ustawienia to wybory, które dotyczą całego projektu, na przykład sposób jego rozmieszczenia i to, co jest zapisywane w grafie. Są zapisywane
razem z projektem, z wyjątkiem kilku oznaczonych jako przechowywane na tym komputerze.

::: tip Te, które często zmieniasz, są też przyciskami
Ustawienia, które często przełączasz, na przykład silnik układu, są też przyciskami na karcie [Diagram](/pl/docs/diagram/).
:::

<img class="shot shot-light" src="/shots/settings-light.png" alt="Karta Ustawienia, w grupach">
<img class="shot shot-dark" src="/shots/settings-dark.png" alt="Karta Ustawienia w ciemnym motywie">

Gdy ustawienie ma obrazek, jak silnik układu, obok niego jest pokazywany obrazek używanej opcji.

## Język

Pierwsza grupa to język samego programu. Wybór jest zapisywany na tym komputerze, a nie w projekcie. Zob. [Języki](/pl/docs/languages/).

| Element | Co robi |
| --- | --- |
| Lista | Języki, które ma program: najpierw angielski, potem języki dostarczane z programem w kolejności alfabetycznej, a na końcu pliki, które dodasz. |
| Przycisk katalogu | Otwiera katalog na Twoje własne pliki językowe. |
| Okrężna strzałka | Wczytuje pliki ponownie. |

## Układ

| Ustawienie | Co robi |
| --- | --- |
| **Silnik układu** | Który silnik Graphviz rozmieszcza węzły. |
| **Typ grafu** | Skierowany (`->`) lub nieskierowany (`--`). |
| **Kierunek strzałek** | W którą stronę biegną poziomy. Używa go tylko silnik `dot`. |
| **Sposób prowadzenia krawędzi (splines)** | Jak są rysowane krawędzie, od krzywych przez kąty proste po brak krawędzi. |
| **Kolejność rysowania** | Czy najpierw są rysowane węzły, czy krawędzie, co decyduje, czy krawędź przechodzi nad węzłem, czy pod nim. |

## Opcje układu

Ta grupa nosi nazwę używanego układu, na przykład „Opcje układu dot”, i pokazuje tylko opcje, które ma ten układ.

| Układ | Opcje |
| --- | --- |
| **dot** | Krawędzie między klastrami, nowszy sposób wyznaczania poziomów, sposób przypisywania poziomów klastrom i kolejność krawędzi wychodzących z węzła lub do niego wchodzących. |
| **neato**, **fdp**, **sfdp** | Jak rozsuwane są nakładające się węzły, liczba wymiarów, a dla niektórych z nich tryb, model i wygładzanie. |
| Każdy układ poza **patchwork** | **Odstęp między oddzielnymi częściami**, **Tryb pakowania** i **Opcje pakowania w siatce**, które mówią, jak dopasowywane są do siebie części grafu, które nie są połączone. Zob. [Jednostki i pakowanie](/pl/docs/units-and-packing/#pakowanie). |

## Odstępy

Ile miejsca jest między węzłami i wokół rysunku, podane jako długość w jednostce projektu. Puste pole zostawia długość Graphviz, a obrazek obok każdego pola pokazuje, jaki odstęp ono ustawia.
Długość jest pokazywana tylko dla układów, które jej używają.

<img class="shot shot-light" src="/shots/settings-spacing-light.png" alt="Grupa Odstępy na karcie Ustawienia: odstęp między kolumnami, odstęp między wierszami i odstęp wokół rysunku, każdy z obrazkiem odstępu">
<img class="shot shot-dark" src="/shots/settings-spacing-dark.png" alt="Grupa Odstępy na karcie Ustawienia w ciemnym motywie">

| Ustawienie | Układy | Co robi |
| --- | --- | --- |
| **Odstęp między kolumnami** | **dot** | Odstęp z boku na bok między węzłami. |
| **Odstęp między wierszami** | **dot** | Odstęp od góry do dołu między węzłami. |
| **Odstęp między pierścieniami** | **twopi** | Odstęp od jednego pierścienia węzłów do następnego. |
| **Najmniejszy odstęp między węzłami** | **circo**, **fdp**, **sfdp**, **neato** | Najmniejszy odstęp między węzłami. W układach sprężynowych działa tylko wtedy, gdy ustawienie nakładania rozsuwa nakładające się węzły. |
| **Najmniejszy odstęp między krawędziami a węzłami** | **neato**, **sfdp** | Najmniejszy odstęp między krawędzią a węzłami, które mija. Działa tylko wtedy, gdy krawędzie są prowadzone wokół węzłów. |
| **Długość krawędzi (w przybliżeniu)** | **fdp** | Mniej więcej, jak długie są krawędzie. Wynik jest tylko w przybliżeniu taki i nie może być mniejszy, niż pozwalają węzły. |
| **Odstęp wokół rysunku** | Każdy układ | Miejsce zostawione wokół rysunku z każdej strony. |

Pole jest wyszarzone, z powodem obok, gdy najpierw trzeba zmienić inne ustawienie, na przykład **Nakładanie** dla najmniejszego odstępu między węzłami albo prowadzenie krawędzi wokół węzłów dla odstępu między krawędziami a węzłami.

Kolumny i wiersze są nazwane według tego, gdzie są na ekranie, więc zachowują znaczenie, gdy zmienia się kierunek poziomów.
Te same długości można zmieniać krok po kroku na karcie [Diagram](/pl/docs/diagram/#odstepy), gdy obraz jest widoczny.

## Jednostki

| Ustawienie | Co robi |
| --- | --- |
| **Jednostki tego projektu** | Cale lub milimetry, dla list i pól, które przyjmują długość. Zapisywane w pliku projektu. |
| **Jednostki dla nowych projektów** | Jednostka, od której zaczyna nowy projekt. Przechowywana na tym komputerze, a nie w projekcie, i za pierwszym razem wybierana według Twojego regionu. |

Zob. [Jednostki i pakowanie](/pl/docs/units-and-packing/#jednostki), aby dowiedzieć się, co się zmienia, gdy zmienia się jednostka, i co się dzieje, gdy plik używa innych jednostek niż Twoje.

## Na tym komputerze

Te ustawienia są przechowywane na tym komputerze, a nie w projekcie.

| Ustawienie | Co robi |
| --- | --- |
| **Pokazuj zaproszenie w pustym projekcie** | Pokazuje kartę z napisem „Zaczynasz od arkusza kalkulacyjnego?” na karcie Dane pustego projektu. Jest zaznaczone, dopóki nie zamkniesz tej karty lub nie zapiszesz pierwszego mapowania; zaznacz je ponownie, aby karta wróciła. Zob. [Karta Mapowania](/pl/docs/mappings/#pierwszy-projekt). |
| **Graphviz** | Który Graphviz rysuje obrazy: dołączony do programu albo zainstalowany na Twoim komputerze, każdy pokazany z numerem wersji. Gdy żaden Graphviz nie jest zainstalowany, drugą możliwością jest nierysowanie obrazów. Zob. [Dołączony Graphviz](/pl/docs/builtin-graphviz/). |
| **Pokaż, który Graphviz narysował diagram** | Umieszcza mały wiersz na pasku pod diagramem albo go usuwa. |

## Nazwy stylów klastrów

Słowa dodawane do nazwy klastra, aby utworzyć nazwy jego stylów otwierającego i zamykającego: na początku `Begin` i `End`, oraz format, który
je łączy, `{name} {affix}`. Zob. [Style](/pl/docs/styles/#nazwy-stylow-klastrow).

## Stylizacja

| Ustawienie | Co robi |
| --- | --- |
| **Stosuj style** | Używa formatu stylu każdego wiersza. Wyłącz, aby zobaczyć graf bez stylów. |
| **Stosuj atrybuty** | Używa kolumny **Atrybuty** wierszy. |
| **Dodaj ścieżkę do obrazów** i **Ścieżka do obrazów** | Gdzie szukać obrazów, które wskazuje styl, oprócz katalogu projektu. |
| **Przezroczyste tło** | Graf bez koloru tła. |
| **Obróć o 90 stopni** | Rysuje graf obrócony na bok. |
| **Dodatkowe opcje grafu** | Surowy kod DOT dodawany do grafu, na przykład `bgcolor=lightgrey;`. |

## Etykiety i podpowiedzi

Jedna tabela mówi, które etykiety i podpowiedzi są zapisywane i gdzie. Ma wiersz dla każdego ich rodzaju w węźle, krawędzi i klastrze.

| Kolumna | Co robi |
| --- | --- |
| **Diagram** | Zapisuje ją na rysunku, w kodzie [DOT](/pl/docs/dot/) i w publikowanych obrazach. |
| **Graf wiedzy** | Zapisuje ją w [Grafie wiedzy](/pl/docs/knowledge-graph/). Przycisk [Uwzględnij](/pl/docs/knowledge-graph/#pomijanie-etykiet-i-podpowiedzi) na tej karcie zmienia te same pola. |
| **Gdy puste na diagramie** | Co dostaje rysunek, gdy w wierszu nic nie wpisano. |

- Pusta etykieta węzła lub krawędzi może **pokaż nazwę** albo **nie pokazuj nic**. Dla pustej etykiety klastra można wybrać **użyj domyślnej** albo **nie pokazuj nic**, a dla pustej podpowiedzi **pomiń** albo **użyj pustej podpowiedzi**.
- Nowy projekt uwzględnia etykietę zewnętrzną węzłów; zapisany projekt zachowuje własny wybór.
- Podpowiedź jest zapisywana w kodzie DOT i w każdym publikowanym pliku SVG. Pokazuje ją karta Diagram, a w opublikowanym pliku SVG przeglądarka, gdy wskaźnik zatrzyma się na elemencie. Zob. [Podpowiedzi](/pl/docs/diagram/#podpowiedzi).

## Węzły i Krawędzie

| Ustawienie | Co robi |
| --- | --- |
| **Uwzględniaj samodzielne węzły** | Zachowuje węzły, których nie dotyka żadna krawędź. |
| **Uwzględniaj krawędzie, które wskazują niezdefiniowane węzły** | Po wyłączeniu pomija krawędź, która wskazuje pozycję bez własnego wiersza. |
| **Uwzględniaj porty** | Zachowuje port zapisany po nazwie pozycji, który mówi, w którym miejscu węzła kończy się krawędź. |
| **Stosuj zasady "strict"** | Usuwa zduplikowane krawędzie. |
| **Skupiaj krawędzie** | Scala krawędzie, które mają wspólną trasę. |
| **Wymuś umieszczenie xlabel** | Sprawia, że etykiety zewnętrzne są rysowane. |

## Publikowanie

| Ustawienie | Co robi |
| --- | --- |
| **Format** | Format obrazu, który zapisuje publikowanie. Lista zawiera to, co potrafi zapisać Twój Graphviz. |
| **Układ Grafu wiedzy** | Zwarty albo z wcięciem o dwie lub cztery spacje. |
| **Szablon nazwy pliku** | Jak składana jest nazwa pliku: z nazwy pliku oraz widoku, daty, godziny, licznika i innych części. |
| **Pomiń nazwę widoku, gdy jest tylko jeden widok** | Przy jednym widoku nie ma czego odróżniać, więc nazwa pliku obywa się bez niego. |
| **Styl nazwy pliku** | Spacje zachowane albo zamienione na podkreślenia lub łączniki, albo nazwa zapisana w stylu camelCase, PascalCase lub jako fragment adresu internetowego (slug). |
| **Cyfry w liczniku** | Ile cyfr ma numerowana nazwa pliku. |

[Publikowanie](/pl/docs/publishing/) objaśnia, jak szablon, styl i licznik tworzą nazwę pliku.

::: tip Publikowanie, zaawansowane
Ta grupa zawiera renderer Graphviz. Domyślny jest wybór samego Graphviz, który jest najlepszy, chyba że wiesz, że potrzebujesz innego.
:::

## Rozwiązywanie problemów

**Szczegółowe komunikaty Graphviz** proszą Graphviz o opisywanie tego, co robi, a jego komunikaty pokazują się w lewym panelu. Służy to do ustalenia, dlaczego
układ coś zrobił, i nie jest zapisywane w projekcie.
