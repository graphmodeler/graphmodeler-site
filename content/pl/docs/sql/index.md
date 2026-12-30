---
description: "Buduj wiersze grafu z zapytań SQL do skoroszytów Excel i LibreOffice, plików CSV oraz baz danych Access i SQLite."
---

# Karta SQL

Karta SQL buduje wiersze karty Dane z zapytań, więc graf może powstać z danych, które już przechowujesz w arkuszu kalkulacyjnym, pliku CSV lub
pliku bazy danych. **Uruchom SQL**, w [lewym panelu](/pl/docs/left-pane/#uruchom-sql) (a na tej karcie także **Ctrl+Enter**), wykonuje wiersze po kolei i zastępuje wiersze karty Dane jednym krokiem, który przywraca **Cofnij**.

<img class="shot shot-light" src="/shots/sql-light.png" alt="Karta SQL po uruchomieniu, z oznaczeniem obok każdego wiersza">
<img class="shot shot-dark" src="/shots/sql-dark.png" alt="Karta SQL w ciemnym motywie">

Każdy wiersz skryptu to polecenie albo zapytanie: `SELECT` lub `WITH`, które do niego prowadzi.

Przyciski na końcu wiersza przesuwają go w górę lub w dół, dodają wiersz poniżej albo go usuwają. Przeciągnij sześć kropek przed nimi, aby
przenieść wiersz dalej za jednym razem; linia pokazuje, gdzie trafi, a **Esc** go cofa.

::: tip Nie musisz pisać tych wierszy
Karta [Mapowania](/pl/docs/mappings/) tworzy wiersz z wybranych kolumn, a ołówek przy takim wierszu otwiera go tam. Na tej karcie skrypt jest uruchamiany.
:::

## Skąd pochodzą dane

| Format | Rozszerzenie | Jak czyta go Graph Modeler | Najważniejsze zastrzeżenia |
| --- | --- | --- | --- |
| Skoroszyty Excel i LibreOffice | `.xlsx`, `.ods` | Każdy arkusz jest tabelą nazwaną tak jak on, a jego pierwszy wiersz podaje nazwy kolumn: `FROM [Steps$]` lub `FROM [Steps]`. | Skoroszyt zapisany jako `.xlsx` przez ONLYOFFICE lub LibreOffice jest czytany jak każdy inny. |
| Pliki CSV i TSV | `.csv`, `.tsv` | Plik jest jedną tabelą nazwaną tak jak plik, a jego pierwszy wiersz podaje nazwy kolumn: `FROM [orders]` dla `orders.csv`. | Instrukcja nie może łączyć dwóch plików CSV (zob. niżej). |
| Bazy danych Access | `.mdb`, `.accdb` | Każda tabela jest tabelą z własnymi nazwami kolumn: `FROM [timeline]`. | Czytane są tylko tabele: bez zapisanych zapytań, tabel połączonych i baz chronionych hasłem. |
| Bazy danych SQLite | `.sqlite`, `.sqlite3` | Każda tabela jest tabelą, taką jak w pliku. | Brak. |
| Apple Numbers | `.numbers` | Nie jest czytany. | Najpierw wyeksportuj plik do formatu Excel lub CSV. |

::: info Pliki Apple Numbers
W Numbers wybierz **Plik**, **Eksportuj do** i **Excel** (lub **CSV**), a wyeksportowany plik przekaż do Graph Modeler. Każda tabela dokumentu
Numbers staje się arkuszem skoroszytu.
:::

Dla każdego formatu:

- **Excel nie jest potrzebny.** W systemie Linux działa arkusz LibreOffice, skoroszyt zapisany jako `.xlsx` i plik CSV.
- **Twoje pliki są bezpieczne.** Zapytania działają w SQLite i nie mogą zmienić pliku ani żadnego innego pliku.
- **Krótkie nazwy plików są odnajdywane.** Niepełna nazwa pliku jest brana z katalogu, w którym zapisano projekt.

### Jak czytany jest plik CSV

CSV to tekst z jednym rekordem w każdym wierszu i właśnie to eksportują Salesforce, ServiceNow i większość narzędzi raportowych. Może pochodzić z dowolnego
programu w dowolnym systemie, więc Graph Modeler ustala, jak został zapisany:

| Część pliku | Jak czyta ją Graph Modeler |
| --- | --- |
| Znaki | UTF-8, ze znacznikiem kolejności bajtów lub bez niego; UTF-16, w którym zapisuje „Tekst Unicode” w Excelu; albo, gdy plik nie jest poprawnym UTF-8, strona kodowa Windows, którą zapisują starsze programy. |
| Separator | Przecinek, średnik (używany tam, gdzie separatorem dziesiętnym jest przecinek), tabulator lub pionowa kreska, wykrywane z pierwszych wierszy pliku. Plik `.tsv` jest zawsze dzielony na tabulatorach. |
| Kolumny liczbowe | Kolumna, w której każda komórka jest liczbą, zawiera liczby, więc można je dodawać i porównywać. |
| Kolumny tekstowe | Każda inna kolumna jest tekstem, więc kod taki jak `00501` zachowuje zera na początku, podobnie jak liczba zapisana z przecinkiem dziesiętnym, na przykład `10,5`. |
| Puste komórki i daty | Pusta komórka jest pusta, a data jest tekstem, tak jak zapisano ją w pliku. |

::: warning Instrukcja nie może łączyć dwóch plików CSV
Plik CSV to jedna tabela, a instrukcja działa na jednym pliku. Aby łączyć tabele, trzymaj je jako arkusze jednego skoroszytu albo jako tabele jednej bazy danych.
:::

Skrypt może jednak używać kilku plików CSV, po jednym w każdym wierszu. Wiersze, które tworzą, są łączone na karcie Dane.

### Plik, który jest za duży

Arkusz kalkulacyjny, plik CSV lub TSV z więcej niż około 5 milionami komórek, czyli wierszami razy kolumny, nie jest wczytywany. Graph Modeler mówi o tym zamiast zabraknąć mu pamięci, komunikatem
w rodzaju **Ten skoroszyt ma około 6 000 000 komórek, czyli więcej, niż Graph Modeler może wczytać naraz. Spróbuj mniejszego eksportu albo zapisz tylko potrzebne wiersze w nowym pliku.** Plik CSV jest opisany
liczbą wierszy i kolumn. Pliki Access i SQLite nie mają takiego limitu.

### Jak wybierany jest plik dla wiersza

Pierwsza z tych możliwości, która ma zastosowanie:

1. **Plik z danymi** podany w samym wierszu.
2. Plik wskazany w ostatnim wierszu `SET DATA FILE` nad nim.
3. Plik wybrany na liście **Źródło danych** na pasku narzędzi, w katalogu wybranym obok niej.
4. Brak pliku. Instrukcja nie ma wtedy żadnych tabel, co wystarcza dla `SELECT 'node' AS [Item]`.

Podawanie pliku w każdym wierszu pozwala jednemu skryptowi łączyć kilka plików. Uruchom to samo zapytanie na `Jan.xlsx`, a potem na `Feb.xlsx`, albo
weź część kolumn z jednego pliku, a część z innego.

Zanim aplikacja połączy się z plikiem lub katalogiem na serwerze sieciowym (`\\serwer\udział`), który wskazuje projekt,
[zapyta o to](/pl/docs/sharing/#projekt-od-innej-osoby).

## Pisanie zapytania

Nazwij kolumny wyniku tak jak kolumny karty Dane, dowolną wielkością liter, ze spacjami lub bez. Kolumna o każdej innej nazwie jest
pomijana, chyba że jest jedną z kolumn specjalnych opisanych w sekcji [Rozszerzenia](#rozszerzenia).

Kolumny to `Item`, `Label`, `External Label`, `Tail Label`, `Head Label`, `Tooltip`, `Related Item`, `Style Name`, `Attributes` i `Properties`.
To angielskie nazwy, które wpisuje się w skryptach również wtedy, gdy program jest po polsku; na karcie Dane podpowiedź nagłówka pokazuje taką nazwę, na przykład **SQL: Related Item**.

```sql
SELECT [Step] AS [Item], [Kind] AS [Style Name] FROM [Steps$]
```

```sql
SELECT [From] AS [Item], [To] AS [Related Item], [Label], [Kind] AS [Style Name] FROM [Flows$]
```

Te dwa wiersze, uruchomione na skoroszycie z arkuszami `Steps` i `Flows`, tworzą graf ze zrzutu ekranu. Pierwszy wiersz
tworzy węzły, a drugi krawędzie, a wiersze pojawiają się w kolejności, w jakiej zapisano wiersze skryptu.

### Co może zawierać zapytanie

- **`WITH`.** Od wersji 1.1.0 zapytanie może zaczynać się od `WITH`, które nazywa wynik na potrzeby reszty zapytania albo pozwala wynikowi wywoływać samego siebie, aby przejść po hierarchii. Zob. [Przechodzenie po drzewie](/pl/docs/sql-extensions/tree-query/).
- **Komentarze.** Komentarze przed zapytaniem, `-- ...` lub `/* ... */`, są dozwolone.
- **Limit wierszy.** Instrukcja zwraca najwyżej 100 000 wierszy, a zapytanie, które zwróciłoby więcej, zatrzymuje się z komunikatem, który to mówi.

### Zapytania z narzędzia Excel

Zapytania napisane dla [narzędzia Excel](/pl/docs/from-excel/), z którego wyrosła ta aplikacja, w większości działają bez zmian.

| | |
| --- | --- |
| **Działa** | `&` łączy tekst, a podwójne cudzysłowy mogą zawierać ciąg znaków. Dostępne są funkcje Jet `Len`, `Mid`, `UCase`, `LCase`, `Nz`, `CLng`, `CInt`, `CDbl`, `CStr`, `IsNumeric`, `Left`, `Right` i `Switch`. |
| **Nie działa** | Niektóre rzeczy, które potrafi Jet, a SQLite nie, na przykład `Format` i `DateDiff`. Komunikat wiersza to mówi. |

## Rozszerzenia

`SELECT` może robić więcej niż wypełniać kolumny karty Dane. Kolumny o specjalnych nazwach, **rozszerzenia**, sprawiają, że zapytanie grupuje swoje
wiersze w klastry, zawija etykiety, odlicza w zakresie, uruchamia drugie zapytanie dla każdej wartości pierwszego albo schodzi w dół hierarchii.

Pochodzą z [narzędzia Excel](/pl/docs/from-excel/), a skrypt, który ich używa, działa tutaj. `FOR EACH` jest własnym rozszerzeniem Graph Modeler. [Rozszerzenia SQL](/pl/docs/sql-extensions/) mają stronę dla każdego z nich.

| Aby | Użyj | Najważniejsze kolumny |
| --- | --- | --- |
| Umieścić wiersze w ramkach w ramkach | [Grupowanie w klastry](/pl/docs/sql-extensions/clusters/) | `CLUSTER`, `CLUSTER LABEL`, `SUBCLUSTER` |
| Zawinąć długą etykietę | [Dzielenie długich etykiet](/pl/docs/sql-extensions/split-labels/) | `SPLIT LENGTH`, `LINE ENDING` |
| Zachować kolejność lub nadać każdemu klastrowi styl | [Numerowanie wierszy i klastrów](/pl/docs/sql-extensions/counters/) | `{rsc}`, `{clc}`, `{scc}` |
| Połączyć uporządkowaną listę w łańcuch | [Łączenie węzłów](/pl/docs/sql-extensions/chaining/) | `CREATE EDGES`, `FOR EACH` |
| Narysować schemat organizacyjny lub mapę tras | [Przechodzenie po drzewie](/pl/docs/sql-extensions/tree-query/) | `TREE QUERY`, `WHERE VALUE`, `WHERE COLUMN` |
| Utworzyć węzeł dla każdego roku osi czasu | [Generowanie sekwencji liczb](/pl/docs/sql-extensions/enumerate/) | `ENUMERATE`, `START AT`, `STOP AT` |
| Ustawić węzły na jednym poziomie | [Wyrównywanie węzłów](/pl/docs/sql-extensions/ranks/) | `CREATE RANK`, `RANK`, `FOR EACH` |
| Narysować grupę wierszy dla każdego roku, zespołu lub klienta | [Iteracja zapytań](/pl/docs/sql-extensions/iterate/) | `ITERATE`, `SQL FOR ID`, `SQL FOR DATA` |
| Połączyć wiele wierszy w jedną etykietę | [Łączenie wartości](/pl/docs/sql-extensions/concatenate/) | `CONCATENATE`, `FIELD`, `ASSIGN TO` |

### Przykład każdego z nich

Każda karta zawiera przykład ze strony danego rozszerzenia, która go objaśnia.

::: code-group

```sql [Klastry]
SELECT [Name] AS [Item], [Region] AS [Cluster], 'Region: ' & [Region] AS [Cluster Label],
       'Region' AS [Cluster Style Name], [Area] AS [Subcluster]
FROM [people]
```

```sql [Dzielenie etykiet]
SELECT [Task] AS [Item], [Description] AS [Label], 14 AS [SPLIT LENGTH]
FROM [tasks$]
```

```sql [Liczniki]
SELECT [Name] AS [Item], 'sortv={rsc}' AS [Attributes],
       [Region] AS [Cluster], [Region] AS [Cluster Label], 'sortv={clc}' AS [Cluster Attributes],
       [Area] AS [Subcluster], 'sortv={scc}' AS [Subcluster Attributes]
FROM [people]
ORDER BY [Region], [Area], [Name]
```

```sql [CREATE EDGES]
SELECT [Step] AS [Item], TRUE AS [CREATE EDGES]
FROM [steps]
ORDER BY [Position]
```

```sql [TREE QUERY]
SELECT
  'SELECT [To Node], [From Node] AS [Item], [To Node] AS [Related Item]
     FROM [Routes$] WHERE [From Node] = ''{WHERE VALUE}''' AS [TREE QUERY],
  'A0'       AS [WHERE VALUE],
  'To Node'  AS [WHERE COLUMN],
  3          AS [MAX DEPTH]
```

```sql [ENUMERATE]
SELECT TRUE AS [ENUMERATE], 1 AS [START AT], 5 AS [STOP AT], 2 AS [STEP BY],
       '{step}' AS [Item], 'Year {step}' AS [Label], 'Year' AS [Style Name]
```

```sql [CREATE RANK]
SELECT [Name] AS [Item], TRUE AS [CREATE RANK], 'same' AS [RANK]
FROM [people]
WHERE [Region] = 'North'
```

```sql [ITERATE]
SELECT
  'SELECT DISTINCT [Year] AS [ID] FROM [shells$] WHERE [Year] IS NOT NULL AND IsNumeric([Year])' AS [SQL FOR ID],
  'SELECT [Shell] AS [ITEM], TRUE AS [CREATE RANK], ''same'' AS [RANK]
     FROM [shells$] WHERE [Year] = ''{id}''' AS [SQL FOR DATA],
  TRUE AS [ITERATE]
```

```sql [CONCATENATE]
SELECT
  TRUE AS [ITERATE],
  'SELECT DISTINCT [ContinentCode] AS [ID], [Continent] AS [Item], [Continent] AS [External Label],
          [Continent] AS [Label], ''Rectangle'' AS [Style Name]
     FROM [countries$]' AS [SQL FOR ID],
  'SELECT [Country] AS [Label] FROM [countries$] WHERE [ContinentCode] = ''{id}''' AS [SQL FOR DATA],
  TRUE    AS [CONCATENATE],
  'Label' AS [FIELD],
  'Label' AS [ASSIGN TO],
  '\n'    AS [SEPARATOR]
```

:::

## Pisanie długiej instrukcji

Siatka pokazuje każdą instrukcję w jednym wierszu, w kolorze, i ją skraca. Aby zobaczyć całą instrukcję, otwórz ją w osobnym oknie:

| Element | Działanie |
| --- | --- |
| Ołówek w komórce **Instrukcja SQL** albo dwukrotne kliknięcie komórki | Otwiera okno z numerami wierszy i kolorowym SQL, w którym instrukcja może zajmować kilka wierszy. |
| **Zawijaj tekst** | Zawija długie wiersze, aby można je było czytać bez przewijania. |
| **Zapisz** | Zachowuje instrukcję. |
| **Anuluj** | Pozostawia ją bez zmian. |

<img class="shot shot-light" src="/shots/sql-edit-light.png" alt="Okno edycji instrukcji z zapytaniem zapisanym w kilku wierszach">
<img class="shot shot-dark" src="/shots/sql-edit-dark.png" alt="Okno edycji instrukcji z zapytaniem zapisanym w kilku wierszach, w ciemnym motywie">

## Polecenia

**Polecenie** to cały wiersz skryptu, na przykład `RESET` lub `PUBLISH`. Kolumny specjalne, które może zwrócić `SELECT`, to [rozszerzenia](#rozszerzenia).

| Wiersz | Co robi |
| --- | --- |
| `RESET` | Odrzuca wiersze utworzone do tej pory. |
| `SET DATA FILE` | Plik z danymi tego wiersza jest używany przez wiersze po nim. |
| `SET PLACEHOLDER name = value` | Wstawia `value` tam, gdzie w wierszach po nim zapisano `{name}`. |
| `SET CLUSTER LEVEL LIMIT = n` | Ogranicza, ile poziomów klastrów tworzy zapytanie. |
| `PUBLISH` | Zapisuje pliki, tak jak przycisk Publikuj, z wierszami utworzonymi do tej pory. |
| `PREVIEW` | Po skrypcie rysuje diagram i pokazuje kartę Diagram. |
| `PREVIEW AS KNOWLEDGE GRAPH` | Po skrypcie pokazuje kartę Graf wiedzy. |

### PUBLISH

```
PUBLISH                                  wybrany widok, zgodnie z przyciskami Zapisz
PUBLISH ALL VIEWS                        każdy widok, zgodnie z przyciskami Zapisz
PUBLISH AS KNOWLEDGE GRAPH               wybrany widok, tylko graf wiedzy
PUBLISH ALL VIEWS AS KNOWLEDGE GRAPH     każdy widok, tylko graf wiedzy
PUBLISH AS UNDIRECTED GRAPH              wybrany widok, rysowany jako nieskierowany dla tego publikowania
PUBLISH ALL VIEWS AS DIRECTED GRAPH Q3   każdy widok, rysowany jako skierowany, z prefiksem nazwy pliku Q3
```

- **Prefiks nazwy pliku.** Słowo lub słowa na końcu są prefiksem nazwy pliku, tylko dla tego publikowania.
- **Kilka publikowań.** Skrypt może opublikować, wykonać `RESET`, utworzyć inne wiersze i opublikować ponownie. Jeśli nazwa pliku ma licznik, każde publikowanie bierze następny numer, więc żaden wiersz nie nadpisuje innego.

## Jak poszedł każdy wiersz

Oznaczenie obok **#** pokazuje, jak wykonał się wiersz, i pojawia się w miarę postępu skryptu.

| Oznaczenie | Co oznacza |
| --- | --- |
| **Zielone pole ze znacznikiem** | Wiersz się wykonał. |
| **Bursztynowe pole z wykrzyknikiem** | Wiersz się wykonał, ale ma coś do powiedzenia. Najedź na oznaczenie, aby to przeczytać; jest to też wymienione w lewym panelu, z numerem wiersza. |
| **Czerwone pole z krzyżykiem** | Wiersz się nie powiódł. Najedź na oznaczenie, aby przeczytać dlaczego; każdy błąd jest też wymieniony w lewym panelu, z numerem wiersza. |
| Brak oznaczenia | Wiersz jest w komentarzu albo pominięty przez filtr. |

::: tip Najczęstsze bursztynowe oznaczenie
`{nazwa}`, której nie zastąpił żaden wiersz `SET PLACEHOLDER`. Zapytanie wykonało się z nawiasami klamrowymi tak, jak je wpisano, i nic nie znalazło. `{view}` i `{project}` nie są
oznaczane, bo są wstawiane przy rysowaniu grafu.
:::

<img class="shot shot-light" src="/shots/sql-warning-light.png" alt="Karta SQL z bursztynowym oznaczeniem obok trzeciego wiersza, w którym nadal jest {kind}, którego nic nie zastąpiło">
<img class="shot shot-dark" src="/shots/sql-warning-dark.png" alt="To samo w ciemnym motywie">

- Oznaczenie znika, gdy edytujesz jego wiersz, bo nic jeszcze nie mówi, czy zmiana to naprawiła.
- Przycisk z miotłą usuwa wszystkie oznaczenia.
- Wiersz, który nie jest ani zapytaniem, ani poleceniem, nie powiedzie się, a jego komunikat wymienia polecenia.

## Filtry

Każdy wiersz może mieć znacznik w **kolumnie filtra**, a skrypt może mieć kilka kolumn filtrów. Wybierz kolumnę filtra i znacznik, a wykonają się
tylko wiersze z tym znacznikiem; pozostałe są pomijane.

::: tip Jeden skrypt do kilku zadań
Projekt może mieć kolumnę dla każdego zadania, które wykonuje, na przykład „weekly” i „audit”, a jeden skrypt mieści je wszystkie.
:::

Elementy sterujące są schowane za przyciskiem **Filtry** na pasku narzędzi, aby pasek pozostał spokojny w wielu skryptach, które nie mają filtra.

| Element | Działanie |
| --- | --- |
| Przycisk **Filtry** | Pokazuje elementy sterujące filtra i znów je chowa. Program pamięta, w jakim stanie go zostawiłeś. |
| Dwie listy obok niego | Kolumna filtra i znacznik. Przycisk i jego listy tworzą jedną grupę z podpisem **Filtry**. |
| Kropka na przycisku **Filtry** | Filtr jest włączony, bo filtr ogranicza to, co robi uruchomienie. Podpowiedź przycisku mówi, który znacznik. |

Przyciski kolumn filtrów są w sekcji **Kolumny filtrów**.
