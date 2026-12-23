---
description: "Projektant stylów tworzy style węzłów, krawędzi i klastrów Graphviz z menu z podglądem na żywo oraz przechowuje opis i właściwości stylu."
---

# Karta Projektant stylów

Styl to nazwa i format, a format to lista atrybutów Graphviz, takich jak `shape="box"` i `fillcolor="#e0f2f7"`.
Projektant stylów pozwala wybrać je z menu, na bieżąco pokazuje wynik i zapisuje format za Ciebie.

Zamiast tego możesz wpisać format na karcie Style, ale musisz znać nazwy atrybutów i przyjmowane przez nie wartości. Projektant stylów
przechowuje też **Opis** i **Właściwości** stylu, które nie zmieniają rysunku, ale trafiają razem ze stylem do
[grafu wiedzy](/pl/docs/knowledge-graph/).

<img class="shot shot-light" src="/shots/designer-light.png" alt="Projektant stylów podczas tworzenia stylu węzła, z podglądem i zapisywanym ciągiem formatu">
<img class="shot shot-dark" src="/shots/designer-dark.png" alt="Projektant stylów w ciemnym motywie">

## Korzystanie z Projektanta

1. Wybierz u góry, co projektujesz: **Węzeł**, **Krawędź** lub **Klaster**, każdy z małym obrazkiem tego, czym jest. Pokazywane są tylko opcje, które go dotyczą.
2. Wybierz wartości po lewej. Podgląd po prawej jest rysowany przez Graphviz po każdej zmianie, a **Ciąg formatu** pod
   nim pokazuje, co jest zapisywane.
3. Nadaj stylowi **Nazwę stylu**. **Opis** i **Właściwości** mówią, co styl oznacza, na potrzeby grafu wiedzy; zob.
   [Opis i właściwości](#opis-i-własciwosci).
4. Naciśnij **Zapisz w stylach**. Styl zostanie dodany na karcie Style albo zaktualizowany, jeśli styl o tej nazwie już tam jest. Wiersz z tym przyciskiem zostaje u dołu kolumny, więc jest widoczny, dokądkolwiek przewiniesz.

Zamknięcie programu, gdy projekt stylu nie jest zapisany w stylach, najpierw pyta.

Aby zmienić istniejący styl, kliknij jego komórkę **Format** na karcie Style i naciśnij ołówek, który pojawi się w komórce.
Projektant stylów otworzy się z wczytanym stylem, a **Zacznij od nowa** czyści wszystko.

::: info Atrybuty, których Projektant nie oferuje
Jeśli format zawiera atrybuty, których Projektant nie zna, pozostają one w ciągu formatu i są zapisywane z powrotem bez zmian. Możesz dodać
własne, wpisując je w ciągu formatu.
:::

## Co można ustawić

Opcje są pogrupowane, a te, które nie dotyczą tego, co projektujesz, są pomijane. Węzły i klastry mają grupy
**Schemat kolorów**, **Czcionka**, **Kształt**, **Rozmiar**, **Obraz**, **Etykieta**, **Wypełnij** i **Obramowanie**; krawędzie mają swoje odpowiedniki, na przykład groty strzałek.

<img class="shot shot-light" src="/shots/designer-light.png" alt="Opcje Projektanta stylów po lewej, obok podglądu" style="max-width: 240px;">
<img class="shot shot-dark" src="/shots/designer-dark.png" alt="Opcje Projektanta stylów po lewej, obok podglądu, w ciemnym motywie" style="max-width: 240px;">

| Element | Dostępne ustawienia | Wpływ na rysunek |
| --- | --- | --- |
| **Schemat kolorów** | Zestaw kolorów, na przykład jedna z palet ColorBrewer. | Nazwy kolorów na listach pochodzą z tego zestawu, więc diagram może używać palety wybranej jednym kliknięciem. |
| Dowolny kolor | Nazwa lub wartość szesnastkowa. Przycisk za polem pokazuje kolor i otwiera selektor. | Selektor zaczyna od koloru, którego użyłby Graphviz: czarnego albo jasnoszarego dla wypełnienia. |
| **Czcionka** | Czcionki zainstalowane na Twoim komputerze, każda z małym obrazkiem na liście. | Zob. [Czcionki](/pl/docs/fonts/), aby dowiedzieć się, jak są znajdowane i co zrobić po zainstalowaniu nowej. |
| **Kształt** | Każdy kształt, z małym obrazkiem na liście. | Obrys węzła. |
| **Wysokość** i **Szerokość** | Długość w jednostce projektu, calach lub milimetrach, ustawianej na karcie [Ustawienia](/pl/docs/settings/). | Zob. [Jednostki i pakowanie](/pl/docs/units-and-packing/#jednostki). |
| **Obraz** | Plik obrazu. | Zob. [Obrazy w węzłach](#obrazy-w-wezłach). |
| **Tekst etykiety** | Tekst z polami wyboru pod nim. | Pola wyboru decydują, czy tekst staje się częścią stylu, czy służy tylko do narysowania podglądu. |
| **Port końcowy** i **Port początkowy** | Okrąg dla węzła i strzałka w jednym z jego kierunków świata, zgodnie z ruchem wskazówek zegara od północy, a potem środek. | Miejsce, w którym krawędź dochodzi lub odchodzi. Wartość domyślna, `_`, pozostawia to Graphviz. |
| **Margines wewnętrzny**: **Miejsce w środku** | Przycisk minus i plus. **Standardowo** to wartość samego Graphviz, a każde naciśnięcie to jeden krok. | Więcej miejsca między tekstem węzła a jego krawędzią albo między węzłami klastra a jego krawędzią. Zapisywane jako atrybut `margin`. |
| **Pakowanie (układ osage)** | Oferowane dla klastra, gdy układem jest osage. | Zob. [Jednostki i pakowanie](/pl/docs/units-and-packing/#układ-osage-i-klastry). |
| **Położenie** | Przyciski z ikonami: najpierw położenie w pionie, potem w poziomie. | Miejsce etykiety, na przykład w klastrze. Ponowne naciśnięcie wybranego przycisku czyści wybór. |

::: tip Miejsce w środku jest oferowane tam, gdzie Graphviz go używa
Dotyczy to klastra w układach dot i fdp oraz węzła we wszystkich układach poza patchwork. **Margines wewnętrzny** jest na końcu listy.
:::

Jak opcja pokazuje, czy jest ustawiona:

- Lista, która nie jest ustawiona, pokazuje **(domyślne)**, a ustawiona opcja ma nazwę wytłuszczoną.
- Kolor, który nie jest ustawiony, wygląda jak pusta próbka z szarą ukośną linią.
- Szachownica oznacza brak koloru, na przykład `transparent`.

### Wiersz pod podglądem

Wiersz pod podglądem mówi, z jakimi ustawieniami go narysowano, słowami, których Graphviz używa w kodzie DOT: `layout=dot rankdir=LR
splines=ortho`. Węzeł jest rysowany samodzielnie, więc dla węzła pokazywany jest tylko układ, a wiersz informuje też, gdy układ nie potrafi rysować klastrów.

::: tip Jeśli styl nie wygląda tak, jak oczekujesz
Podgląd bierze układ, kierunek i prowadzenie krawędzi z ustawień projektu. Obraz może wyglądać zupełnie inaczej przy innym
układzie lub kierunku, więc najpierw sprawdź tam.
:::

Znaczenie każdego atrybutu opisano na [stronach Graphviz poświęconych atrybutom](https://graphviz.org/doc/info/attrs.html).

## Opis i właściwości

Styl mówi, jak coś wygląda, ale może też mówić, czym to jest. Pod podglądem, obok **Nazwy stylu**, są pola **Opis**
i **Właściwości**.

::: info Nie zmieniają żadnego rysunku
Oba trafiają do każdego [grafu wiedzy](/pl/docs/knowledge-graph/), który używa stylu, więc program lub narzędzie AI czytające plik dowiaduje się,
czym jest `Step`, bez oglądania obrazu.
:::

- **Opis** to zdanie o rodzaju rzeczy, którą reprezentuje styl, na przykład „Krok procesu” lub „Miejsce, w którym przechowywane są dane”. To także kolumna **Opis**
  na karcie [Style](/pl/docs/styles/).
- **Właściwości** to fakty, które dotyczą każdego węzła, każdej krawędzi lub każdego klastra w tym stylu: kto jest właścicielem tego rodzaju rzeczy, jak bardzo jest krytyczna, w jakim systemie działa. Pole pokazuje
  je jako pary `nazwa=wartość`, w kolorze, tak jak ciąg formatu.

### Edycja właściwości

Naciśnij **ołówek** obok pola, aby otworzyć okno **Właściwości stylu "Step"**, małą tabelę z wierszem dla każdej właściwości.

<img class="shot shot-light" src="/shots/properties-light.png" alt="Okno właściwości stylu z trzema właściwościami i sposobem odczytania każdej z nich">
<img class="shot shot-dark" src="/shots/properties-dark.png" alt="Okno właściwości stylu z trzema właściwościami i sposobem odczytania każdej z nich, w ciemnym motywie">

| Element | Działanie |
| --- | --- |
| **Nazwa** i **Wartość** | Właściwość i jej wartość dla tego stylu. |
| **Odczytywana jako** | Mówi, jak wartość zostanie zapisana w grafie wiedzy. |
| Przycisk plus | Dodaje wiersz. |
| Przycisk minus, na końcu wiersza | Usuwa ten wiersz. |
| **Zapisz** | Zachowuje zmiany w stylu. |
| **Anuluj** | Pozostawia styl bez zmian. |

### Jak odczytywana jest wartość

Sposób wpisania wartości decyduje o tym, jak zostanie odczytana:

| Wpisujesz | Odczytywana jako | W grafie wiedzy |
| --- | --- | --- |
| `"Fulfillment team"` | tekst | `"Fulfillment team"` |
| `3` | liczba | `3` |
| `true` | prawda/fałsz | `true` |
| `"3"` | tekst | `"3"` |

::: tip Cudzysłów oznacza tekst
Tekst ze spacjami wpisuje się w cudzysłowie. Liczba bez cudzysłowu jest liczbą, a `true` lub `false` bez cudzysłowu to wartość prawda/fałsz; te same słowa
w cudzysłowie są tekstem. Dlatego `criticality=3` pozwala programowi dodawać i porównywać, a `criticality="3"` nie.
:::

Opisany wyżej styl wygląda w grafie wiedzy tak:

```json
"Step": {
  "description": "A step in the process",
  "type": "node",
  "properties": { "owner": "Fulfillment team", "criticality": 3, "automated": true }
}
```

Naciśnij **Zapisz w stylach**, aby zapisać Opis i Właściwości razem z formatem.

Wiersz na karcie [Dane](/pl/docs/data/) może mieć własne właściwości w kolumnie **Właściwości**. Należą one do tego jednego węzła lub tej jednej krawędzi,
a właściwości stylu do każdej pozycji w tym stylu.

## Obrazy w węzłach

Węzeł może pokazywać obraz ustawiony w grupie **Obraz**. Wybierz plik albo podaj nazwę pliku, który znajduje się obok pliku projektu lub
w ścieżce obrazów ustawionej na karcie Ustawienia.

::: warning Obraz może wyglądać inaczej w SVG i PNG
Gdy węzeł jest większy niż jego obraz, sposób wypełnienia miejsca zależy od formatu wyniku. Wynika to z działania Graphviz, a nie aplikacji.

- W **SVG**, które pokazują Projektant stylów i karta Diagram, obraz zachowuje proporcje. Jest dopasowywany do swojej ramki, a nie
  rozciągany, i umieszczany w lewym górnym rogu.
- W **PNG, PDF** i innych formatach rysowanych obraz jest skalowany tak, aby wypełnić ramkę. Kwadratowy obraz w szerokim węźle jest
  rozciągany na jego szerokość, niezależnie od ustawienia skalowania obrazu, chyba że ustawiono skalowanie w obu kierunkach jednocześnie (`true`).

Dlatego graf, który wygląda dobrze na ekranie, może pokazać rozciągnięty obraz po opublikowaniu jako PNG. Aby obraz był taki sam w
każdym formacie, skaluj w obu kierunkach jednocześnie albo nadaj węzłowi kształt obrazu. W razie wątpliwości opublikuj PNG i go otwórz.
:::

### Jak zapisywana jest ścieżka obrazu

| Gdzie jest obraz | Co zawiera styl |
| --- | --- |
| W katalogu projektu lub w katalogu poniżej | Ścieżkę od katalogu projektu (`images/alarm.png`), więc możesz przekazać komuś plik projektu z katalogiem `images` obok, a obrazy zostaną znalezione. |
| Gdzie indziej | Nazwę pliku, a jego katalog jest dodawany do ścieżki obrazów. |
| Gdzie indziej, z zaznaczonym polem **Użyj ścieżki względnej** | Ścieżkę od katalogu projektu, z wyjściem w górę przez `..`, jeśli to konieczne. |

::: info Użyj ścieżki względnej wymaga zapisanego projektu
Ścieżka może być względna tylko wobec katalogu, więc pole jest nieaktywne, dopóki projekt nie zostanie zapisany.
:::

Gdy zapisujesz projekt po raz pierwszy lub w innym katalogu (**Zapisz jako**), obrazy wskazane w jego stylach, które leżą w tym katalogu,
otrzymują ścieżki względne. Ścieżka obrazów traci wtedy katalogi, które były w niej tylko dla nich.
