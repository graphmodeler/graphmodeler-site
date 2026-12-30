---
description: "Opublikuj wiersze i style jako graf wiedzy: plik JSON z węzłami, krawędziami, stylami i właściwościami, który mogą czytać programy i narzędzia AI."
---

# Karta Graf wiedzy

Te same wiersze i style, które tworzą diagram, można też opublikować jako **graf wiedzy**: plik JSON, który wymienia węzły,
krawędzie i style wraz z właściwościami, które do nich dołączyłeś.

Jest przeznaczony do czytania przez programy oraz przez narzędzia AI, którym chcesz zadawać pytania o swój graf, bo słowami i wartościami podaje to, co obraz tylko pokazuje.

::: info Graphviz nie jest potrzebny
Graf wiedzy tworzy sama aplikacja.
:::

<img class="shot shot-light" src="/shots/knowledge-graph-light.png" alt="Karta Graf wiedzy z przeglądarką pokazującą JSON">
<img class="shot shot-dark" src="/shots/knowledge-graph-dark.png" alt="Karta Graf wiedzy w ciemnym motywie">

## Przeglądarka

Karta pokazuje graf wiedzy dla widoku wybranego w lewym panelu, w tym samym wyglądzie co reszta aplikacji, jasnym lub ciemnym.

| Element | Działanie |
| --- | --- |
| **Surowy (numery wierszy)** | Pokazuje JSON jako tekst. |
| **Drzewo (zwijane)** | Pokazuje go jako drzewo, które można rozwijać i zwijać. |
| **Uwzględnij** | Wybiera, które etykiety i podpowiedzi ma Graf wiedzy. Zob. [Pomijanie etykiet i podpowiedzi](#pomijanie-etykiet-i-podpowiedzi). |
| Menu **Kopiuj** | **Kopiuj surowy** i **Kopiuj sformatowany** umieszczają tekst w schowku, w postaci zwartej lub z wcięciami. |
| Menu **Zapisz jako plik** | **Zapisz surowy do pliku** i **Zapisz sformatowany do pliku** zapisują go do pliku. |
| **Ctrl+F** | Otwiera pasek wyszukiwania, ten sam co na innych kartach. |

### Wyszukiwanie

- Wyszukiwanie znajduje tekst w widoku surowym według wierszy, a w drzewie według kluczy i wartości, rozwijając gałęzie, aby pokazać trafienie.
- **Enter** i **F3** przechodzą do następnego trafienia, a **Esc** zamyka pasek. Zob. [Znajdź i zamień](/pl/docs/find-and-replace/).
- Karta służy do czytania, więc nie ma funkcji Zamień.

### Wiersz liczników

Wiersz u dołu pokazuje liczbę znaków, szacunkową liczbę tokenów, którą policzy narzędzie AI, liczbę wierszy oraz liczby węzłów i krawędzi.

- Każda z nich ma nazwę obok ikony, gdy przeglądarka ma 760 pikseli szerokości lub więcej; w przeciwnym razie wskaż ją, aby zobaczyć nazwę.
- Liczby są grupowane tak, jak grupuje je Twój język, na przykład 36 861.

::: tip Czy zmieści się w zapytaniu?
Szacunek tokenów to mniej więcej cztery znaki na token, plus osiem procent. Pomaga ocenić, czy plik zmieści się w zapytaniu.
:::

Wszystko, co zostało pominięte, na przykład wiersz, którego styl nie jest używany w wybranym widoku, jest wymienione w lewym panelu w sekcji **Komunikaty Grafu
wiedzy**, z numerem wiersza.

## Pomijanie etykiet i podpowiedzi

Graf wiedzy dla narzędzia AI często potrzebuje mniej niż obraz. **Uwzględnij**, w wierszu przycisków, wyświetla etykiety i podpowiedzi węzłów, krawędzi i klastrów. Odznacz którąś, aby pominąć ją w pliku. Diagram ją zachowuje.

<img class="shot shot-light" src="/shots/kg-include-light.png" alt="Lista przycisku Uwzględnij: każdy rodzaj etykiety i podpowiedzi z polem i szacowaną liczbą tokenów, układ pliku i liczba znaków, które dodają odstępy" style="max-width: 340px">
<img class="shot shot-dark" src="/shots/kg-include-dark.png" alt="Lista przycisku Uwzględnij w ciemnym motywie" style="max-width: 340px">

- Obok każdej pozycji jest szacowana liczba tokenów, które dodaje ona w tym widoku, albo informacja, że nie ma jej w tych danych.
- U dołu jest **Układ Grafu wiedzy** dla publikowanych plików. Przy układzie z wcięciami osobny wiersz podaje, ile znaków dodają odstępy. Liczniki u dołu karty dotyczą postaci zwartej.
- Wybór jest zapisywany w projekcie, więc korzystają z niego **Publikuj**, **Kopiuj** i **Zapisz jako plik**, a **Cofnij** przywraca poprzedni.
- To kolumna **Graf wiedzy** w tabeli [Etykiety i podpowiedzi](/pl/docs/settings/#etykiety-i-podpowiedzi) na karcie Ustawienia.
- W [trybie prostym](/pl/docs/simple-mode/), który nie zmienia modelu, przycisku **Uwzględnij** nie ma.

## Co jest w pliku

```json
{
  "format": "RV-KGF",
  "version": "1.1",
  "directed": true,
  "view": "All Styles",
  "styles": {
    "Step": {
      "description": "A step in the process",
      "type": "node",
      "properties": { "owner": "Fulfillment team", "criticality": 3, "automated": true }
    }
  },
  "nodes": [
    { "id": "Order received", "style": "Step", "label": { "value": "Order received", "type": "text" } }
  ],
  "edges": [
    { "id": "Order received->Credit check", "source": "Order received", "target": "Credit check", "style": "Flow" }
  ]
}
```

| Klucz | Co zawiera |
| --- | --- |
| `styles` | Każdy używany styl, z opisem, rodzajem i właściwościami ustawionymi w stylu. |
| `nodes` | Jeden wpis dla każdego węzła i jeden dla każdego klastra, który mówi, w którym klastrze się znajduje. |
| `edges` | Jeden wpis dla każdej krawędzi, z jej etykietami. |
| `properties` | **Właściwości** wiersza lub stylu, z zachowanymi typami. Właściwości stylu są wymienione przy stylu, a właściwości węzła lub krawędzi należą do nich samych. |
| `source_workbook` | Skąd pochodzi plik: nazwa pliku projektu albo nazwa projektu, gdy projekt nie jest jeszcze zapisany. |

- W `properties` sama liczba jest liczbą, `true` i `false` są wartościami logicznymi, a wartość w cudzysłowie jest tekstem.
- Nazwa `source_workbook` pochodzi z [narzędzia Excel](/pl/docs/from-excel/), z którego wyrosła ta aplikacja. Jest tam też czas utworzenia pliku.

## Skąd pochodzi każda część

| W pliku | Pochodzi z |
| --- | --- |
| `description` stylu | **Opis** stylu, na karcie [Style](/pl/docs/styles/) i w [Projektancie stylów](/pl/docs/designer/#opis-i-własciwosci). |
| `type` stylu | **Rodzaj stylu**: węzeł, krawędź, klaster i tak dalej. |
| `properties` stylu | **Właściwości** stylu. |
| `id`, `label` i `style` węzła | **Pozycja**, **Etykieta** i **Nazwa stylu** wiersza na karcie [Dane](/pl/docs/data/). |
| `source`, `target` i `style` krawędzi | **Pozycja**, **Pozycja powiązana** i **Nazwa stylu** wiersza. |
| `properties` węzła lub krawędzi | **Właściwości** wiersza, które należą do tego jednego węzła lub tej jednej krawędzi. |

## Format

Plik jest zgodny z formatem **Relationship Visualizer Knowledge Graph Format (RV-KGF)**. Jego schemat i przykłady są opublikowane pod adresem
[github.com/jjlong150/rv-kgf](https://github.com/jjlong150/rv-kgf), a pola `format` i `version` na początku każdego pliku go wskazują.

Dzięki temu program, który czyta plik, albo polecenie, które opisuje go narzędziu AI, może opierać się na spisanej definicji, a nie na domysłach.

Narzędzie Excel, [Relationship Visualizer](/pl/docs/from-excel/) (zwane też Excel to Graphviz), zapisuje ten sam format. Oba narzędzia tworzą
pliki, które można porównywać, a plik z każdego z nich może czytać ten sam program.

## Zapisywanie pliku

Włącz w lewym panelu drugi przycisk **Zapisz**, ten z trzema połączonymi kropkami, i naciśnij **Publikuj**. Plik jest plikiem `.json` obok pozostałych.

- Ustawienie **Układ Grafu wiedzy** pozwala wybrać między plikiem zwartym a plikiem z wcięciem o dwie lub cztery spacje. Nowy projekt zapisuje plik zwarty.
- Zwarty jest najmniejszy, co ma znaczenie dla tego, co dostaje narzędzie AI.

::: info Publikuj odrzuca kolidującą nazwę
Publikuj nie nadpisze otwartego pliku projektu ani pliku `.json`, który nie jest grafem wiedzy, więc kolidująca nazwa jest odrzucana,
a nie zastępowana.
:::

## Właściwości czynią go użytecznym

Diagram potrzebuje tylko nazw i połączeń. Graf wiedzy jest wart więcej, gdy każdy węzeł i każda krawędź mówią, czym są, kto jest ich właścicielem, jak bardzo są
krytyczne i tak dalej.

Dodaj te informacje jako właściwości: w stylu, gdy wszystkie elementy danego rodzaju je mają, a w wierszu, gdy są szczególne, a plik je przeniesie.

| Gdzie | Co zawiera | Przykład |
| --- | --- | --- |
| Opis w każdym stylu | Czym jest dany rodzaj elementu, aby czytelnik albo narzędzie AI, które pytasz, miał słowa, a nie tylko kształt. | "Krok procesu" |
| Właściwości stylu | To, co mają wszystkie elementy danego rodzaju. | `owner="Finance"`, `layer="database"`, `criticality=3` |
| Właściwości wiersza | To, co jest szczególne dla jednego węzła lub jednej krawędzi. | `rpo_hours=4`, `last_reviewed="2026-09-30"` |

::: tip Wpisz wartość tak, jak ma być odczytana
Sama liczba jest liczbą, a `true` jest wartością prawda/fałsz, więc program może je dodawać i porównywać. Umieść wartość w cudzysłowie, aby pozostała tekstem.
:::

[Projektant stylów](/pl/docs/designer/#opis-i-własciwosci) ma małą siatkę na właściwości stylu, a kolumna **Właściwości** kart
[Dane](/pl/docs/data/) i [Style](/pl/docs/styles/) ma ten sam ołówek.

Używaj tych samych nazw w każdym stylu i wierszu dla tego samego rodzaju faktu, aby plik można było przeszukiwać i porównywać.
