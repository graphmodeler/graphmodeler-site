---
# A DRAFT: it is left out of the finished site until this line says false (or is removed). Look at it with `npm run dev`.
draft: false
title: "Diagram kontekstowy systemu: architektura rozwiązania IT"
tagline: "Ikony w węzłach dla oglądającego, bogaty graf wiedzy dla recenzenta AI."
description: "Diagram kontekstowy systemu hipotetycznej aplikacji Consumer Notifications, z obrazem w każdym węźle, narysowany z Context Diagram Toolkit, z jego grafem wiedzy."
thumbnail: /examples/context-diagram-review/thumbnail.webp
order: 3
facts:
  - "163 style"
  - "6 widoków"
  - "18 ikon"
---

# Diagram kontekstowy systemu aplikacji powiadomień

<ExampleFacts />

Ten graf przedstawia [diagram kontekstowy systemu](https://en.wikipedia.org/wiki/System_context_diagram) (po angielsku) hipotetycznej aplikacji Consumer Notifications: osoby, aplikacje, kolejkę i systemy wokół niej, pogrupowane w strefy zaufania. **Aktorzy**, **aplikacje** i **magazyny danych** mają ikonę i kolor, a każde połączenie mówi, jak obie strony się komunikują.

Jest zaadaptowany z [Context Diagram Toolkit](https://github.com/jjlong150/rv-kgf-context-diagram), bezpłatnego zestawu narzędzi na licencji MIT. Od [wersji 1.1.0](https://github.com/jjlong150/rv-kgf-context-diagram/releases/tag/v1.1.0) zestaw zawiera oprócz skoroszytów Excel także pliki projektów Graph Modeler. Do jego danych celowo wprowadzono drobne błędy i niepełne informacje, aby przegląd przez AI w studium przypadku zestawu był ciekawy.

<ExampleDiagram image="/examples/context-diagram-review/context-diagram.svg" interactive="/examples/context-diagram-review/context-diagram-interactive.svg" alt="Diagram kontekstowy systemu hipotetycznej aplikacji Consumer Notifications: ikony osób, aplikacji, kolejki i systemów, pogrupowane w ramkach dla aplikacji firmowych i internetu, z legendą w prawym górnym rogu" caption="Otwiera się w nowej karcie, gdzie można go powiększać i wskazywać elementy." />

## Najważniejsze cechy

- **Ujednolicone obrazy w węzłach.** Styl umieszcza obraz w węźle za pomocą `image="images/person.png"`, a Graph Modeler pokazuje go na ekranie. Opublikowany plik PNG lub PDF zawiera obrazy; opublikowany plik SVG tylko się do nich odwołuje (dlatego na potrzeby tej strony obrazy zostały umieszczone w samym pliku SVG).
- **Słownik stylów.** 163 style definiują rodzaje elementów (osoba, aplikacja w chmurze, kolejka) i połączeń (REST przez HTTPS, e-mail przez SMTP), każdy z opisem i [właściwościami z typami](https://github.com/jjlong150/rv-kgf-context-diagram/blob/main/docs/style-catalogue.md) (po angielsku), takimi jak `contains_pii`. Zob. [Style](/pl/docs/styles/).
- **Klastry jako granice.** Ramki to klastry, zagnieżdżone od całego systemu w dół do dostawcy usług chmurowych, więc diagram pokazuje, które części są w której strefie zaufania. Instrukcje SQL decydują, które klastry mają być pokazane.
- **SQL obejmujący kilka arkuszy w jednym zapytaniu.** Instrukcje SQL pokazują, jak używać `UNION`, aby budować wyniki, które bez wysiłku grupują się w klastry.
- **Widoki.** Sześć widoków rysuje diagram z legendą, notatkami, klastrami lub krawędziami albo bez nich.
- **Polecenie dla AI.** Utworzony graf wiedzy jest przeznaczony do użycia razem z [Context Diagram Toolkit - Architecture Design Review Prompt](https://github.com/jjlong150/rv-kgf-context-diagram/blob/main/prompts/Architecture_Design_Review_Prompt.md) (po angielsku), aby przeprowadzić przegląd rozwiązania.
- **Przegląd przez AI.** Ten graf wiedzy użyty razem z poleceniem dla AI otrzymał raport [Context Diagram Toolkit - Architecture Design Review Assessment](https://github.com/jjlong150/rv-kgf-context-diagram/blob/main/examples/consumer-notifications/assessment-report.pdf) (po angielsku).

## Graf wiedzy

Widok Diagram jako graf wiedzy: 24 węzły (dziewięć z nich to klastry), 10 krawędzi i 21 stylów. Plik opisuje sam siebie: każdy styl ma opis i nazywa swoje właściwości, więc fakty takie jak `contains_pii` czy `auth_mechanism` nie potrzebują osobnego słownika. Program może odpowiedzieć,
które połączenia przenoszą dane osobowe (trzy), a które nie mają uwierzytelniania (dwa). Zestaw ma też polecenie do przeglądu i przykładowy raport z oceny, w [swoim repozytorium](https://github.com/jjlong150/rv-kgf-context-diagram).

<ExampleKnowledgeViewer light="/examples/context-diagram-review/context-diagram-knowledge-graph-viewer-light.html" dark="/examples/context-diagram-review/context-diagram-knowledge-graph-viewer-dark.html" title="Graf wiedzy diagramu kontekstowego w przeglądarce Graph Modeler" :height="560" />

Zob. [kartę Graf wiedzy](/pl/docs/knowledge-graph/).

## Pobieranie

<ExampleDownload file="/examples/context-diagram-review/context-diagram-example.zip" size="42 KB">
Projekt, jego ikony i graf wiedzy. Skoroszyt z danymi zestawu jest w jego repozytorium.
</ExampleDownload>

Aby rysować diagramy kontekstowe z własnych danych, pobierz [wersję 1.1.0 zestawu](https://github.com/jjlong150/rv-kgf-context-diagram/releases/tag/v1.1.0). Zawiera skoroszyt z danymi do wypełnienia, projekt Graph Modeler, który z niego korzysta, i kroki uruchamiania go w Graph Modeler.

Ikony pochodzą z [Tabler Icons](https://tabler.io/icons), na licencji MIT. Jeśli używasz Graph Modeler do pracy dla klientów, potrzebna jest [licencja komercyjna](/pl/pricing/); do nauki i własnych projektów jest bezpłatny.
