---
description: "Karta Dane zawiera wiersze grafu: pozycje, relacje i klastry. Zobacz, jak program odczytuje wiersz oraz jak wpisywać, wklejać i stylizować wiersze."
---

# Karta Dane

Karta Dane zawiera wiersze grafu. Wiersz mówi, że coś istnieje, że dwie rzeczy są połączone albo że
klaster zaczyna się lub kończy.

Znaczenie wiersza zależy od tego, które komórki wypełnisz, a znacznik na początku wiersza pokazuje, jak program go odczytał.

<img class="shot shot-light" src="/shots/data-light.png" alt="Karta Dane z wierszami pozycji, relacji i klastrów">
<img class="shot shot-dark" src="/shots/data-dark.png" alt="Karta Dane w ciemnym motywie">

## Rodzaje wierszy

| Wypełniasz | Wiersz to | Znacznik |
| --- | --- | --- |
| Tylko **Pozycja** | Węzeł | Niebieska elipsa |
| **Pozycja** i **Pozycja powiązana** | Krawędź od pozycji do pozycji powiązanej | Pomarańczowa strzałka |
| Pozycja zakończona znakiem `{`, na przykład `cluster_Warehouse {` | Początek klastra | Turkusowa ramka z dwiema kropkami |
| Pozycja równa `}` | Koniec najbardziej wewnętrznego otwartego klastra | Turkusowa ramka z dwiema kropkami |
| Pozycja równa `node`, `edge` lub `graph` | Domyślne atrybuty dla wszystkiego, co jest po niej, w tym samym zakresie. [Mapowanie grafu](/pl/docs/mappings/#mapowanie-grafu) zapisuje wiersz `graph` za Ciebie | Szary romb |
| Pozycja równa `>` | Surowy kod DOT, zapisywany w wyniku dokładnie tak, jak wpisano go w polu **Etykieta** | Fioletowy trójkąt |

::: tip Puste znaczniki
Pusty czerwony znacznik, w kształcie swojego rodzaju, oznacza, że wiersz podaje nazwę stylu, który nie istnieje. Wiersz zamieniony w komentarz też ma
pusty znacznik i jest pomijany w grafie.
:::

### Kilka naraz

Jeden wiersz może zawierać kilka węzłów: `Packing, Shipping, Billing` w polu **Pozycja** tworzy trzy. Wiersz z listą w polu **Pozycja** albo
w obu polach **Pozycja** i **Pozycja powiązana** tworzy krawędź dla każdej pary, więc `a, b` do `c, d` daje cztery krawędzie.

### Klastry

Otwórz klaster wierszem, którego pozycja kończy się znakiem `{`, i zamknij go wierszem, którego pozycja to `}`. Wszystko pomiędzy nimi jest
w klastrze, a klastry można zagnieżdżać.

| Wiersz otwierający | Co otrzymujesz |
| --- | --- |
| Samo `{` | Graph Modeler sam nadaje klastrowi nazwę (`cluster_1`, `cluster_2` i tak dalej), a Graphviz rysuje wokół niego ramkę. |
| `cluster_Warehouse {` | Klaster z własną nazwą, gdy coś innego musi się do niego odwołać, na przykład atrybuty `lhead` i `ltail` krawędzi przy `compound=true`. |
| `Warehouse {` | Węzły są zgrupowane, ale bez ramki. |

::: warning Ramkę ma tylko nazwa zaczynająca się od cluster
Graphviz rysuje ramkę tylko wokół klastra, którego nazwa zaczyna się od `cluster`.
:::

Etykietę klastra wpisz w komórce **Etykieta** wiersza, który go otwiera, a jego kolory i inne formatowanie umieść w stylu wybranym w komórce
**Nazwa stylu**. Styl zawiera etykietę tylko wtedy, gdy ją formatuje, jak w `<<b>Name: {label}</b>>`, albo gdy każdy klaster, który go używa, ma tę samą etykietę.

Aby umieścić istniejące wiersze w klastrze, zaznacz je i naciśnij **Ujmij wiersze w klaster** (nawiasy klamrowe na pasku narzędzi). Program dodaje wiersz
z `{` nad nimi i wiersz z `}` pod nimi, jako jedną zmianę, którą wycofuje jedno Cofnij.

Jeśli zaznaczenie przecina klaster, czyli obejmuje `{` bez jego `}` albo odwrotnie, przycisk o tym informuje i nic nie robi.

## Kolumny

| Kolumna | Co się w niej wpisuje |
| --- | --- |
| **#** | Kliknij, aby zamienić wiersz w komentarz lub go przywrócić. |
| (znacznik) | Pokazuje rodzaj wiersza. Nie można w nim pisać. |
| **Pozycja** | Węzeł albo początek krawędzi. |
| **Etykieta** | Tekst rysowany na węźle lub krawędzi. Zostaw puste, aby użyć nazwy pozycji. |
| **Pozycja powiązana** | Koniec krawędzi. |
| **Nazwa stylu** | Styl używany przez wiersz. Lista zawiera style pasujące do wiersza: style węzłów dla węzła, style krawędzi dla krawędzi i tak dalej. Wiersz, którego **Pozycja** to `node` lub `edge`, ustawia wartości domyślne dla każdego węzła lub każdej krawędzi po nim, więc jego lista zawiera style węzłów lub style krawędzi. Wierszowi `graph` proponowane są style słów kluczowych. |
| **Atrybuty** | Atrybuty Graphviz tylko dla tego wiersza, na przykład `color=red penwidth=2`. Mają pierwszeństwo przed atrybutami stylu. Pokazywane czcionką kodu, w kolorze, w jednym wierszu. |
| **Właściwości** | Fakty o pozycji, które nie zmieniają rysunku, ale trafiają do grafu wiedzy, na przykład `owner="Finance" tier=1`. Ołówek otwiera małą tabelę do ich edycji. Czcionką kodu i w kolorze, tak jak **Atrybuty**. |

Dostępne są też kolumny **Etykieta początku**, **Etykieta zewnętrzna**, **Etykieta końca** i **Podpowiedź**, które nowy projekt ukrywa. Przycisk
kolumn na pasku narzędzi pokazuje lub ukrywa dowolną kolumnę, a wybór jest zapisywany w projekcie.

Etykieta stylu może używać `{label}`, `{xlabel}`, `{taillabel}` i `{headlabel}`, a w ich miejsce wstawiane są wartości wiersza.

## Edycja

<img class="shot shot-light" src="/shots/home-data-light.png" alt="Edycja wierszy na karcie Dane" style="max-width: 240px;">
<img class="shot shot-dark" src="/shots/home-data-dark.png" alt="Edycja wierszy na karcie Dane w ciemnym motywie" style="max-width: 240px;">

### Wpisywanie i wklejanie

- Pisz w komórce albo wklej wiersze skopiowane z Excela lub innej tabeli. Wiele komórek wkleja się naraz.
- Przeciągnij mały uchwyt w rogu zaznaczonej komórki, aby wypełnić komórki w dół.
- **Ctrl+F** znajduje tekst w komórkach, a **Ctrl+H** go zamienia, jako jedną zmianę, którą wycofuje jedno Cofnij. Zob. [Znajdź i zamień](/pl/docs/find-and-replace/).
- **Cofnij** i **Ponów** w lewym panelu przechodzą przez Twoje zmiany, także wklejenie lub wypełnienie.

### Wiersze

- Przyciski wierszy dodają wiersz powyżej lub poniżej, usuwają zaznaczone wiersze, zamieniają je w komentarz lub je przywracają i ujmują je w klaster.
- Gdy zaznaczysz kilka wierszy, **Dodaj wiersz powyżej** lub **Dodaj wiersz poniżej** dodaje tyle wierszy, ile zaznaczono, tak jak **Usuń wiersze** usuwa tyle samo.
- **Wyczyść dane** (kosz z liniami zamiatania) usuwa wszystkie wiersze i zachowuje style. Nowy projekt zaczyna się od kilku pustych wierszy do wpisywania.

### Szerokości kolumn

- Przeciągnij krawędź nagłówka kolumny, aby zmienić jej szerokość.
- Szerokości są zapisywane w projekcie, a każda z kart Dane, Style i SQL ma własne.
- **Resetuj szerokości** w menu przycisku kolumn przywraca kolumnom tej karty ich zwykłe szerokości.

## Podgląd grafu

Przycisk z podzielonym oknem na pasku narzędzi pokazuje diagram obok danych, więc widzisz, jak zmienia się podczas pisania. Naciśnij go ponownie, gdy chcesz mieć całą szerokość dla danych.

<img class="shot shot-light" src="/shots/data-graph-light.png" alt="Karta Dane z diagramem obok wierszy">
<img class="shot shot-dark" src="/shots/data-graph-dark.png" alt="Karta Dane z diagramem obok wierszy w ciemnym motywie">

### Diagram obok danych

- Ma wysokość wierszy, a duży diagram przewija się we własnym panelu.
- Diagram jest zawsze także na karcie [Diagram](/pl/docs/diagram/).
- Jest rysowany ponownie po każdej zmianie, dopóki jest widoczny. Ukrycie go zatrzymuje rysowanie, a ponowne pokazanie rysuje najnowszy stan.
- **Odśwież diagram**, okrągła strzałka obok podzielonego okna, rysuje go ponownie po zmianie spoza projektu, na przykład po edycji pliku obrazu w innym programie.

### Linia podziału

Linię między danymi a diagramem można przeciągnąć, aby dać więcej miejsca jednej lub drugiej stronie, co pomaga na małym ekranie. Jej położenie jest zapisywane w projekcie.

| Aby | Zrób tak |
| --- | --- |
| Przywrócić ją na zwykłe miejsce | Kliknij ją dwukrotnie albo zaznacz ją i naciśnij **Enter**. |
| Przesunąć ją | Zaznacz ją i naciśnij klawisz strzałki w lewo lub w prawo. |
| Przesunąć ją do granic | Zaznacz ją i naciśnij **Home** lub **End**. |

## Pasek narzędzi

Przyciski są w grupach pod podpisami, od lewej do prawej:

| Podpis | Przycisk | Działanie |
| --- | --- | --- |
| **Wiersze** | Przyciski wierszy | Dodają wiersz powyżej lub poniżej, usuwają, zamieniają w komentarz lub przywracają i ujmują w klaster. |
| **Diagram** | Podzielone okno | Pokazuje diagram obok danych lub go ukrywa. |
| | **Odśwież diagram** | Rysuje go ponownie po zmianie spoza projektu. |
| **Kolumny** | Przycisk kolumn | Pokazuje lub ukrywa kolumny i resetuje ich szerokości. |
| | Przycisk zawijania | Zawija tekst tam, gdzie kolumna może go zawijać. |
| **Narzędzia** | **Wyczyść dane** | Usuwa wszystkie wiersze i zachowuje style. |
| | Robak | Dodaje numer każdego wiersza do jego etykiety, aby znaleźć wiersz odpowiedzialny za coś dziwnego na obrazie. |

::: tip Najrzadziej używane przyciski są na końcu
**Wyczyść dane** jest na samym końcu, aby nie nacisnąć go przez pomyłkę.
:::
