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

<AppShowcase
  heading="Jak to wygląda"
  zoom-hint="Kliknij obraz, aby powiększyć"
  :tabs="[
    {
      id: 'workspace',
      label: 'Pełny obszar roboczy',
      caption: 'Kompletne okno aplikacji z paskiem tytułu, panelem bocznym, danymi grafu oraz obszarem roboczym diagramu.',
      lightSrc: '/shots/full-app-light.png',
      darkSrc: '/shots/full-app-dark.png',
      alt: 'Pełne okno aplikacji: pasek tytułu, panel boczny i karty'
    },
    {
      id: 'data',
      label: 'Karta Dane',
      caption: 'Wiersze definiujące graf oraz style przypisane do każdego elementu — wprowadzane ręcznie lub importowane za pomocą mapowań plików i zapytań SQL.',
      lightSrc: '/shots/home-data-light.png',
      darkSrc: '/shots/home-data-dark.png',
      alt: 'Karta Dane: wiersze elementów i przypisane do nich style'
    },
    {
      id: 'diagram',
      label: 'Karta Diagram',
      caption: 'Wiersze narysowane w postaci grafu z konfigurowalnymi opcjami układu Graphviz, trasowania krawędzi oraz kierunku rysowania.',
      lightSrc: '/shots/diagram-light.png',
      darkSrc: '/shots/diagram-dark.png',
      alt: 'Karta Diagram: narysowany graf z przyciskami układu, trasowania krawędzi i kierunku'
    },
    {
      id: 'kg',
      label: 'Karta Graf wiedzy',
      caption: 'Graf opublikowany jako przenośny plik JSON w otwartym formacie RV-KGF, ze statystykami liczby znaków, tokenów, wierszy, węzłów i krawędzi.',
      lightSrc: '/shots/knowledge-graph-home-light.png',
      darkSrc: '/shots/knowledge-graph-home-dark.png',
      alt: 'Karta Graf wiedzy: graf w formacie JSON z przyciskami kopiowania i zapisu'
    }
  ]"
/>
