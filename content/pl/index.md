---
layout: home
title: Graph Modeler™ – modeluj grafy w siatce, rysuj je za pomocą Graphviz
titleTemplate: false
description: Graph Modeler zamienia arkusz kalkulacyjny, plik CSV lub bazę danych w diagramy Graphviz i grafy wiedzy. Aplikacja na komputery z systemem Windows, macOS i Linux, bezpłatna do użytku osobistego.

hero:
  name: Graph Modeler™
  text: Wiersze na wejściu. Grafy na wyjściu.
  tagline: Zamień arkusz kalkulacyjny, plik CSV lub bazę danych w diagram Graphviz i otwarty graf wiedzy. Wybierz kolumny, nadaj styl temu, co widzisz, opublikuj.
  image:
    light: /hero-light.svg
    dark: /hero-dark.svg
    alt: Wiersze danych w siatce stają się grafem węzłów i krawędzi oraz grafem wiedzy w formacie JSON
  actions:
    - theme: brand
      text: Pierwsze kroki
      link: /pl/docs/getting-started/
    - theme: alt
      text: Pobierz
      link: /pl/download/

features:
  - icon:
      dark: /data-table-dark.svg
      light: /data-table-light.svg
    title: Wiersze, nie ramki
    details: Zapomnij o ręcznym rysowaniu ramek i łączeniu ich liniami.<br/><br/>Buduj graf w siatce podobnej do arkusza kalkulacyjnego, z wklejaniem z programu Excel, wypełnianiem w dół, cofaniem i wyraźnymi oznaczeniami węzłów, krawędzi i klastrów.
    link: /pl/docs/data/
    linkText: Dane
  - icon:
      dark: /palette-dark.svg
      light: /palette-light.svg
    title: Style, które widać
    details: Oglądaj na żywo podgląd stylów węzłów, krawędzi i klastrów w Projektancie stylów. Przypisuj style do wierszy i od razu zmieniaj całe diagramy.<br/><br/>Dodawaj opisy i właściwości, które trafiają razem z grafem do grafu wiedzy.
    link: /pl/docs/designer/
    linkText: Projektant stylów
  - icon:
      dark: /share-dark.svg
      light: /share-light.svg
    title: Rysowane przez Graphviz
    details: Oglądaj model w każdym silniku układu Graphviz jednym naciśnięciem przycisku.<br/><br/>Eksportuj diagramy do SVG, PNG, PDF i innych formatów. Twórz jeden widok lub wiele z tego samego modelu.
    link: /pl/docs/diagram/
    linkText: Diagram
  - icon:
      dark: /knowledge-graph-dark.svg
      light: /knowledge-graph-light.svg
    title: Graf wiedzy na wyjściu
    details: Publikuj graf wiedzy w formacie JSON z tego samego modelu, ze stylami, opisami i właściwościami.<br/><br/>Oglądaj go na swoim komputerze, kopiuj albo zapisuj dla AI i analiz.
    link: /pl/docs/knowledge-graph/
    linkText: Graf wiedzy
  - icon:
      dark: /database-search-dark.svg
      light: /database-search-light.svg
    title: Z Twoich własnych danych
    details: Wybierz kolumny ze skoroszytu Excel lub LibreOffice, pliku CSV albo bazy danych Access lub SQLite, a Graph Modeler napisze za Ciebie SQL.<br/><br/>Wolisz pisać sam? Połącz zapytania w ciąg, który tworzy i publikuje każdy widok w jednym uruchomieniu.
    link: /pl/docs/mappings/
    linkText: Mapowania
  - icon:
      dark: /file-dark.svg
      light: /file-light.svg
    title: Zwykłe pliki. Każdy komputer.
    details: Projekty są zapisywane jako czytelny JSON, który można wersjonować, porównywać i generować.<br/><br/>Działa w systemach <b>Windows</b>, <b>macOS</b> i <b>Linux</b>, z jasnym i ciemnym motywem.<br/><br/>Zacznij od obejrzenia przykładów.
    link: /pl/examples/
    linkText: Przykłady
---

## Jak to wygląda

To całe okno aplikacji, z paskiem tytułu, lewym panelem, danymi grafu i obszarem roboczym diagramu.

<img class="shot shot-light" src="/shots/full-app-light.png" alt="Całe okno aplikacji: pasek tytułu, lewy panel i karty">
<img class="shot shot-dark" src="/shots/full-app-dark.png" alt="Całe okno aplikacji: pasek tytułu, lewy panel i karty w ciemnym motywie">

Karta [Dane](/pl/docs/data/) pokazuje wiersze, które definiują graf, i [style](/pl/docs/styles/) przypisane do każdej pozycji. Style tworzy się w [Projektancie stylów](/pl/docs/designer/). Dane można wpisać ręcznie albo zaimportować z plików zewnętrznych za pomocą [mapowań](/pl/docs/mappings/) lub [SQL](/pl/docs/sql/).

<img class="shot shot-light" src="/shots/home-data-light.png" alt="Karta Dane: wiersze pozycji i styl, którego używa każda z nich">
<img class="shot shot-dark" src="/shots/home-data-dark.png" alt="Karta Dane w ciemnym motywie">

Karta [Diagram](/pl/docs/diagram/) pokazuje te wiersze jako graf, ułożony od lewej do prawej, z ustawianym układem, sposobem prowadzenia krawędzi i kierunkiem.

<img class="shot shot-light" src="/shots/diagram-light.png" alt="Karta Diagram: narysowany graf z przyciskami układu, prowadzenia krawędzi i kierunku">
<img class="shot shot-dark" src="/shots/diagram-dark.png" alt="Karta Diagram w ciemnym motywie">

Karta [Graf wiedzy](/pl/docs/knowledge-graph/) pokazuje graf opublikowany jako przenośny JSON. Eksport zachowuje węzły, krawędzie, style, opisy i właściwości w otwartym [formacie RV-KGF](https://github.com/jjlong150/rv-kgf), dzięki czemu graf łatwo przekazać narzędziom AI, innym aplikacjom i własnym procesom.

<img class="shot shot-light" src="/shots/knowledge-graph-home-light.png" alt="Karta Graf wiedzy: graf jako JSON, z przyciskami do kopiowania i zapisywania oraz liczbą znaków, tokenów, wierszy, węzłów i krawędzi">
<img class="shot shot-dark" src="/shots/knowledge-graph-home-dark.png" alt="Karta Graf wiedzy w ciemnym motywie">
