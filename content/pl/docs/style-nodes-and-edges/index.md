---
title: "Stylowanie węzłów i krawędzi w sposób wizualny"
description: "Wybieraj kształty, kolory, czcionki i groty strzałek z menu, obserwuj podgląd na żywo i zastosuj styl do każdego pasującego węzła lub krawędzi. Bez uczenia się nazw atrybutów Graphviz."
---

# Stylowanie węzłów i krawędzi w sposób wizualny

::: info Tłumaczenie
To tłumaczenie udostępniamy dla wygody. Wiążąca jest [wersja angielska](/docs/style-nodes-and-edges/).
:::

Graphviz potrafi narysować niemal każdy wygląd, ale wymaga znajomości nazw swoich atrybutów i wartości, jakie przyjmują: `shape="box"`, `style="rounded,filled"`, `fillcolor="#e0f2f7"`. W programie Graph Modeler budujesz wygląd
z menu. Podgląd na żywo pokazuje każdy wybór w trakcie, a wygląd zapisuje się jako **styl**, który stosujesz do wierszy po nazwie. Zmień styl później, a zmieni się każdy węzeł i każda krawędź, które go używają.

Ta strona przeprowadza przez tworzenie stylu, stosowanie go i zmienianie. Używa statusów mapy drogowej projektu: `Completed`, `On Schedule`, `Planned` i `Behind Schedule`, tak jak w [Zamianie bazy danych Access w diagram](/pl/docs/from-access/).

## Styl to nazwa i wygląd

Styl ma **nazwę**, na przykład `Completed`, i **format**, czyli listę atrybutów Graphviz, które tworzą wygląd. Wiersz danych mówi, jakiego stylu używa, w kolumnie **Nazwa stylu**, więc
wygląd stu węzłów ustawiasz, wpisując jedną nazwę sto razy albo wybierając ją raz z kolumny pliku.

Style tworzysz w **Projektancie stylów**. Nie musisz wpisywać formatu: Projektant stylów zapisuje go za Ciebie.

## Tworzenie stylu węzła

1. Otwórz kartę **Projektant stylów** i wybierz u góry **Węzeł**. Pokazane są tylko wybory, które dotyczą węzła.
2. Wybierz wartości po lewej. Wybierz **Kształt**, na przykład zaokrąglony prostokąt. Wybierz kolor w grupie **Wypełnij**, w razie potrzeby za pomocą selektora. Wybierz kolor **Obramowania** i **Czcionkę**. Podgląd po prawej jest rysowany przez Graphviz po każdej zmianie.
3. Obserwuj **Ciąg formatu** pod podglądem. Pokazuje, co jest zapisywane, na przykład `shape="box" style="rounded,filled" fillcolor="#c8e6c9"`. Możesz go przeczytać albo zignorować.
4. Nadaj stylowi **Nazwę stylu**: `Completed`.
5. Wpisz **Opis**, na przykład `Zdarzenie, które się zakończyło`. Nie zmienia rysunku, ale trafia do [grafu wiedzy](/pl/docs/knowledge-graph/), więc program lub narzędzie AI dowiaduje się, co znaczy `Completed`.
6. Naciśnij **Zapisz w stylach**. Styl zostanie dodany na karcie **Style** albo zaktualizowany, jeśli styl o tej nazwie już tam jest.

<img class="shot shot-light" src="/shots/designer-light.png" alt="Projektant stylów tworzący styl węzła, z podglądem i zapisywanym przez niego ciągiem formatu">
<img class="shot shot-dark" src="/shots/designer-dark.png" alt="Projektant stylów w ciemnym motywie">

Powtórz to dla `On Schedule`, `Planned` i `Behind Schedule`. Dla tego, który wymaga uwagi, `Behind Schedule`, wyróżnia się grubsze czerwone obramowanie i ciepłe wypełnienie. Oto ten styl: kształt prostokąta, różowe wypełnienie, czerwone obramowanie o szerokości trzech punktów i opis:

<img class="shot shot-light" src="/shots/designer-behind-light.png" alt="Projektant stylów z załadowanym stylem Behind Schedule: kształt prostokąta oraz kolory wypełnienia i obramowania po lewej, a podgląd, opis i ciąg formatu po prawej">
<img class="shot shot-dark" src="/shots/designer-behind-dark.png" alt="Projektant stylów w ciemnym motywie ze stylem Behind Schedule">

Ciąg formatu pod podglądem brzmi `shape=box fillcolor="#f4c7c3" color="#c0392b" penwidth=3 style=filled`.

## Stosowanie stylu do wierszy

Z powrotem na karcie **Dane** wiersz wskazuje styl w kolumnie **Nazwa stylu**. Jeśli wiersze pochodzą z arkusza kalkulacyjnego, pliku CSV lub bazy danych, kolumnę wypełnia karta [Mapowania](/pl/docs/mappings/) albo zapytanie [SQL](/pl/docs/sql/).
Tak czy inaczej każdy wiersz z napisem `Completed` przyjmuje wygląd, który stworzyłeś.

Wiersz, który nie wskazuje stylu, przyjmuje styl odpowiadający temu, czym jest wiersz: węzeł przyjmuje styl o nazwie `node`, a krawędź styl `edge`. Zmiana stylu `node` zmienia każdy węzeł, który nie ma własnego stylu.

## Tworzenie stylu krawędzi

Wybierz w Projektancie stylów **Krawędź**. Wybory są takie, jakie ma krawędź, na przykład jej kolor, czcionka i groty strzałek. Nadaj stylowi nazwę, na przykład `Dependency`, i **Zapisz w stylach**. Krawędzie wskazują swój styl w tej samej kolumnie **Nazwa stylu**.

## Zmiana wyglądu później

Aby zmienić istniejący styl, otwórz kartę **Style**, kliknij komórkę **Format** stylu i naciśnij ołówek, który pojawi się w komórce. Projektant stylów otworzy się z wczytanym stylem. Zmień go i **Zapisz w stylach**, a każdy wiersz, który go używa, się zmieni.
**Zacznij od nowa** czyści Projektant stylów dla nowego stylu.

Na tym polega sens stylów: wygląd całego diagramu ustala się w kilku miejscach, a zmianę robi się raz. Nazwa, która nie ma stylu, jest oznaczana na karcie Dane, więc literówka nie przejdzie niezauważona.

## Co jeszcze ustawia Projektant stylów

| Wybierasz | Co to robi |
| --- | --- |
| **Schemat kolorów** | Paleta, na przykład zestaw ColorBrewer, więc nazwy kolorów na listach czytają się z niej, a diagram używa jednej palety. |
| **Czcionka** | Dowolna czcionka zainstalowana na komputerze. Zob. [Czcionki](/pl/docs/fonts/). |
| **Kształt** i **Rozmiar** | Obrys węzła oraz jego wysokość i szerokość. |
| **Obraz** | Obraz wewnątrz węzła. |
| **Margines wewnętrzny** | Miejsce między tekstem węzła a jego krawędzią. |
| **Klaster** | Wygląd ramki grupującej węzły. Styl klastra potrzebuje stylu `Begin` i `End`. Zob. [Nazwy stylów klastrów](/pl/docs/styles/#nazwy-stylow-klastrow). |

Wszystkie wybory opisuje [karta Projektant stylów](/pl/docs/designer/).

## Właściwości: co styl oznacza

Styl mówi, jak coś wygląda, ale może też mówić, czym to jest. W Projektancie stylów obok **Nazwy stylu** są **Właściwości**: fakty towarzyszące każdemu węzłowi stylu, takie jak `owner="Delivery team"` lub `criticality=3`. Nie zmieniają niczego w obrazie, ale trafiają
do grafu wiedzy razem ze stylem. Zob. [Opis i właściwości](/pl/docs/designer/#opis-i-własciwosci).

## Gdy Projektant stylów nie oferuje atrybutu

Nadal możesz użyć dowolnego atrybutu Graphviz. Format może zawierać atrybuty, których Projektant stylów nie zna: pozostają w ciągu formatu tak, jak je wpisano, i są zapisywane z powrotem bez zmian. Możesz dodać własne, wpisując je w ciągu formatu.

## Kilka wyglądów z tych samych danych

Style współpracują z widokami. Widok to nazwany zestaw włączonych stylów, więc te same wiersze można narysować jako przegląd, bez drobnych szczegółów, i jako diagram szczegółowy. Zob. [Publikowanie wielu widoków grafu z jednego zbioru danych](/pl/docs/views-from-one-dataset/).

## Ograniczenia

- Podgląd bierze układ, kierunek i prowadzenie krawędzi z Ustawień projektu. Styl może wyglądać inaczej przy innym układzie lub kierunku.
- W SVG obraz wewnątrz węzła zachowuje proporcje, a w PNG i PDF jest skalowany tak, by wypełnił swoje pole. Zob. [Obrazy w węzłach](/pl/docs/designer/#obrazy-w-wezłach).
- Graph Modeler jest bezpłatny do użytku osobistego, edukacyjnego, badawczego oraz innych celów niekomercyjnych. Do pracy zob. [Ceny](/pl/pricing/).

## Dalej

- Przeczytaj, co robi każdy element: [karta Projektant stylów](/pl/docs/designer/) i [karta Style](/pl/docs/styles/).
- Wybierz układ całego obrazu: [karta Diagram](/pl/docs/diagram/).
- Zbuduj wiersze z własnych danych: [Graf z pliku CSV](/pl/docs/from-csv/), [Graf z arkusza Excel](/pl/docs/from-spreadsheet/), [Graf z bazy danych SQLite](/pl/docs/from-sqlite/) lub [Zamiana bazy danych Access w diagram](/pl/docs/from-access/).
