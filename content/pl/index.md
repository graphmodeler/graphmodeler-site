---
layout: home
pageClass: gm-home
markdownStyles: false
title: Graph Modeler™ – modeluj grafy w siatce, rysuj je za pomocą Graphviz
titleTemplate: false
description: "Graph Modeler zamienia arkusze kalkulacyjne, pliki CSV i bazy danych w diagramy Graphviz i grafy wiedzy w formacie JSON. Dla systemów Windows, macOS i Linux."

# The words of the home page. The sections are the Home… components of the theme.
home:
  hero:
    eyebrow: "Graph Modeler™ · program na komputer"
    first: "Wiersze na\u00a0wejściu."
    second: "Grafy na wyjściu."
    lead: "Zamień dane z arkusza w diagramy Graphviz i przenośne grafy wiedzy w formacie JSON, bezpośrednio na swoim komputerze."
    download:
      text: "Pobierz"
      link: "/pl/download/"
    start:
      text: "Pierwsze kroki"
      link: "/pl/docs/getting-started/"
    free:
      title: "Bezpłatnie"
      text: "Użytek osobisty, nauka, badania i inne cele niekomercyjne"
    paid:
      title: "99 USD, jednorazowo"
      text: "Użytek komercyjny, za osobę."
      linkText: "Cennik"
      link: "/pl/pricing/"
    open: "Bez konta i subskrypcji. Wszystkie funkcje są dostępne."
    version: "Wersja"
    news:
      text: "Historia zmian"
      link: "/pl/docs/changelog/"
    columns:
      item: "Pozycja"
      label: "Etykieta"
      related: "Pozycja powiązana"
      style: "Nazwa stylu"
    drawn: "rysuje Graphviz"
    published: "i publikuje jako dane"
    alt: "Diagram z tych wierszy: zamówienie zostaje przyjęte, sprawdzone, skompletowane, spakowane i wysłane"
  facts:
    - title: "Prywatny z założenia"
      text: "Twoje projekty zostają na Twoim komputerze. Bez telemetrii."
    - title: "Graphviz w zestawie"
      text: "Od razu wyświetla SVG. Dla innych formatów zainstaluj pełny Graphviz."
    - title: "Zwykłe pliki"
      text: "Modele zapisują się jako czytelne projekty JSON, które można wersjonować i porównywać."
    - title: "Zaufane instalatory"
      text: "Podpisane instalatory dla Windows, notaryzowane aplikacje dla Maca i sumy kontrolne podpisane GPG."
  steps:
    heading: "Od danych, które masz, do grafu, który przekażesz dalej"
    intro: "Zbuduj swój model w trzech krokach."
    columns:
      - title: "Wprowadź dane"
        items:
          - title: "Wpisz lub wklej"
            text: "Wprowadź dane bezpośrednio do siatki lub wklej je z arkusza kalkulacyjnego."
            link: "/pl/docs/data/"
          - title: "Albo mapuj kolumny"
            text: "Excel, LibreOffice, CSV, Access lub SQLite. Graph Modeler napisze SQL za Ciebie."
            link: "/pl/docs/mappings/"
          - title: "Albo napisz SQL"
            text: "Napisz zapytania SQL, które w jednym uruchomieniu zbudują i opublikują wszystkie widoki."
            link: "/pl/docs/sql/"
      - title: "Ukształtuj swój graf"
        items:
          - title: "Projektant stylów"
            text: "Projektuj style węzłów, krawędzi i klastrów z podglądem na żywo. Zapisuj je w galerii do ponownego użycia."
            link: "/pl/docs/designer/"
          - title: "Style niosą znaczenie"
            text: "Opisy i właściwości stylów stają się częścią grafu wiedzy."
            link: "/pl/docs/styles/"
          - title: "Wybierz układ"
            text: "Zmieniaj układy Graphviz jednym naciśnięciem przycisku."
            link: "/pl/docs/diagram/"
      - title: "Udostępnij swoją pracę"
        items:
          - title: "Diagramy"
            text: "Publikuj SVG, PNG, PDF i inne; jeden widok lub wiele."
            link: "/pl/docs/publishing/"
          - title: "Grafy wiedzy"
            text: "Publikuj przenośny JSON dla skryptów, analiz i narzędzi AI."
            link: "/pl/docs/knowledge-graph/"
          - title: "DOT"
            text: "Publikuj kod źródłowy Graphviz do użycia w innych narzędziach."
            link: "/pl/docs/dot/"
  ask:
    heading: "Zadaj pytanie swojemu grafowi"
    intro: "Diagram pokazuje, co z czym się łączy. Graf wiedzy dodaje, co te połączenia oznaczają, dając narzędziu AI fakty potrzebne do odpowiadania na pytania."
    cards:
      - title: "A gdyby?"
        about: "Metro londyńskie, 377 stacji"
        question: "Gdyby zamknięto stację Camden Town i żaden pociąg nie mógł przez nią przejechać, które stacje zostałyby odcięte?"
        answer: "Odciętych zostałoby 20 stacji, nie licząc samej Camden Town. Wszystkie leżą na linii Northern i podzieliłyby się na dwie osobne grupy."
        basis: "Użyte: source, target, style, direction"
      - title: "Najlepsza trasa"
        about: "Metro londyńskie, 377 stacji"
        question: "Jaka jest najlepsza trasa z Brixton do Canary Wharf z jedną przesiadką, a jaka najszybsza z dowolną ich liczbą?"
        answer: "Najlepsza trasa z jedną przesiadką: 16,5 minuty. Przesiadka na Green Park. … Najszybsza trasa z dowolną liczbą przesiadek: 14,5 minuty, z dwiema przesiadkami."
        basis: "Czas jazdy. Użyte: runTimeMin, direction, style"
      - title: "Czego brakuje"
        about: "Linia Jubilee, 27 stacji"
        question: "Na których stacjach jest dostęp bez schodów i ile kosztuje bilet ze Stanmore do Waterloo?"
        answer: "Plik nie pozwala odpowiedzieć na żadne z tych pytań. Nie zawiera informacji o dostępie bez schodów, windach, dostępności ani cenach biletów."
        basis: "Brak w pliku: dostęp bez schodów, ceny biletów"
    note: "Przykładowe odpowiedzi Claude, zredagowane dla zwięzłości i jasności oraz przetłumaczone. Graph Modeler eksportuje graf wiedzy, a narzędzia AI odpowiadają na pytania."
    example:
      text: "Zobacz wszystkie 15 pytań i odpowiedzi."
      link: "/pl/examples/london-underground-views/"
    about:
      text: "Co zawiera graf wiedzy"
      link: "/pl/docs/knowledge-graph/"
  examples:
    heading: "Zbudowane w programie"
    intro: "Każdy przykład można pobrać jako projekt, otworzyć i zmienić."
    all:
      text: "Wszystkie przykłady"
      link: "/pl/examples/"
    show:
      - "london-underground-views"
      - "application-landscape-from-leanix"
      - "org-chart-from-a-spreadsheet"
  pricing:
    heading: "Wypróbuj wszystko za darmo. Do pracy kup licencję."
    intro: "Wszystkie funkcje są dostępne. Bez czasowych wersji próbnych i zablokowanych funkcji."
    free:
      title: "Użytek osobisty i niekomercyjny"
      price: "Bezpłatnie"
      text: "Projekty osobiste, edukacja, badania i inne cele niekomercyjne. Bez limitu czasu."
      button: "Pobierz"
      link: "/pl/download/"
    paid:
      title: "Użytek komercyjny"
      price: "99 USD"
      per: "jednorazowo, za osobę"
      text: "Dla firm, organizacji, konsultantów, wykonawców, projektów dla klientów i innych zastosowań komercyjnych. Bez subskrypcji. Zwrot w 30 dni."
      button: "Kup licencję komercyjną"
      link: "https://buy.polar.sh/polar_cl_0yQbtG7kreOjTmOFLZ2mTd666yliOO4XQ9mvX3wJsD0"
  end:
    heading: "Twój następny graf już jest w arkuszu."
    text: "Pobierz Graph Modeler i zobacz, dokąd prowadzą powiązania."
    button: "Pobierz dla Windows, macOS lub Linux"
    link: "/pl/download/"
---

<HomeHero />

<HomeFacts />

<HomeSteps />

<div class="gm-tint">
<HomeAsk />
</div>

<AppShowcase
  heading="Program"
  intro="Zobacz Graph Modeler w działaniu. Kliknij dowolny obraz, aby go powiększyć."
  :tabs="[
    {
      id: 'workspace',
      label: 'Pełny obszar roboczy',
      caption: 'Kompletne okno programu z paskiem tytułu, panelem bocznym, siatką danych i obszarem roboczym diagramu.',
      lightSrc: '/shots/full-app-light.png',
      darkSrc: '/shots/full-app-dark.png',
      alt: 'Pełne okno aplikacji: pasek tytułu, panel boczny i karty'
    },
    {
      id: 'data',
      label: 'Dane',
      caption: 'Zdefiniuj elementy grafu i ich style. Wprowadzaj dane ręcznie lub importuj je za pomocą mapowań albo SQL.',
      lightSrc: '/shots/home-data-light.png',
      darkSrc: '/shots/home-data-dark.png',
      alt: 'Karta Dane: wiersze elementów i przypisane do nich style'
    },
    {
      id: 'diagram',
      label: 'Diagram',
      caption: 'Zobacz swoje dane jako graf. Zmieniaj układ Graphviz, trasowanie krawędzi i kierunek.',
      lightSrc: '/shots/diagram-light.png',
      darkSrc: '/shots/diagram-dark.png',
      alt: 'Karta Diagram: narysowany graf z przyciskami układu, trasowania krawędzi i kierunku'
    },
    {
      id: 'kg',
      label: 'Graf wiedzy',
      caption: 'Przeglądaj graf jako przenośny JSON w formacie RV-KGF, z bieżącą liczbą znaków, tokenów, wierszy, węzłów i krawędzi.',
      lightSrc: '/shots/knowledge-graph-home-light.png',
      darkSrc: '/shots/knowledge-graph-home-dark.png',
      alt: 'Karta Graf wiedzy: graf w formacie JSON z przyciskami kopiowania i zapisu'
    }
  ]"
/>

<HomeExamples />

<HomePricing />

<HomeDownload />
