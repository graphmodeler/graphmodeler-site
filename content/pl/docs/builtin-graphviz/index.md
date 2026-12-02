---
title: "Graphviz dołączony do programu Graph Modeler"
description: "Program Graph Modeler zawiera kopię Graphviz, więc obrazy można rysować bez instalowania czegokolwiek. Co tworzy, czego nie robi i jak wybrać."
---

# Dołączony Graphviz

Graph Modeler rysuje obrazy za pomocą [Graphviz](https://graphviz.org/). Możesz zainstalować Graphviz samodzielnie, jak opisano na stronie
[Pobieranie](/pl/download/#zainstaluj-graphviz), albo użyć kopii dołączonej do programu: Graphviz skompilowanego do WebAssembly, który działa wewnątrz Graph Modeler.

Dzięki niemu komputer bez Graphviz od razu może rysować diagramy.

::: info Druga możliwość, nie zamiennik
Dołączony Graphviz tworzy mniej rodzajów plików i jest nieco mniej dokładny w przypadku tekstu, jak opisano na tej stronie.
:::

## Wybór

Gdy obraz jest potrzebny po raz pierwszy, a jest z czego wybierać, Graph Modeler pyta, który Graphviz ma rysować Twoje obrazy. Każda
opcja pokazuje numer wersji i to, co daje:

| Opcja | Co daje |
| --- | --- |
| **Graphviz dołączony do Graph Modeler** | Ten sam obraz na każdym komputerze, tylko obrazy SVG. |
| **Graphviz zainstalowany na tym komputerze** | Każdy format, także PNG i PDF. |
| **Nie rysuj obrazów** (gdy nic nie jest zainstalowane) | Wszystko poza obrazami działa bez żadnego Graphviz. |

<img class="shot shot-light" src="/shots/builtin-graphviz-question-light.png" alt="Pytanie: Który Graphviz ma rysować Twoje obrazy? Dołączony Graphviz 16.1.0 albo zainstalowany na tym komputerze, każdy z opisem tego, co daje">
<img class="shot shot-dark" src="/shots/builtin-graphviz-question-dark.png" alt="Pytanie w ciemnym motywie">

- Odpowiedź jest przechowywana na Twoim komputerze, nie w projekcie, i znajduje się na karcie **Ustawienia**, w grupie **Na tym komputerze**, z tymi samymi słowami.
- Zainstalowany przez Ciebie Graphviz nigdy nie jest przez to zmieniany ani usuwany.
- Gdy dostępne są oba, mały wiersz na pasku pod diagramem podaje, który z nich narysował obraz. Pole wyboru **Pokaż, który Graphviz narysował diagram** na karcie Ustawienia ukrywa ten wiersz.

<img class="shot shot-light" src="/shots/builtin-graphviz-settings-light.png" alt="Grupa Na tym komputerze na karcie Ustawienia: pole wyboru zaproszenia, pole wyboru wiersza, który podaje Graphviz, oraz wybór Graphviz">
<img class="shot shot-dark" src="/shots/builtin-graphviz-settings-dark.png" alt="Grupa Na tym komputerze w ciemnym motywie">

## Co tworzy

| | Dołączony | Zainstalowany |
|---|:---:|:---:|
| Obrazy SVG | <span role="img" aria-label="tak">✅</span> | <span role="img" aria-label="tak">✅</span> |
| Kod źródłowy DOT i JSON | <span role="img" aria-label="tak">✅</span> | <span role="img" aria-label="tak">✅</span> |
| PNG, PDF i pozostałe formaty obrazów | <span role="img" aria-label="nie">❌</span> | <span role="img" aria-label="tak">✅</span> |
| Wybór spośród własnych rendererów Graphviz (Cairo, GD) | <span role="img" aria-label="nie">❌</span> | <span role="img" aria-label="tak">✅</span> |

Gdy dołączony Graphviz nie potrafi utworzyć formatu wybranego dla **Publikuj**, format jest wyszarzony na karcie Ustawienia, a diagram jest pomijany
podczas publikowania, z podaniem powodu.

::: tip SVG wystarcza w wielu sytuacjach
Obrazy SVG otwierają się w przeglądarce i można je importować do programów pakietu Office i większości programów graficznych.
:::

## Czego nie robi

- **Nie zgłasza ostrzeżeń.** Graphviz wypisuje ostrzeżenie, gdy coś pomija, na przykład nieznany kolor lub obraz, którego nie może
  znaleźć, a lewy panel je wymienia. Dołączony Graphviz rysuje obraz i nic nie mówi, więc lista jest pusta. Błąd, który uniemożliwia narysowanie
  obrazu, na przykład pomyłka w kodzie DOT, nadal jest zgłaszany.
- **Nie ma szczegółowych komunikatów.** Pole **Szczegółowe komunikaty Graphviz** na karcie Ustawienia nic przy nim nie robi.
- **Mierzy tekst według tabel, a nie Twoich czcionek.** Szerokość etykiety decyduje o rozmiarze węzła, więc etykieta może ciasno wypełniać węzeł albo wychodzić poza jego krawędź.

W porównaniu z zainstalowanym Graphviz szerokość etykiety wyniosła:

| Tekst | Szerokość w porównaniu z zainstalowanym Graphviz |
| --- | --- |
| Alfabet łaciński | Średnio w granicach około 4% (najgorsza etykieta 8%) |
| Cyrylica | Węższa o 1% do 19% |
| Chiński i japoński | Węższa o 14% do 45% |

::: tip Etykieta, która się nie mieści
Ustawienie **Miejsce w środku** w [Projektancie stylów](/pl/docs/designer/) dodaje przestrzeń wokół tekstu i rozwiązuje ten problem.
:::

## Ten sam obraz wszędzie

Dołączony Graphviz nie odczytuje czcionek ani Graphviz zainstalowanego na komputerze, więc ten sam graf daje ten sam obraz w systemach Windows, macOS i Linux.

Każda kompilacja Graph Modeler jest sprawdzana przez narysowanie grafu testowego w każdym systemie i porównanie wyniku z oczekiwanym obrazem.

## Szybkość

Nie uruchamia osobnego programu dla każdego obrazu, więc mały graf jest rysowany od razu. Graf z 3000 węzłów zajął:

| Komputer | Dołączony Graphviz | Zainstalowany Graphviz |
| --- | --- | --- |
| Mały stary komputer (procesor Atom, 2 GB pamięci) z zainstalowanym Graphviz 2.42 | 7 sekund | 15 sekund |
| Laptop z 2010 roku (Core 2 Duo, 8 GB) | 3 sekundy | 6 sekund |

- Na tych starych komputerach mały graf może zostać narysowany o ułamek sekundy szybciej przez zainstalowany Graphviz, a dołączony potrzebuje około pół sekundy na pierwsze wczytanie.
- Od grafu z tysiącem węzłów dołączony jest równie szybki lub szybszy.
- Bardzo duży graf trwa tyle, ile trwa w samym Graphviz, i nie blokuje reszty programu.

## Licencje

Dołączony Graphviz to Graphviz 16.1.0 na licencji Eclipse Public License v2.0, skompilowany do WebAssembly przez pakiet
[@hpcc-js/wasm-graphviz](https://github.com/hpcc-systems/hpcc-js-wasm) (Apache License 2.0).

| Część | Licencja |
| --- | --- |
| Biblioteka XML Expat | MIT License |
| Środowisko uruchomieniowe Emscripten | MIT License |
| Biblioteka C musl | MIT License |
| Biblioteka C++ projektu LLVM | Apache License 2.0 with LLVM Exceptions |
| fzstd, którym pakiet go rozpakowuje | MIT License |

Są one wymienione na [stronie O programie](/pl/docs/about/), a pełne teksty znajdują się w katalogu `licenses`, instalowanym obok programu, razem z informacją, skąd pobrać kod źródłowy.
