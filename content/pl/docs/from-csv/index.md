---
title: "Rysowanie grafu z pliku CSV bez programowania"
description: "Zamień plik CSV z połączeniami w diagram grafu bez pisania kodu: wybierz kolumny w programie Graph Modeler i opublikuj go jako SVG, PNG lub PDF."
---

# Rysowanie grafu z pliku CSV bez programowania

::: info Tłumaczenie
To tłumaczenie udostępniamy dla wygody. Wiążąca jest [wersja angielska](/docs/from-csv/).
:::

Plik CSV, w którym każdy wiersz opisuje jedno połączenie, jest już grafem. Graph Modeler wczytuje go, pozwala wskazać, które kolumny to dwa końce
każdego połączenia, i rysuje graf za pomocą Graphviz. Wybierasz kolumny w formularzu. Nie piszesz kodu, DOT ani SQL, a z ciekawości możesz przeczytać
SQL, który formularz tworzy.

Ta strona zajmuje kilka minut. Używa małego pliku z usługami, które się nawzajem wywołują, i który możesz [pobrać](/examples/csv-to-graph/service-calls.csv).

## Plik

Każdy wiersz to jedno połączenie. Pierwszy wiersz zawiera nazwy kolumn.

```csv
From,To,Relationship
Web app,API,calls
API,Auth,calls
API,Database,reads and writes
API,Cache,reads
API,Queue,publishes to
Auth,Database,reads
Worker,Queue,consumes
Worker,Database,writes
```

- **From** i **To** to dwa końce połączenia. Stają się węzłami, a połączenie staje się krawędzią od pierwszego do drugiego.
- **Relationship** jest opcjonalna. Staje się tekstem rysowanym na krawędzi.
- Pliki rozdzielane tabulatorami (TSV) działają tak samo.

Jeśli Twoje dane są w programie Excel lub LibreOffice, kroki są takie same: karta Mapowania czyta pliki `.xlsx` i `.ods` oraz bazy danych Access i SQLite tak samo jak CSV. Zob. [Wybór pliku](/pl/docs/mappings/#wybor-pliku).

## Tworzenie grafu

1. Otwórz program Graph Modeler i naciśnij **Zapisz jako** w lewym panelu. Zapisz projekt w folderze, w którym leży plik CSV. Plik obok pliku projektu jest zapamiętywany tylko z nazwy, więc projekt działa nadal po przeniesieniu folderu.
2. Przejdź na kartę **Mapowania**, wybierz **Wybierz plik…** i wskaż plik CSV. Okno pokazuje plik i jego pierwsze pięć wierszy, aby można było sprawdzić, czy to właściwy plik. Naciśnij **OK**.
3. Wybierz u góry karty **Krawędź**. Ustaw **Pozycję** na `From`, a **Pozycję powiązaną** na `To`. Ustaw **Etykietę** na `Relationship`, aby krawędzie niosły swój tekst. Naciśnij **Zapisz**.
4. Naciśnij **Węzeł**. Pola zostają takie, jakie były, więc ustaw **Etykietę** na `(brak kolumny)`, bo inaczej węzły byłyby nazwane od relacji. Zostaw **Pozycję** jako `From` i naciśnij **Zapisz**. To węzły, od których zaczyna się połączenie.
5. Naciśnij **+**, co rozpoczyna kolejne mapowanie węzłów. Ustaw **Pozycję** na `To` i naciśnij **Zapisz**. To węzły, na których połączenie się kończy. Węzeł występujący w obu mapowaniach jest tworzony raz, ponieważ opcja **Użyj każdej pozycji tylko raz** jest włączona dla węzłów.
6. Naciśnij **Uruchom SQL** w lewym panelu. Wiersze pojawią się na karcie **Dane**, a graf zostanie narysowany.

<img class="shot shot-light" src="/shots/csv-mappings-light.png" alt="Karta Mapowania z trzema mapowaniami na liście po lewej, krawędzią i dwoma węzłami, oraz edytorem jednego z nich po prawej">
<img class="shot shot-dark" src="/shots/csv-mappings-dark.png" alt="Karta Mapowania w ciemnym motywie">

Trzy mapowania, jedno dla krawędzi i po jednym dla każdego końca, to sposób, w jaki powstaje większość grafów z tabeli. Strona Mapowania wyjaśnia to w części
[Krawędzie i ich węzły](/pl/docs/mappings/#krawedzie-i-ich-wezły).

::: tip Zapisz nie uruchamia skryptu
**Zapisz** tylko zapisuje mapowanie. Graf pojawia się po naciśnięciu **Uruchom SQL**.
:::

Tak wygląda graf, który powstaje, z karty Diagram, opublikowany jako SVG:

<ExampleDiagram image="/examples/csv-to-graph/service-calls.svg" alt="Siedem usług i magazynów danych połączonych strzałkami, z których każda ma etykietę mówiącą, co robi wywołanie, na przykład calls, reads lub publishes to" caption="Wywołania usług narysowane z pliku CSV." />

## Podgląd i zmiany

- Otwórz kartę **Diagram**. Przyciski nad obrazem zmieniają silnik układu, kierunek i prowadzenie krawędzi, więc wypróbuj kilka. Od lewej do prawej łatwiej czytać łańcuch wywołań. Zob. [Karta Diagram](/pl/docs/diagram/).
- Aby nadać niektórym węzłom inny wygląd, dodaj do pliku kolumnę, na przykład `Kind` z wartościami `service` i `store`, i użyj jej jako **Nazwy stylu** mapowania węzłów. Style tworzy się w [Projektancie](/pl/docs/designer/). Każdy węzeł tego stylu podąża za nim.

## Wyprowadzenie obrazu

W lewym panelu, w części **Publikuj**, wybierz, gdzie trafią pliki i co zapisać, a następnie naciśnij **Publikuj**.

- Diagram może być plikiem SVG, PNG, PDF i innym. Graphviz dołączony do programu zapisuje SVG; PNG i PDF wymagają [zainstalowanego Graphviz](/pl/download/#zainstaluj-graphviz).
- Ten sam graf można zapisać jako [graf wiedzy](/pl/docs/knowledge-graph/) w formacie JSON, dla narzędzi AI i analitycznych, oraz jako kod źródłowy DOT.

Zob. [Publikowanie](/pl/docs/publishing/).

## Ograniczenia

- Pierwszy wiersz pliku jest zawsze odczytywany jako nazwy kolumn. W pliku bez wiersza nagłówka trzeba go dodać.
- Plik CSV lub TSV zawierający więcej niż około 5 milionów komórek jest odrzucany z komunikatem, który mówi, co zrobić. Zob. [Zbyt duży plik](/pl/docs/sql/#plik-ktory-jest-za-duzy).
- Graph Modeler jest bezpłatny do użytku osobistego, edukacyjnego, badawczego oraz innych celów niekomercyjnych. Do pracy zob. [Ceny](/pl/pricing/).

## Dalej

- Narysuj graf na nowy miesiąc: zastąp plik CSV nowym o tej samej nazwie i naciśnij **Uruchom SQL**. Mapowania pozostają takie same.
- Wybierz, które wiersze rysować, albo posortuj je lub ogranicz, w części **Więcej opcji** na [karcie Mapowania](/pl/docs/mappings/#wiecej-opcji).
- Grupuj wiersze w ramki za pomocą [klastrów](/pl/docs/sql-extensions/clusters/).
