---
layout: home
pageClass: gm-home
markdownStyles: false
title: Graph Modeler™ – modeluj grafy w siatce, rysuj je za pomocą Graphviz
titleTemplate: false
description: "Program na komputery z systemem Windows, macOS i Linux, który zamienia arkusz kalkulacyjny, plik CSV lub bazę danych w diagramy Graphviz i grafy wiedzy w formacie JSON. Bezpłatny do użytku osobistego; do celów komercyjnych 99 USD jednorazowo."

# The words of the home page. The sections are the Home… components of the theme.
home:
  hero:
    eyebrow: "Graph Modeler™ · program na komputer"
    first: "Wiersze na\u00a0wejściu."
    second: "Grafy na wyjściu."
    lead: "Zamień arkusz kalkulacyjny, plik CSV lub zapytanie SQL w diagram Graphviz i przenośny graf wiedzy w formacie JSON, na własnym komputerze."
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
    - title: "Działa u Ciebie"
      text: "Bez telemetrii. Twoje projekty nie są nigdzie wysyłane."
    - title: "Graphviz w zestawie"
      text: "SVG od razu. Dla PNG i PDF dodaj zainstalowany program Graphviz."
    - title: "Podpisane instalatory"
      text: "Podpis dla Windows, notaryzacja dla Maca, sumy kontrolne podpisane GPG."
    - title: "Zwykłe pliki"
      text: "Czytelne projekty JSON, które można wersjonować i porównywać."
  steps:
    heading: "Od danych, które masz, do grafu, który przekażesz dalej"
    intro: "Zbuduj swój model w trzech krokach."
    columns:
      - title: "Wprowadź dane"
        items:
          - title: "Wpisz lub wklej"
            text: "Siatka z wklejaniem z programu Excel, wypełnianiem w dół i cofaniem."
            link: "/pl/docs/data/"
          - title: "Mapuj kolumny"
            text: "Excel, LibreOffice, CSV, Access lub SQLite. Program napisze SQL za Ciebie."
            link: "/pl/docs/mappings/"
          - title: "Albo napisz SQL"
            text: "Ciąg zapytań tworzy i publikuje każdy widok w jednym uruchomieniu."
            link: "/pl/docs/sql/"
      - title: "Ukształtuj swój graf"
        items:
          - title: "Projektant stylów"
            text: "Style węzłów, krawędzi i klastrów z podglądem na żywo."
            link: "/pl/docs/designer/"
          - title: "Style niosą znaczenie"
            text: "Opisy i właściwości trafiają do grafu wiedzy."
            link: "/pl/docs/styles/"
          - title: "Każdy silnik układu"
            text: "Zmieniaj układ jednym naciśnięciem przycisku."
            link: "/pl/docs/diagram/"
      - title: "Udostępnij swoją pracę"
        items:
          - title: "Diagramy"
            text: "SVG, PNG, PDF i inne; jeden widok lub wiele."
            link: "/pl/docs/publishing/"
          - title: "Grafy wiedzy"
            text: "JSON dla skryptów, analiz i narzędzi AI."
            link: "/pl/docs/knowledge-graph/"
          - title: "DOT"
            text: "Kod źródłowy Graphviz, do użycia gdziekolwiek."
            link: "/pl/docs/dot/"
  ask:
    heading: "Zadaj pytanie swojemu grafowi"
    intro: "Diagram pokazuje, co z czym się łączy. Graf wiedzy zapisuje też, co to znaczy, więc wybrane przez Ciebie narzędzie AI może na tej podstawie odpowiadać."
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
        basis: "Tylko czas jazdy. Użyte: runTimeMin, direction, style"
      - title: "Czego brakuje"
        about: "Linia Jubilee, 27 stacji"
        question: "Na których stacjach jest dostęp bez schodów i ile kosztuje bilet ze Stanmore do Waterloo?"
        answer: "Plik nie pozwala odpowiedzieć na żadne z tych pytań. … Żadna właściwość nie opisuje dostępu bez schodów, wind ani dostępności. … W pliku nie ma cen."
        basis: "Brak w pliku: dostęp bez schodów, ceny biletów"
    note: "Skrócone i przetłumaczone odpowiedzi Claude, narzędzia AI, z testu z 26 grudnia 2026 r. Graph Modeler tworzy plik grafu wiedzy. Ty przekazujesz go wybranemu narzędziu AI razem ze swoim poleceniem."
    example:
      text: "Przykład ze wszystkimi 15 pytaniami i odpowiedziami"
      link: "/pl/examples/london-underground-views/"
    about:
      text: "O grafie wiedzy"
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
    intro: "W bezpłatnie pobranym programie są wszystkie funkcje i nic nie jest nigdy blokowane."
    free:
      title: "Użytek osobisty i badania"
      price: "Bezpłatnie"
      text: "Projekty osobiste, nauka, badania, open source, samokształcenie i inne cele niekomercyjne. Bez limitu czasu."
      button: "Pobierz"
      link: "/pl/download/"
    paid:
      title: "Użytek komercyjny"
      price: "99 USD"
      per: "jednorazowo, za osobę"
      text: "Dla firmy lub organizacji, konsultanta lub wykonawcy, projektów dla klientów i wszystkiego, co przynosi dochód. Bez subskrypcji, na wszystkich własnych komputerach, ze zwrotem w 30 dni."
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
  intro="Prawdziwe ekrany programu. Kliknij obraz, aby powiększyć."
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
      label: 'Dane',
      caption: 'Wiersze definiujące graf oraz style przypisane do każdego elementu — wprowadzane ręcznie lub importowane za pomocą mapowań plików i zapytań SQL.',
      lightSrc: '/shots/home-data-light.png',
      darkSrc: '/shots/home-data-dark.png',
      alt: 'Karta Dane: wiersze elementów i przypisane do nich style'
    },
    {
      id: 'diagram',
      label: 'Diagram',
      caption: 'Wiersze narysowane w postaci grafu z konfigurowalnymi opcjami układu Graphviz, trasowania krawędzi oraz kierunku rysowania.',
      lightSrc: '/shots/diagram-light.png',
      darkSrc: '/shots/diagram-dark.png',
      alt: 'Karta Diagram: narysowany graf z przyciskami układu, trasowania krawędzi i kierunku'
    },
    {
      id: 'kg',
      label: 'Graf wiedzy',
      caption: 'Graf opublikowany jako przenośny plik JSON w otwartym formacie RV-KGF, ze statystykami liczby znaków, tokenów, wierszy, węzłów i krawędzi.',
      lightSrc: '/shots/knowledge-graph-home-light.png',
      darkSrc: '/shots/knowledge-graph-home-dark.png',
      alt: 'Karta Graf wiedzy: graf w formacie JSON z przyciskami kopiowania i zapisu'
    }
  ]"
/>

<HomeExamples />

<HomePricing />

<HomeDownload />
