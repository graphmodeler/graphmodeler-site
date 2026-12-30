---
title: "Generowanie grafu wiedzy JSON z arkusza kalkulacyjnego"
description: "Zamień wiersze arkusza kalkulacyjnego w graf wiedzy JSON z węzłami, krawędziami, stylami i właściwościami, który mogą czytać programy i narzędzia AI. Plik tworzy Graph Modeler."
---

# Generowanie grafu wiedzy JSON z arkusza kalkulacyjnego

::: info Tłumaczenie
To tłumaczenie udostępniamy dla wygody. Wiążąca jest [wersja angielska](/docs/from-spreadsheet-to-knowledge-graph/).
:::

Diagram pokazuje graf człowiekowi. **Graf wiedzy** wyraża ten sam graf słowami i wartościami, w pliku JSON, który może przeczytać program, skrypt lub narzędzie AI: węzły, krawędzie,
czym jest każdy z nich oraz fakty o nich, takie jak zespół odpowiedzialny za aplikację albo jej krytyczność.

Graph Modeler tworzy ten plik z wierszy arkusza kalkulacyjnego. Wybierasz kolumny, a węzły, krawędzie i fakty z nich powstają. Ta strona zajmuje około dziesięciu minut.
Używa małego skoroszytu z aplikacjami i tym, od czego zależą, który możesz <a href="/examples/spreadsheet-to-knowledge-graph/applications.xlsx" download>pobrać</a>.
Aplikacje są zmyślone.

## Skoroszyt

Dwa arkusze. Arkusz `Applications` ma jeden wiersz dla każdej aplikacji:

| Application | Team | Criticality | Kind |
| --- | --- | --- | --- |
| Web app | Frontend | 2 | Service |
| API | Platform | 3 | Service |
| Auth | Platform | 3 | Service |
| Database | Data | 3 | Store |
| Cache | Platform | 1 | Store |
| Worker | Platform | 2 | Service |

Arkusz `Dependencies` ma jeden wiersz dla każdego połączenia:

| From | To |
| --- | --- |
| Web app | API |
| API | Auth |
| API | Database |
| API | Cache |
| Auth | Database |
| Worker | Database |

- **Application** nazywa węzły, a **Kind** mówi, czym jest każdy z nich.
- **Team** i **Criticality** to fakty. Będą towarzyszyć każdemu węzłowi jako jego **właściwości**.
- **From** i **To** to dwa końce każdej krawędzi.

## Tworzenie wierszy

1. Otwórz program Graph Modeler i naciśnij **Zapisz jako** w lewym panelu. Zapisz projekt w folderze, w którym leży skoroszyt, aby skoroszyt był zapamiętany tylko z nazwy. Przejdź na kartę **Mapowania**, wybierz **Wybierz plik…**, wskaż skoroszyt, wybierz arkusz `Applications` i naciśnij **OK**.
2. Wybierz **Węzeł**. Ustaw **Pozycję** na `Application`, a **Nazwę stylu** na `Kind`.
3. Otwórz **Więcej opcji**, a w nich **Właściwości**. Dodaj wiersz z nazwą `team` i kolumną `Team` oraz drugi z nazwą `criticality` i kolumną `Criticality`.
   Kolumna liczb jest zapisywana jako liczba, a kolumna tekstu jako tekst.
4. Naciśnij **Zapisz**. Jeśli program wyświetli listę stylów, które jeszcze nie istnieją, `Service` i `Store`, naciśnij **Dodaj je i zapisz**.
5. Naciśnij **Krawędź**. Naciśnij **Zmień…** i wybierz arkusz `Dependencies`. Ustaw **Pozycję** na `From`, a **Pozycję powiązaną** na `To`. Naciśnij **Zapisz**.
6. Naciśnij **Uruchom SQL** w lewym panelu. Wiersze pojawią się na karcie **Dane**, a diagram zostanie narysowany.

<img class="shot shot-light" src="/shots/kg-mappings-light.png" alt="Karta Mapowania z otwartym mapowaniem węzłów aplikacji: Pozycja i Etykieta to Application, Nazwa stylu to Kind, ustawione są dwie właściwości">
<img class="shot shot-dark" src="/shots/kg-mappings-dark.png" alt="Karta Mapowania w ciemnym motywie">

Pola mapowania, w tym [Właściwości](/pl/docs/mappings/#własciwosci), opisuje [karta Mapowania](/pl/docs/mappings/).

## Powiedz, co oznaczają rodzaje

Graf wiedzy jest więcej wart, gdy mówi, czym jest każdy rodzaj rzeczy. Styl niesie opis.

1. Otwórz kartę **Style**. Kliknij komórkę **Format** stylu `Service` i naciśnij ołówek, który otwiera styl w [Projektancie stylów](/pl/docs/designer/).
2. Wpisz **Opis**, na przykład `Aplikacja, która wykonuje pracę dla innych aplikacji lub dla ludzi`, i naciśnij **Zapisz w stylach**.
3. To samo zrób dla `Store`, na przykład `Baza danych lub pamięć podręczna, która przechowuje dane dla aplikacji`.

Opis trafia do pliku raz, razem ze stylem, a nie przy każdym węźle tego rodzaju. Zob. [Pierwsze kroki](/pl/docs/getting-started/#_4-powiedz-co-oznaczaja).

## Odczyt grafu wiedzy

Otwórz kartę **Graf wiedzy**. Plik tworzy program, więc Graphviz nie jest potrzebny. Przeglądarka pokazuje JSON jako tekst albo jako drzewo, które można otwierać i zamykać, a wiersz u dołu pokazuje,
ile zawiera znaków, tokenów, węzłów i krawędzi.

<img class="shot shot-light" src="/shots/kg-viewer-light.png" alt="Karta Graf wiedzy z tekstem JSON: format, wersja, style i pierwszy węzeł z właściwościami">
<img class="shot shot-dark" src="/shots/kg-viewer-dark.png" alt="Karta Graf wiedzy w ciemnym motywie">

Oto plik dla tego skoroszytu, skrócony do stylów, jednego węzła i jednej krawędzi:

```json
{
  "format": "RV-KGF",
  "version": "1.1",
  "directed": true,
  "source_workbook": "applications.json",
  "view": "All Styles",
  "export_datetime": "2026-12-18T15:38:46",
  "styles": {
    "Service": {
      "description": "An application that does work for other applications or for people",
      "type": "node"
    },
    "Store": {
      "description": "A database or a cache that holds data for the applications",
      "type": "node"
    },
    "edge": {
      "type": "edge"
    }
  },
  "nodes": [
    {
      "id": "API",
      "style": "Service",
      "label": {
        "value": "API",
        "type": "text"
      },
      "properties": {
        "team": "Platform",
        "criticality": 3
      }
    }
  ],
  "edges": [
    {
      "id": "Web app->API",
      "source": "Web app",
      "target": "API",
      "style": "edge"
    }
  ]
}
```

- `criticality` jest liczbą, a `team` tekstem, więc program może te liczby dodawać i porównywać.
- Plik ma na początku `format` i `version`. Jest zgodny z RV-KGF, którego schemat opublikowano pod adresem [github.com/jjlong150/rv-kgf](https://github.com/jjlong150/rv-kgf), więc program może polegać na pisemnej definicji.
- Plik podaje też, skąd pochodzi i kiedy został utworzony.

## Zapisanie go

Włącz drugi przycisk **Zapisz** w lewym panelu, ten z trzema połączonymi kropkami, i naciśnij **Publikuj**. Plik jest plikiem `.json` obok pozostałych.
Możesz też użyć **Kopiuj** lub **Zapisz jako plik** na karcie Graf wiedzy. Ustawienie **Układ Grafu wiedzy** wybiera plik zwarty albo wcięty, a zwarty jest najmniejszy.
Aby plik był jeszcze mniejszy, przycisk [Uwzględnij](/pl/docs/knowledge-graph/#pomijanie-etykiet-i-podpowiedzi) na tej karcie pomija etykiety lub podpowiedzi, których odbiorca nie potrzebuje, i pokazuje, ile tokenów kosztuje każda z nich.

## Przekazanie go narzędziu AI

Wklej plik do czatu i zadaj pytanie, na które obraz odpowiedziałby tylko po obejrzeniu: *Które aplikacje zależą od Database?*, *Które aplikacje zespołu Platform mają krytyczność 3?* Plik
podaje każdy fakt słowami i wartościami, więc odpowiedź pochodzi z danych, a nie ze zgadywania na podstawie obrazu. Liczba tokenów u dołu karty mówi, czy plik zmieści się w żądaniu.

## Ograniczenia

- Właściwości to fakty, które wybierasz. Graph Modeler ich nie zgaduje, a kolumna, której nie zmapujesz, nie trafia do pliku.
- Graph Modeler jest bezpłatny do użytku osobistego, edukacyjnego, badawczego oraz innych celów niekomercyjnych. Do pracy zob. [Ceny](/pl/pricing/).

## Dalej

- Przeczytaj więcej o każdej części pliku: [karta Graf wiedzy](/pl/docs/knowledge-graph/).
- Zobacz większy graf w przykładzie: [Krajobraz aplikacji z LeanIX](/pl/examples/application-landscape-from-leanix/).
- Zacznij od innego źródła: [Graf z pliku CSV](/pl/docs/from-csv/), [Graf z arkusza Excel](/pl/docs/from-spreadsheet/) lub [Graf z bazy danych SQLite](/pl/docs/from-sqlite/).
