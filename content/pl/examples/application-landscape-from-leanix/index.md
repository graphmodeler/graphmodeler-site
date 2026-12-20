---
# A DRAFT: it is left out of the finished site until this line says false (or is removed). Look at it with `npm run dev`.
draft: false
title: "Krajobraz aplikacji z eksportu w stylu LeanIX"
tagline: "Zapytania rekurencyjne przechodzą po interfejsach, a ramki pokazują zdolności biznesowe."
description: "Krajobraz aplikacji skupiony na jednej aplikacji, narysowany z arkusza kalkulacyjnego w stylu LeanIX rekurencyjnym zapytaniem WITH: aplikacje powyżej i poniżej, obiekty danych na ich interfejsach i ramki dla zdolności biznesowych, z jego grafem wiedzy."
thumbnail: /examples/application-landscape-from-leanix/thumbnail.webp
order: 6
facts:
  - "10 aplikacji, 10 obiektów danych, 20 krawędzi"
  - "16 ramek na dwóch poziomach"
  - "układ dot, od lewej do prawej"
  - "zmyślone dane"
---

# Krajobraz aplikacji z eksportu w stylu LeanIX

<ExampleFacts />

<!--
NOTE FOR THE AUTHOR: the numbers were checked in the Knowledge Graph of the download (Okta Identity Cloud, 2 levels up and 2 down, data objects shown): 36 nodes (10 applications, 10 data objects and 16 boxes: 6 capability groups and 10 capabilities), 20 edges,
14,837 characters compact (about 4,000 tokens), 6 data objects in style "Data Object Restricted". It needs Graph Modeler 1.10.0 or later.
-->

To krajobraz aplikacji skupiony na jednej aplikacji: aplikacje, które wysyłają do niej dane, aplikacje, które od niej dane odbierają, i, dla każdego interfejsu, obiekt danych, który przenosi. Każda aplikacja leży w ramce zdolności biznesowej, którą wspiera, wewnątrz ramki grupy tej zdolności. Jest narysowany z arkusza kalkulacyjnego ułożonego jak eksport LeanIX, z osobnym arkuszem dla interfejsów, aplikacji, obiektów danych i zdolności biznesowych, a środkiem może być każda aplikacja z arkusza. Dane są zmyślone.

<ExampleDiagram image="/examples/application-landscape-from-leanix/diagram.svg" interactive="/examples/application-landscape-from-leanix/diagram-interactive.svg" alt="Krajobraz aplikacji dla Okta Identity Cloud: aplikacje powyżej i poniżej połączone przez obiekty danych, każda aplikacja w ramce swojej zdolności biznesowej wewnątrz ramki grupy zdolności" />

## Najważniejsze cechy

- **Zapytania rekurencyjne.** Jedna instrukcja `WITH RECURSIVE` zaczyna od wybranej aplikacji i podąża za kolumnami dostawcy i odbiorcy w arkuszu interfejsów, w górę i w dół, do ustawionych poziomów. Interfejs, który działa w obie strony, liczy się w obu kierunkach, a pętla między aplikacjami nie sprawia, że przejście trwa bez końca. Zob. [Przechodzenie po drzewie](/pl/docs/sql-extensions/tree-query/).
- **Kliknij, aby się przemieszczać.** Na karcie Diagram kliknij aplikację, a obraz zostanie narysowany od nowa, od niej, a przyciski **Wstecz** i **Naprzód** pozwolą wrócić tą samą drogą. Symbol zastępczy z aplikacją ma wiersz `-- @click` dla stylów aplikacji, więc kliknięcie obiektu danych nic nie robi. Zob. [Klikanie węzłów](/pl/docs/diagram/#klikanie-wezłow).
- **Symbole zastępcze wybierają środek, z list.** Aplikacja, liczba poziomów w górę i w dół oraz to, czy rysować obiekty danych, to cztery symbole zastępcze na początku karty SQL. W [lewym panelu](/pl/docs/left-pane/) każdy z nich jest listą do wyboru: aplikacje są odczytywane z arkusza Application pliku z danymi, a poziomy oraz TRUE lub FALSE to listy wpisane. Wybierz, naciśnij **Uruchom SQL**, a obraz będzie obrazem innej aplikacji. Listy są w sekcji Listy karty Mapowania. Zob. [Symbole zastępcze](/pl/docs/placeholders/) i [kartę Mapowania](/pl/docs/mappings/).
- **SQL nazywa styl, ale go nie rysuje.** Nazwa stylu każdego wiersza jest składana z jego kolumn, na przykład `Upstream Application Phase Out` albo `Data Object Restricted`, a kolory, obramowania i kształty należą do tych stylów na karcie Style i na karcie Projektant stylów. Zmiana wyglądu nigdy nie oznacza zmiany SQL. Zob. [kartę Style](/pl/docs/styles/) i [kartę Projektant stylów](/pl/docs/designer/).
- **Ramki z kolumn.** Dwie kolumny klastrów umieszczają każdą aplikację w ramce jej zdolności, wewnątrz ramki grupy zdolności, bez dodatkowych wierszy do napisania. Zob. [Grupowanie wierszy w klastry](/pl/docs/sql-extensions/clusters/).
- **Tytuł z mapowania.** Tytuł nad diagramem to mapowanie grafu, które używa tych samych symboli zastępczych. Zob. [kartę Mapowania](/pl/docs/mappings/).

```sql
SELECT a.[Name] AS [Item],
       apps.role & ' ' & a.[LifecyclePhase] AS [Style Name],
       c.[ParentCapabilityL1] AS [Cluster1],
       c.[Name] AS [Cluster2]
FROM apps
JOIN [Application$] a ON a.[Name] = apps.app
LEFT JOIN [BusinessCapability$] c ON c.[Name] = a.[BusinessCapability]
```

*Część instrukcji, która tworzy aplikacje, skrócona do czterech kolumn. `apps` to lista aplikacji, do których doszło przejście, każda z rolą: wybrana, powyżej, poniżej albo obie. Instrukcja w pliku do pobrania tworzy też interfejsy, obiekty danych i etykiety.*

## Graf wiedzy

Krajobraz jako graf wiedzy: 36 węzłów (10 aplikacji, 10 obiektów danych i 16 ramek) i 20 krawędzi, około 14 800 znaków w zapisie zwartym, czyli szacunkowo 4000 tokenów, na tyle mało, aby przeczytać całość. Nazwy stylów podróżują razem z nim, więc program może zadać pytanie, które obraz pokazuje tylko kolorem: sześć z dziesięciu obiektów danych to `Data Object Restricted`.

<ExampleKnowledgeViewer light="/examples/application-landscape-from-leanix/knowledge-graph-viewer-light.html" dark="/examples/application-landscape-from-leanix/knowledge-graph-viewer-dark.html" title="Graf wiedzy krajobrazu aplikacji w przeglądarce Graph Modeler" :height="560" />

Zob. [kartę Graf wiedzy](/pl/docs/knowledge-graph/).

## Pobieranie

<ExampleDownload file="/examples/application-landscape-from-leanix/leanix-example.zip" size="51 KB">
Projekt, arkusz kalkulacyjny, diagram i graf wiedzy.
</ExampleDownload>

Projekt wymaga Graph Modeler 1.10.0 lub nowszego, ponieważ jego symbole zastępcze wybierają z list.

Wszystkie dane są syntetyczne i wygenerowane przez AI, nie skopiowano ich z żadnego systemu klienta ani pliku przykładowego, i można je swobodnie używać, zmieniać i udostępniać. Ich kolumny odpowiadają publicznie udokumentowanemu metamodelowi SAP LeanIX. Nazwy produktów i dostawców, takie jak SAP, LeanIX, Salesforce i Snowflake, są znakami towarowymi ich właścicieli i występują tylko jako przykładowe wartości.

Jeśli używasz Graph Modeler do pracy dla klientów, potrzebna jest [licencja komercyjna](/pl/pricing/); do nauki i własnych projektów jest bezpłatny.
