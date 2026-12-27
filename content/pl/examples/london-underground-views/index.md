---
# A DRAFT: it is left out of the finished site until this line says false (or is removed). Look at it with `npm run dev`.
draft: false
title: "Metro londyńskie: diagram dla każdej linii"
tagline: "Jeden zbiór danych, diagram dla każdej linii metra."
description: "Model londyńskiego metra narysowany jako diagram dla każdej linii albo dla kilku linii razem, z jednego skoroszytu, z jego grafem wiedzy."
thumbnail: /examples/london-underground-views/thumbnail.webp
order: 2
facts:
  - "17 widoków"
  - "377 stacji"
  - "503 połączenia"
  - "układ dot, od lewej do prawej"
---

# Metro londyńskie: diagram dla każdej linii

<ExampleFacts />

To model **londyńskiego metra** (London Underground) wraz z DLR, linią Elizabeth i tramwajami London Trams: 377 stacji i 503 połączenia na 14 liniach. Stacje są pogrupowane według obszaru kodu pocztowego, jednostki samorządu (local authority) i okręgu wyborczego (ward). Każda linia ma własny kolor, a każda stacja kształt odpowiadający jej roli. Ten sam skoroszyt rysuje jedną linię, kilka linii razem albo całą mapę.

<ExampleDiagram image="/examples/london-underground-views/jubilee.svg" interactive="/examples/london-underground-views/jubilee-interactive.svg" alt="Linia Jubilee od Stanmore do Stratford: koła dla stacji przesiadkowych, zaokrąglone ramki dla pozostałych stacji, wewnątrz ramek obszaru kodu pocztowego, jednostki samorządu i okręgu wyborczego" caption="Widok Jubilee. Otwiera się w nowej karcie, gdzie można go powiększać i wskazywać elementy." />

<ExampleDiagram image="/examples/london-underground-views/central-and-dlr.svg" interactive="/examples/london-underground-views/central-and-dlr-interactive.svg" alt="Linia Central na czerwono i Docklands Light Railway na morsko, narysowane razem, z przesiadkami między nimi" caption="Linia Central i DLR razem, we własnym widoku." />

<ExampleDiagram image="/examples/london-underground-views/london-underground-all.svg" interactive="/examples/london-underground-views/london-underground-all-interactive.svg" alt="Wszystkie 14 linii narysowane razem, z każdą stacją wewnątrz ramek jej obszaru kodu pocztowego, jednostki samorządu i okręgu wyborczego" caption="Cała mapa, ze wszystkimi stacjami i liniami." />

## Co oznaczają kształty

| Kształt | Rola stacji |
| --- | --- |
| Podwójne koło | **Major Interchange** (duża stacja przesiadkowa): łączy co najmniej cztery połączenia kolejowe |
| Koło | **Interchange** (stacja przesiadkowa): łączy różne linie lub połączenia kolejowe |
| Pomarańczowy romb | **Junction** (rozgałęzienie): jedna linia dzieli się na odnogi |
| Ciemna ramka | **Terminus** (stacja końcowa): koniec linii lub odnogi |
| Niebieska ramka | **Shared Line Station** (stacja wspólna): kilka linii na tej samej trasie |
| Biała ramka | **Intermediate Station** (stacja pośrednia): zwykły przystanek na jednej linii |

Każda stacja ma jedną rolę: pierwszą, która do niej pasuje, w tej kolejności. Strzałka na połączeniu oznacza, że pociągi jeżdżą tylko w jedną stronę.

## Trzy sposoby budowy

Plik do pobrania zawiera trzy projekty, które czytają ten sam skoroszyt i tworzą te same stacje, połączenia, podpowiedzi i właściwości, więc można porównać te podejścia.

| Projekt | Jak wybiera się linię | Jak jest zbudowany | Wymaga |
| --- | --- | --- | --- |
| `london-underground-using-views.json` | Z widoków w lewym panelu | SQL napisany ręcznie | 1.1.0 lub nowszej |
| `london-underground-using-query-parameters.json` | Z listy w lewym panelu: jedna linia, kilka linii lub (All) | [Mapowania](/pl/docs/mappings/) | 1.10.0 lub nowszej |
| `london-underground-using-clicks.json` | Kliknięciem linii w legendzie na diagramie | [Mapowania](/pl/docs/mappings/) | 1.10.0 lub nowszej |

## Skąd pochodzą dane

Pierwotne listy zostały zebrane ręcznie z publicznie dostępnych informacji 25 listopada 2024 r. 24 grudnia 2026 r. zostały sprawdzone i rozszerzone o dane Transport for London, Office for National Statistics i z pozostałych źródeł poniżej. Dane mogą nie być już aktualne, więc najnowsze informacje sprawdź w źródłach (po angielsku). Witryny nie są powiązane z tym przykładem i go nie firmują.

| Źródło | Temat |
| --- | --- |
| Transport for London (TfL) | [Stations, stops &amp; piers](https://tfl.gov.uk/travel-information/stations-stops-and-piers/) |
| Transport for London (TfL) | [Tube map](https://content.tfl.gov.uk/standard-tube-map.pdf) |
| Transport for London (TfL) | [Trasy, nazwy stacji, współrzędne, strefy taryfowe i rozkłady](https://api.tfl.gov.uk/) |
| Transport for London (TfL) | [Oficjalne kolory linii](https://content.tfl.gov.uk/tfl-colour-standard.pdf) |
| Transport for London (TfL) | [Przejścia piesze między stacjami](https://foi.tfl.gov.uk/FOI-2034-2223/Appendices.pdf) |
| Office for National Statistics | [Granice okręgów wyborczych i jednostek samorządu](https://geoportal.statistics.gov.uk/) |
| postcodes.io | [Sprawdzenie kodów pocztowych](https://postcodes.io/) |
| Mapping London | [The Tube Map](https://mappinglondon.co.uk/2015/the-tube-map/) |
| dannycox.me.uk | [Stations by line](https://tubephotos.dannycox.me.uk/stationsbyline.html) |
| dannycox.me.uk | [Station List](https://tubephotos.dannycox.me.uk/alphabeticalStationList.html) |
| doogal.co.uk | [London Stations](https://www.doogal.co.uk/london_stations/) |
| doogal.co.uk | [UK Postcodes](https://www.doogal.co.uk/UKPostcodes/) |
| Wikipedia | [List of London Underground stations](https://en.wikipedia.org/wiki/List_of_London_Underground_stations) |
| Wikipedia | [London Underground](https://en.wikipedia.org/wiki/London_Underground) |
| Wikipedia | [Elizabeth line](https://en.wikipedia.org/wiki/Elizabeth_line) |
| Wikipedia | [Docklands Light Railway](https://en.wikipedia.org/wiki/Docklands_Light_Railway) |
| Wikipedia | [List of Docklands Light Railway stations](https://en.wikipedia.org/wiki/List_of_Docklands_Light_Railway_stations) |
| Wikipedia | [Tramlink](https://en.wikipedia.org/wiki/Tramlink) |

Powered by TfL Open Data. Source: Office for National Statistics licensed under the [Open Government Licence v.3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Contains OS data © Crown copyright and database right 2026. Contains Royal Mail data © Royal Mail copyright and database right 2026. Niektóre informacje pochodzą z Wikipedii i są dostępne na licencji [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Najważniejsze cechy

- **Widoki.** Widok to nazwany zestaw włączonych stylów. Każda linia ma styl, więc widok Jubilee włącza styl linii Jubilee i pomija resztę, a Central and DLR włącza dwa. Zob. [Style](/pl/docs/styles/).

  <img class="shot shot-light" src="/shots/styles-views-light.png" alt="Karta Style: wiersz dla każdej linii metra, z obrazkiem jej kolorowej linii, i kolumna dla każdego widoku ze znacznikiem tam, gdzie widok używa danej linii">
  <img class="shot shot-dark" src="/shots/styles-views-dark.png" alt="Karta Style w ciemnym motywie: wiersz dla każdej linii metra, z obrazkiem jej kolorowej linii, i kolumna dla każdego widoku ze znacznikiem tam, gdzie widok używa danej linii">

  *Karta Style: każdy styl to wiersz, a każdy widok to kolumna. Znaczniki tworzą przekątną, bo widok każdej linii używa tej linii.*
- **Wybór linii z listy.** W projekcie `london-underground-using-query-parameters.json` symbol zastępczy `{tubelines}` wskazuje listę linii metra odczytaną ze skoroszytu, a [lewy panel](/pl/docs/left-pane/) pokazuje ją jako listę, na której można zaznaczyć jedną linię, kilka linii lub (All). Wybór jest zapisywany jako lista rozdzielona przecinkami, na przykład `DLR,Bakerloo`, którą mapowania krawędzi czytają warunkiem „jest jednym z”. Zob. [Wybór z listy](/pl/docs/placeholders/#wybor-z-listy).
- **Kliknięcie linii w legendzie.** W projekcie `london-underground-using-clicks.json` diagram ma legendę z węzłem dla każdej linii. Kliknięcie węzła uruchamia skrypt ponownie i rysuje tę linię, a wybrana linia dostaje podwójną ramkę. Zob. [Niech kliknięcie wybiera wartość](/pl/docs/placeholders/#niech-klikniecie-wybiera-wartosc).
- **Tytuł dla każdego widoku.** W projekcie z widokami symbol zastępczy `{view}` umieszcza na każdym diagramie nazwę rysowanego widoku. Zob. [Symbole zastępcze](/pl/docs/placeholders/#widok-i-projekt).
- **Klastry.** Stacje są pogrupowane według obszaru kodu pocztowego, jednostki samorządu i okręgu wyborczego, w ramkach wewnątrz ramek. Zob. [Grupowanie wierszy w klastry](/pl/docs/sql-extensions/clusters/).
- **Budowa krok po kroku.** Trzy zapytania SQL tworzą pełny model w projekcie z widokami: jedno dla połączeń, jedno dla stacji i jedno dla tytułu. Skrypt zawiera też ich prostsze wersje, oznaczone od Filter 1 do Filter 7, które budują model od samych połączeń do gotowego diagramu. Zob. [kartę SQL](/pl/docs/sql/).
- **Odcinki jednokierunkowe.** Projekty z mapowaniami mają jedno mapowanie krawędzi dla odcinków dwukierunkowych i drugie dla jednokierunkowych, które dodaje strzałkę.
- **Podpowiedzi.** Podpowiedzi z informacjami ułatwiają odkrywanie grafu. Podpowiedź stacji Hounslow Central brzmi:

  ```text
  Hounslow Central Intermediate Station

  Hounslow Central
  Hounslow
  Twickenham
  TW3 1JG

  Latitude: 51.471295
  Longitude: -0.366578
  ```

  - **Stacje** pokazują nazwę i rolę, a potem okręg wyborczy, jednostkę samorządu, obszar kodu pocztowego, kod pocztowy, szerokość i długość geograficzną.
  - **Połączenia** pokazują linię, obie stacje, odległość i czas przejazdu, na przykład `Jubilee: Canary Wharf to North Greenwich, 1.6 (km), 2 (min)`.
  - **Klastry** pokazują nazwę obszaru.

  Zatrzymaj wskaźnik na stacji, połączeniu lub obszarze na karcie **Diagram**, aby przeczytać jej podpowiedź. Są też w opublikowanym pliku: wybierz `svg` jako **Format** w [Ustawieniach](/pl/docs/settings/#publikowanie), zanim naciśniesz **Publikuj** w lewym panelu, i otwórz plik w przeglądarce.

  > [!NOTE] Dlaczego podpowiedzi mają znaczenie
  > Duże diagramy sieci mogą być wizualnie gęste, zwłaszcza gdy wiele linii i stacji na siebie zachodzi. Podpowiedzi to lekki sposób na pokazanie najważniejszych szczegółów bez zaśmiecania mapy. Pozwalają odkrywać stacje, połączenia i obszary bezpośrednio w pliku SVG, dając kontekst na żądanie, a diagram pozostaje przejrzysty i czytelny.

## Graf wiedzy

Widok Jubilee jako graf wiedzy: 27 stacji, 40 klastrów (obszary kodów pocztowych, jednostki samorządu i okręgi wyborcze) i 26 połączeń, około 21 500 znaków w zapisie zwartym, czyli szacunkowo 5800 tokenów. Plik wymienia każdy styl z jego znaczeniem, każdą stację z jej
danymi, takimi jak linie, strefa taryfowa i roczna liczba pasażerów, a każde połączenie z odległością i czasem przejazdu. Dzięki temu program może odpowiedzieć na to, co obraz tylko pokazuje, na przykład które stacje na linii są przesiadkowe (15, w tym cztery duże).

<ExampleKnowledgeViewer light="/examples/london-underground-views/jubilee-knowledge-graph-viewer-light.html" dark="/examples/london-underground-views/jubilee-knowledge-graph-viewer-dark.html" title="Graf wiedzy widoku Jubilee w przeglądarce Graph Modeler" :height="560" />

Plik do pobrania zawiera graf wiedzy dla każdego widoku, przewodnik z 15 poleceniami do wypróbowania z narzędziem AI oraz pełne odpowiedzi, których Claude udzielił podczas testów (dokumenty są po angielsku). Zob. [kartę Graf wiedzy](/pl/docs/knowledge-graph/).

## Pobieranie

<ExampleDownload file="/examples/london-underground-views/london-underground-example.zip" size="420 KB">
Trzy projekty (widok dla każdej linii, wybór linii z listy i wybór linii kliknięciem), skoroszyt, graf wiedzy dla każdego z 17 widoków oraz przewodnik po poleceniach dla AI z odpowiedziami z testów.
</ExampleDownload>

Jeśli używasz Graph Modeler do pracy dla klientów, potrzebna jest [licencja komercyjna](/pl/pricing/); do nauki i własnych projektów jest bezpłatny.
