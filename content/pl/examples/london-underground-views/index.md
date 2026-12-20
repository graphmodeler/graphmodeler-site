---
# A DRAFT: it is left out of the finished site until this line says false (or is removed). Look at it with `npm run dev`.
draft: false
title: "Metro londyńskie: diagram dla każdej linii"
tagline: "Jeden zbiór danych, diagram dla każdej linii metra."
description: "Model londyńskiego metra narysowany jako diagram dla każdej linii albo dla kilku linii razem, z jednego zbioru stacji i połączeń, z jego grafem wiedzy."
thumbnail: /examples/london-underground-views/thumbnail.webp
order: 2
facts:
  - "17 widoków"
  - "377 stacji"
  - "układ dot, od lewej do prawej"
---

# Metro londyńskie: diagram dla każdej linii

<ExampleFacts />

To model sieci **londyńskiego metra** (London Underground): jego stacji, połączeń między nimi na każdej linii oraz dzielnic i obszarów kodów pocztowych, w których leżą stacje. Każda linia ma własny kolor. Jeden projekt rysuje jedną linię, kilka linii razem albo całą mapę, zależnie od wybranego widoku.

<ExampleDiagram image="/examples/london-underground-views/jubilee.svg" interactive="/examples/london-underground-views/jubilee-interactive.svg" alt="Linia Jubilee od Stanmore do Stratford: stacje w sześciokątach, stacje przesiadkowe jako grube koła, pogrupowane według dzielnicy i obszaru kodu pocztowego" caption="Widok Jubilee. Otwiera się w nowej karcie, gdzie można go powiększać i wskazywać elementy." />

<ExampleDiagram image="/examples/london-underground-views/central-and-dlr.svg" interactive="/examples/london-underground-views/central-and-dlr-interactive.svg" alt="Linia Central i Docklands Light Railway narysowane razem, z przesiadkami między nimi" caption="Linia Central i DLR razem, we własnym widoku." />

<ExampleDiagram image="/examples/london-underground-views/london-underground-all.svg" interactive="/examples/london-underground-views/london-underground-all-interactive.svg" alt="Całe londyńskie metro ze wszystkimi liniami: stacje w sześciokątach, stacje przesiadkowe jako grube koła, pogrupowane według dzielnicy i obszaru kodu pocztowego." caption="Cała mapa londyńskiego metra, ze wszystkimi stacjami, przesiadkami i liniami."/>

**Źródła danych.** Dane w tym przykładzie zostały zebrane ręcznie z publicznie dostępnych informacji i wpisane do arkusza kalkulacyjnego. Nie są eksportem ani kopią danych żadnej witryny, a witryny nie są powiązane z tym przykładem. Dane zostały ostatnio sprawdzone 25 listopada 2024 r. i mogą nie być już aktualne. Najnowsze informacje znajdziesz w źródłach poniżej (po angielsku).

| Źródło                     | Temat                                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------------- |
| Transport for London (TfL) | [Tube map](https://content.tfl.gov.uk/standard-tube-map.pdf)                                              |
| Transport for London (TfL) | [Stations, stops &amp; piers](https://tfl.gov.uk/travel-information/stations-stops-and-piers/)            |
| Mapping London             | [The Tube Map](https://mappinglondon.co.uk/2015/the-tube-map/)                                            |
| dannycox.me.uk             | [Stations by line](https://tubephotos.dannycox.me.uk/stationsbyline.html)                                 |
| dannycox.me.uk             | [Station List](https://tubephotos.dannycox.me.uk/alphabeticalStationList.html)                            |
| Wikipedia                  | [List of London Underground stations](https://en.wikipedia.org/wiki/List_of_London_Underground_stations/) |
| doogal.co.uk               | [London Stations](https://www.doogal.co.uk/london_stations/)                                              |
| doogal.co.uk               | [UK Postcodes](https://www.doogal.co.uk/UKPostcodes/ )                                                    |

## Najważniejsze cechy

- **Widoki.** Widok to nazwany zestaw włączonych stylów. Każda linia ma styl, więc widok Jubilee włącza styl linii Jubilee i pomija resztę, a Central and DLR włącza dwa. Zob. [Style](/pl/docs/styles/).

  <img class="shot shot-light" src="/shots/styles-views-light.png" alt="Karta Style: wiersz dla każdej linii metra, z obrazkiem jej kolorowej linii, i kolumna dla każdego widoku ze znacznikiem tam, gdzie widok używa danej linii">
  <img class="shot shot-dark" src="/shots/styles-views-dark.png" alt="Karta Style w ciemnym motywie: wiersz dla każdej linii metra, z obrazkiem jej kolorowej linii, i kolumna dla każdego widoku ze znacznikiem tam, gdzie widok używa danej linii">

  *Karta Style: każdy styl to wiersz, a każdy widok to kolumna. Znaczniki tworzą przekątną, bo widok każdej linii używa tej linii.*
- **Wybór linii z listy.** Drugi projekt, `london-underground-using-query-parameters.json`, nie ma widoków. Jego symbol zastępczy `{tubelines}` wskazuje listę linii metra odczytaną z arkusza kalkulacyjnego, a [lewy panel](/pl/docs/left-pane/) pokazuje ją jako listę, na której można zaznaczyć jedną linię, kilka linii lub (All). Wybór jest zapisywany jako lista rozdzielona przecinkami, na przykład `DLR,Bakerloo`, którą mapowanie krawędzi czyta warunkiem „jest jednym z”. Ten projekt wymaga Graph Modeler 1.10.0 lub nowszego; projekt z widokami otworzy się w każdej wersji.
- **Tytuł dla każdego widoku.** Symbol zastępczy `{view}` umieszcza na każdym diagramie nazwę rysowanego widoku. Zob. [Symbole zastępcze](/pl/docs/placeholders/#widok-i-projekt).
- **Klastry.** Stacje są pogrupowane według dzielnicy i obszaru kodu pocztowego, w ramkach wewnątrz ramek. Zob. [Grupowanie wierszy w klastry](/pl/docs/sql-extensions/clusters/).
- **Krótkie zapytania.** Trzy krótkie zapytania SQL tworzą model z arkusza kalkulacyjnego: jedno dla połączeń, jedno dla stacji i jedno dla tytułu. Zob. [kartę SQL](/pl/docs/sql/).
- **Podpowiedzi.** Podpowiedzi z informacjami ułatwiają odkrywanie grafu.
  | ![](./tooltip.png) |
  | :----------------- |
  | *Przykładowa podpowiedź dla stacji Hounslow Central* |
  

  W tym przykładzie każda podpowiedź pokazuje najważniejsze szczegóły bezpośrednio w wyjściu SVG:

  - Podpowiedzi **stacji** i **przesiadek** pokazują nazwę, okolicę, obszar pocztowy, kod pocztowy, szerokość i długość geograficzną.
  - Podpowiedzi **linii**, w drugim projekcie (`london-underground-using-query-parameters.json`), podają nazwę linii metra, na przykład `Central`. Pierwszy projekt nie daje swoim liniom podpowiedzi, więc opublikowany plik SVG pokazuje tylko dwie stacje, które linia łączy, na przykład `Baker Street--Bond Street`, co Graphviz zapisuje sam.
  - Podpowiedzi **klastrów** pokazują region geograficzny użyty do grupowania.

  Zatrzymaj wskaźnik na stacji, przesiadce lub dzielnicy na karcie **Diagram**, aby przeczytać jej podpowiedź. Są też w opublikowanym pliku: wybierz `svg` jako **Format** w [Ustawieniach](/pl/docs/settings/#publikowanie), zanim naciśniesz **Publikuj** w lewym panelu, i otwórz plik w przeglądarce.

  > [!NOTE] Dlaczego podpowiedzi mają znaczenie
  > Duże diagramy sieci mogą być wizualnie gęste, zwłaszcza gdy wiele linii i stacji na siebie zachodzi. Podpowiedzi to lekki sposób na pokazanie najważniejszych szczegółów bez zaśmiecania mapy. Pozwalają odkrywać stacje, przesiadki, linie i regiony pocztowe bezpośrednio w pliku SVG, dając kontekst na żądanie, a diagram pozostaje przejrzysty i czytelny.

## Graf wiedzy

Widok Jubilee jako graf wiedzy: 27 stacji, 17 klastrów (dzielnice i obszary kodów pocztowych) i 26 połączeń, około 13 300 znaków w zapisie zwartym, czyli szacunkowo 3600 tokenów. Plik wymienia każdy styl z jego znaczeniem, a każdą stację z jej
podpowiedzią i klastrem, więc program może odpowiedzieć na to, co obraz tylko pokazuje, na przykład które stacje na linii są przesiadkowe (dziesięć).

<ExampleKnowledgeViewer light="/examples/london-underground-views/jubilee-knowledge-graph-viewer-light.html" dark="/examples/london-underground-views/jubilee-knowledge-graph-viewer-dark.html" title="Graf wiedzy widoku Jubilee w przeglądarce Graph Modeler" :height="560" />

Zob. [kartę Graf wiedzy](/pl/docs/knowledge-graph/).

## Pobieranie

<ExampleDownload file="/examples/london-underground-views/london-underground-example.zip" size="126 KB">
Dwa projekty (jeden z widokiem dla każdej linii, drugi z wyborem linii z listy), arkusz kalkulacyjny i graf wiedzy widoku Jubilee.
</ExampleDownload>

Jeśli używasz Graph Modeler do pracy dla klientów, potrzebna jest [licencja komercyjna](/pl/pricing/); do nauki i własnych projektów jest bezpłatny.
