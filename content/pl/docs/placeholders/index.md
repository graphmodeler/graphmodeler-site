---
title: "Symbole zastępcze"
description: "Symbole zastępcze to słowa w nawiasach klamrowych, takie jak {label}, które Graph Modeler zastępuje podczas budowania grafu. Zobacz, które są wbudowane i jak tworzyć własne."
---

# Symbole zastępcze

**Symbol zastępczy** to słowo w nawiasach klamrowych, na przykład `{label}`, które Graph Modeler zastępuje wartością podczas budowania grafu. Dzięki nim jeden
fragment tekstu służy wielu wierszom: styl może otoczyć każdą etykietę tym samym znacznikiem, a zapytanie może numerować swoje wiersze i klastry.

Ta strona wymienia wbudowane symbole zastępcze, mówi, gdzie działa każdy z nich, i pokazuje, jak tworzyć własne.

- Wszystkie symbole zastępcze zapisuje się tak samo, `{nazwa}`.
- Wielkość liter nie ma znaczenia: `{Label}` to to samo co `{label}`.

::: tip Pomyłkę łatwo zauważyć
Symbol zastępczy, którego nic nie zastępuje, pozostaje taki, jak go wpisano.
:::

## Gdzie działają symbole zastępcze

| Gdzie | Symbole zastępcze | Zastępowane przez |
| --- | --- | --- |
| **Format** stylu na karcie [Style](/pl/docs/styles/) | `{label}`, `{xlabel}`, `{taillabel}`, `{headlabel}` | Własny tekst wiersza |
| Każda etykieta lub podpowiedź i każda wartość w kolumnie **Atrybuty** wiersza lub w Formacie stylu, klastra lub grafu, a także natywne wiersze DOT | `{view}`, `{project}` | Rysowany widok i nazwę projektu |
| Wartości zwracane przez zapytanie na karcie [SQL](/pl/docs/sql/) | `{rsc}`, `{clc}`, `{scc}`, `{level}`, `{step}` | Liczbę |
| Zapytanie szczegółowe `ITERATE` | `{id}` | Przetwarzany identyfikator |
| Zapytania po wierszu `SET PLACEHOLDER` | `{nazwa}`, dla nazwy, którą wybierzesz | Wartość, którą mu nadałeś |
| Nazwy plików zapisywanych przez [Publikuj](/pl/docs/publishing/) i prefiks podawany w wierszu `PUBLISH` | `{prefix}`, `{view}`, `{version}`, `{date}` i inne | Części nazwy |

Dalsza część strony omawia pierwsze pięć. Symbole zastępcze nazw plików mają własną tabelę na stronie
[Publikowanie](/pl/docs/publishing/#szablon).

## W etykietach

**Format** stylu może ustawiać etykietę dla elementów, które go używają. Jeśli format zawiera `{label}`, trafia tam etykieta wiersza i w ten sposób
styl umieszcza tę samą ramkę wokół każdej etykiety, na przykład pogrubione słowo, nawias lub obraz:

```text
shape=box label="Team: {label}"
```

Wiersz z etykietą `Billing` jest wtedy rysowany jako `Team: Billing`. Te cztery symbole zastępcze to:

| Symbol zastępczy | Jest zastępowany przez |
| --- | --- |
| `{label}` | **Etykietę** wiersza |
| `{xlabel}` | **Etykietę zewnętrzną** wiersza |
| `{taillabel}` | **Etykietę początku** wiersza, na krawędzi |
| `{headlabel}` | **Etykietę końca** wiersza, na krawędzi |

Można ich używać w etykiecie, etykiecie zewnętrznej, etykiecie początku, etykiecie końca lub podpowiedzi stylu. Są najbardziej przydatne w etykietach podobnych do HTML, gdzie
tabela może umieścić obraz obok tekstu:

```text
label=<<table border="0" cellborder="0"><tr><td><img src="server.png"/></td><td>{label}</td></tr></table>>
```

### Widok i projekt

| Symbol zastępczy | Jest zastępowany przez |
| --- | --- |
| `{view}` | Nazwę rysowanego widoku |
| `{project}` | Nazwę projektu, taką jak w polu Nazwa projektu |

Działają bez względu na to, skąd pochodzi tekst:

- w każdej etykiecie i podpowiedzi: we własnej **Etykiecie**, **Etykiecie zewnętrznej** i **Podpowiedzi** wiersza, w Formacie stylu, w etykiecie klastra i w etykiecie samego grafu, którą podaje wiersz ze słowem kluczowym `graph`;
- w wartościach kolumny **Atrybuty** i Formatu stylu, więc `URL="{view}.html"` działa;
- w kodzie DOT, który wiersz natywny (`>` w kolumnie **Pozycja**) zapisuje bez zmian, więc wiersz z `label="{view}"` w kolumnie **Etykieta** nadaje grafowi tytuł.

::: tip Nadaj każdemu diagramowi tytuł z jego widokiem
Wiersz `graph` z etykietą `Mapa sieci: {view}` nadaje każdemu diagramowi tytuł z jego widokiem, a **Publikuj wszystkie widoki** zapisuje każdy plik z jego własnym tytułem.
:::

Są wyliczane podczas rysowania grafu, więc przełączenie widoku od razu je zmienia. Te same słowa są używane podczas tworzenia
[grafu wiedzy](/pl/docs/knowledge-graph/), więc etykiety w nim zgadzają się z diagramem.

[Podgląd](/pl/docs/styles/) stylu na karcie Style nie ma wiersza, z którego mógłby wziąć etykietę, więc pokazuje symbol zastępczy tak, jak go wpisano.

## W wartościach zapytania SQL

Zapytanie na karcie SQL może numerować wiersze, które tworzy, i klastry, które zakłada. Wpisz symbol zastępczy w dowolnej wartości tekstowej wyniku,
a numer zostanie tam wstawiony podczas tworzenia wierszy.

| Symbol zastępczy | Jest zastępowany przez |
| --- | --- |
| `{rsc}` | Pozycję wiersza w wynikach jego instrukcji: 1 dla pierwszego, 2 dla drugiego. Każda instrukcja zaczyna znów od 1. Licznik jest kontynuowany w zapytaniach szczegółowych `ITERATE`. |
| `{clc}` | Numer klastra. Przy kolumnach `Cluster1`, `Cluster2` i głębszych jest to bieżąca suma klastrów otwartych do tej pory, na każdym poziomie. |
| `{scc}` | Numer podklastra w jego klastrze, zaczynany od 1 w każdym klastrze. Przy kolumnach `Cluster1`, `Cluster2` i głębszych jest to numer klastra wśród klastrów jego poziomu w obrębie rodzica. |
| `{level}` | Głębokość klastra przy kolumnach `Cluster1`, `Cluster2` i głębszych: 1 dla najbardziej zewnętrznego. |
| `{step}` | Numer w pętli `ENUMERATE`, gdy przechodzi od `START AT` do `STOP AT`. |
| `{id}` | W zapytaniu `SQL FOR DATA` instrukcji `ITERATE` przetwarzany identyfikator. |

| Symbol zastępczy | Gdzie można go użyć |
| --- | --- |
| `{rsc}`, `{step}` | W dowolnej wartości. |
| `{clc}`, `{scc}` | W kolumnach klastrów: `Cluster Style Name` i `Cluster Attributes` oraz w tych samych dwóch kolumnach podklastrów. Gdy klastry są zapisane jako `Cluster1`, `Cluster2` i głębsze, także w każdej kolumnie klastra i w wartościach wierszy. |

::: info {view} i {project} czekają na rysowanie
`{view}` lub `{project}` w wartości nie jest zastępowane przez zapytanie. Trafia do wiersza tak, jak je wpisano, i jest zastępowane podczas rysowania grafu, więc każdy widok pokazuje własną nazwę.
:::

### Przykłady

```sql
SELECT [Task] AS [Item], 'sortv={rsc}' AS [Attributes] FROM [plan$]
```

Każdy węzeł dostaje `sortv` ustawione na swoją pozycję w wynikach, więc układy, które według niego sortują, zachowują kolejność arkusza.

```sql
SELECT [Name] AS [Item], [Region] AS [Cluster], 'sortv={clc}' AS [Cluster Attributes] FROM [sites$]
```

Klaster każdego regionu dostaje `sortv` ustawione na własny numer.

```sql
SELECT TRUE AS [ENUMERATE], MIN(CLng([Year])) AS [START AT], MAX(CLng([Year])) AS [STOP AT],
       1 AS [STEP BY], '{step}' AS [Item], '{step}' AS [Label]
FROM [shells$]
```

Jeden węzeł dla każdego roku, od najwcześniejszego w arkuszu do najpóźniejszego.

- [Generowanie sekwencji liczb](/pl/docs/sql-extensions/enumerate/) mówi więcej o `ENUMERATE`, a [Iteracja zapytań](/pl/docs/sql-extensions/iterate/) o `ITERATE`.
- [Numerowanie wierszy i klastrów](/pl/docs/sql-extensions/counters/) pokazuje liczniki w działaniu: zachowywanie kolejności i nadawanie każdemu klastrowi stylu.

### Zapis z narzędzia Excel

::: info Stary zapis nadal działa
Narzędzie Excel zapisywało trzy liczniki między znakami procentu: `%clc%`, `%scc%` i `%rsc%`. Graph Modeler zapisuje je w nawiasach klamrowych, jak wszystkie
pozostałe, a stary zapis nadal działa wszędzie tam, gdzie działa nowy.
:::

- Skrypt z narzędzia Excel nie wymaga zmian.
- Projekt lub plik wymiany, który ma stary zapis w ustawieniach, dostaje nowy podczas otwierania.
- Możesz używać obu, ale to nawiasy klamrowe warto zapamiętać.

## Własne symbole zastępcze

Wiersz skryptu SQL może zdefiniować własny symbol zastępczy:

```sql
SET PLACEHOLDER year = 2026
```

Od tej chwili każde `{year}` w **zapytaniach** po tym wierszu jest zastępowane przez `2026` przed uruchomieniem zapytania:

```sql
SELECT [Name] AS [Item] FROM [sales$] WHERE [Year] = {year}
```

Dzięki temu wartość, która się zmienia, na przykład rok lub miesiąc do obejrzenia, jest w jednym miejscu na początku skryptu.

::: warning Zastąpienie to zwykły tekst
Zapisz wartość tak, jak potrzebuje jej zapytanie: `'West'` z cudzysłowami dla wartości tekstowej i bez cudzysłowów dla liczby.
:::

- Późniejszy wiersz `SET PLACEHOLDER` z tą samą nazwą zastępuje wartość dla wierszy, które po nim następują.
- Zdefiniowane przez Ciebie symbole zastępcze działają w zapytaniach, a nie w wartościach, które zapytania zwracają.

### Wybór z listy

Symbol zastępczy może wskazywać **listę** opcji, tak że panel po lewej pokazuje je do wyboru zamiast pola do wpisywania. Listę tworzy się na karcie [Mapowania](/pl/docs/mappings/#listy), z kolumny pliku z danymi albo wpisując, a pole **Lista** formularza symbolu zastępczego ją wskazuje. Formularz zapisuje wiersze komentarza nad symbolem zastępczym:

```sql
-- Aplikacja:
-- @list Applications
-- @several
SET PLACEHOLDER application = Okta Identity Cloud
```

`@list` podaje nazwę listy, a `@several`, które jest opcjonalne, pozwala wybrać więcej niż jedną opcję. Te dwa wiersze nigdy nie są częścią pytania, które zadaje pole, a dla skryptu są zwykłymi komentarzami, więc symbol zastępczy napisany ręcznie i utworzony w formularzu to to samo.

- Przy jednej wartości wartością jest to, co wybrała osoba.
- Przy kilku wartością jest lista rozdzielona przecinkami, na przykład `Bakerloo,DLR`, którą czyta filtr ustawiony na „jest jednym z”. Opcja z przecinkiem jest umieszczana w cudzysłowie.
- Opcja **(All)**, z wpisu `*=(All)`, to wartość `*`, która zostawia każdy wiersz.
- Wpisana wartość jest przechowywana na komputerze, a wartość, której nie ma już na liście, zostaje, oznaczona **(nie ma na liście)**, i można ją zastąpić.
- To, co widzi osoba, opisuje [Pole z listą](/pl/docs/left-pane/#pole-z-lista).

### Niech kliknięcie wybiera wartość

Symbol zastępczy można oznaczyć tak, aby kliknięcie węzła na diagramie wybierało jego wartość. Kliknięcie ustawia symbol zastępczy na nazwę węzła, czyli tekst w kolumnie **Item** jego wiersza, i uruchamia skrypt ponownie. W ten sposób można poruszać się po schemacie organizacyjnym albo przechodzić od aplikacji do jej sąsiadów, nic nie wpisując.

Na karcie [Mapowania](/pl/docs/mappings/#symbole-zastepcze) zaznacz **Kliknięcie węzła na diagramie wybiera tę wartość** i wybierz **Wszystkie węzły** albo **Tylko węzły tych stylów** i zaznacz style. Formularz zapisuje jeszcze jeden wiersz komentarza nad symbolem zastępczym:

```sql
-- Employee:
-- @click Department,Department Above,Department Below
SET PLACEHOLDER id_number = EID-0589
```

Samo `-- @click` oznacza każdy węzeł. Po nim style są oddzielone przecinkami, a nazwę stylu, która ma w sobie przecinek, zapisuje się w cudzysłowie.

- Kliknięciem może być wybierany tylko jeden symbol zastępczy skryptu. Drugi zostanie odrzucony przy zapisie.
- Wartością jest nazwa węzła, ten sam tekst, który wpisuje się dla niego w lewym panelu, więc zapytanie, które wyszukuje nazwę w danych, znajduje węzeł ponownie.
- Skrypt, który nie znajduje niczego dla nazwy, nie tworzy wierszy, a diagram o tym mówi. Wybierz tylko style, których nazwy skrypt potrafi wyszukać, aby kliknięcie czegokolwiek innego nic nie robiło.
- Zob. [kartę Diagram](/pl/docs/diagram/#klikanie-wezłow), aby dowiedzieć się, co widzi osoba, która klika.

### Inne miejsca, które ich używają

| Gdzie | Co robi |
| --- | --- |
| Karta [Mapowania](/pl/docs/mappings/#symbole-zastepcze) | Zapisuje wiersz `SET PLACEHOLDER` z formularza, z pytaniem w komentarzu nad nim. Filtr może tam używać symbolu zastępczego jako wartości. |
| [Lewy panel](/pl/docs/left-pane/#parametry) | Pokazuje pole dla każdego z Twoich symboli zastępczych, więc możesz wypróbować wartość i uruchomić skrypt bez opuszczania bieżącej karty. |
| [Tryb prosty](/pl/docs/simple-mode/) | Te same pola są sposobem, w jaki osoba, która tylko uruchamia model, podaje jego wartości. |
| Karta [Diagram](/pl/docs/diagram/#klikanie-wezłow) | Kliknięcie węzła może wybierać wartość, a przyciski Wstecz i Naprzód prowadzą po klikniętych węzłach. Zob. [Niech kliknięcie wybiera wartość](#niech-klikniecie-wybiera-wartosc). |
