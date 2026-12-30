---
description: "Dla użytkowników Relationship Visualizer (Excel to Graphviz): co przechodzi do Graph Modeler, co się zmieniło i co pominięto."
---

# Przejście z narzędzia Excel

Graph Modeler wyrasta z programu **Relationship Visualizer**, znanego też jako **Excel to Graphviz**: narzędzia, które działa w programie Microsoft Excel i rysuje
grafy za pomocą Graphviz z wierszy arkusza.

Ma ono własną witrynę, [exceltographviz.com](https://exceltographviz.com), jest dziełem tego samego autora i nadal jest dostępne. Ta strona
jest dla osób, które je znają i chcą wiedzieć, co przechodzi do nowego programu.

Gdy ta witryna mówi „narzędzie Excel”, ma na myśli właśnie je.

## Co jest takie samo

| Co | Jak przechodzi |
| --- | --- |
| **Wiersze i style** | Graf to wiersze pozycji i relacji oraz style, które nadają im wygląd, tak jak w arkuszach Data i Styles narzędzia Excel. Kolumny mają te same nazwy i to samo znaczenie, aż po reguły decydujące, czy wiersz jest węzłem, krawędzią czy klastrem. |
| **Widoki** | Widok to nazwany zestaw używanych stylów, tak jak wcześniej. |
| **SQL** | Skrypt z instrukcjami `SELECT` i poleceniami buduje wiersze. Polecenia, kolumny, które może zwrócić zapytanie, oraz zaawansowane kolumny, takie jak `ENUMERATE`, `ITERATE` i `TREE QUERY` (zob. [Rozszerzenia SQL](/pl/docs/sql-extensions/)), zostały przeniesione, więc skrypty napisane dla narzędzia Excel w większości działają bez zmian. Zob. [kartę SQL](/pl/docs/sql/). |
| **Graf wiedzy** | To ten sam format, [RV-KGF](https://github.com/jjlong150/rv-kgf), a oba narzędzia zapisują ten sam plik dla tych samych danych, więc pliki można porównywać. |
| **Przetwarzanie końcowe SVG** | Standardowe reguły są takie same. |

::: tip Nowość w SQL: WITH RECURSIVE
SQL może też używać `WITH RECURSIVE`, czego nie potrafił SQL narzędzia Excel, do przechodzenia po drzewie: zob. [Przechodzenie po drzewie](/pl/docs/sql-extensions/tree-query/).
:::

## Co się otwiera

**Pliki wymiany** narzędzia Excel, czyli pliki `.json` zapisywane przez jego kartę Exchange, otwierają się bezpośrednio w Graph Modeler. Są konwertowane podczas
otwierania, a zapisanie tworzy własny plik projektu Graph Modeler. Pierwsze **Zapisz** pyta o nazwę, więc plik wymiany nie zostaje nadpisany.

::: warning Działa to w jedną stronę
Graph Modeler czyta pliki wymiany, ale ich nie zapisuje, więc projektu nie można przenieść z powrotem do narzędzia Excel i nie ma planów, aby to
dodać. Zachowaj swoje pliki wymiany, jeśli możesz chcieć znów użyć ich w narzędziu Excel.
:::

| Plik wymiany | Co zostaje przeniesione |
| --- | --- |
| Zapisany przez wersję 11 narzędzia Excel | Jego widoki i właściwości, bez zmian. |
| Starszy | Jego widoki pojawiają się jako **View 1**, **View 2** i tak dalej, i nie ma właściwości. |

Jeśli masz starszy plik, wyeksportuj go ponownie z wersji 11 i otwórz nowy plik.

## Co jest inne

Część tych różnic jest celowa: gdy narzędzie Excel robiło coś tylko dlatego, że działało w Excelu, Graph Modeler tego nie robi.

| | Narzędzie Excel | Graph Modeler |
| --- | --- | --- |
| **Projekt** | Skoroszyt z arkuszami do ukrywania lub pokazywania i wstążką | Plik w formacie JSON. Karty są stałe, w czterech tabletkach (Dane, Mapowania i SQL; Projektant stylów i Style; Diagram, Graf wiedzy i DOT; Ustawienia i SVG), a nad każdą kartą jest jeden rząd pasków narzędzi. |
| **Zapytania** | Silnik baz danych programów Excel i Access | SQLite. Większość zapytań się nie zmienia, a kilka funkcji jest innych; strona [karty SQL](/pl/docs/sql/) wymienia, co zostało odtworzone. |
| **Publikowanie** | Przełączniki | Szablon nazwy pliku z datą i godziną albo licznikiem. Zapisane pliki są wymieniane w lewym panelu i nic nie jest otwierane za Ciebie. |
| **Jednostki** | Pole Millimetres w projektancie węzłów | Ustawienie projektu, cale lub milimetry. Plik mówi, której jednostki używa, a [długości w Projektancie stylów i ustawienia pakowania](/pl/docs/units-and-packing/) się do niej stosują. |
| **Pakowanie** | Styl klastra, tylko dla układu osage, z dwoma trybami pakowania | Ustawienie całego grafu, dla każdego układu poza patchwork, ze wszystkimi czterema trybami pakowania. |
| **Typ grafu i kierunek** | `PREVIEW AS DIRECTED GRAPH` i `PREVIEW AS UNDIRECTED GRAPH` w skrypcie | Przyciski na karcie Diagram. Te wiersze skryptu są odczytywane i pomijane. |
| **Gdzie działa** | Skoroszyt, który wymaga programu Excel w systemie Windows lub macOS | Aplikacja dla systemów Windows, macOS i Linux, z jasnym i ciemnym motywem. |

### Skąd pochodzą dane

- Dane pochodzą z plików, które wskazujesz: skoroszytów Excel i LibreOffice, plików CSV, baz danych Access i baz danych SQLite.
- Skoroszyt, który przechowuje projekt, tu nie istnieje, a bazy MySQL i Postgres nie są jeszcze obsługiwane.
- Zapytanie zwraca najwyżej 100 000 wierszy, a takie, które nigdy się nie kończy, jest zatrzymywane z komunikatem.
- Arkusz kalkulacyjny, plik CSV lub TSV z więcej niż około 5 milionami komórek jest odrzucany z komunikatem, który mówi, co zrobić. Zob. [Plik, który jest za duży](/pl/docs/sql/#plik-ktory-jest-za-duzy).

### Czego nie ma

Przycisków programu GVEdit i zewnętrznych przeglądarek internetowych, opcji zachowywania pliku `.gv`, kart Extensions i Diagnostics oraz ustawień opisujących układ arkuszy.

## Co jest nowe

Tych rzeczy narzędzie Excel nie ma. Większość z nich jest na dni, gdy wolisz nie pisać SQL, albo gdy ktoś inny musi używać tego, co zbudowałeś.

| Funkcja | Co robi |
| --- | --- |
| [Karta Mapowania](/pl/docs/mappings/) | Wybierz arkusz kalkulacyjny, plik CSV lub bazę danych, wskaż, które kolumny zawierają nazwy, etykiety i style, a Graph Modeler napisze za Ciebie wiersz SQL. Mapowanie to wiersz tego samego skryptu, który uruchamia karta SQL, więc znajduje się obok SQL pisanego ręcznie. |
| Parametry | Wiersz `SET PLACEHOLDER`, który ma też narzędzie Excel, może teraz mieć pytanie w komentarzu nad nim, a lewy panel pokazuje pole dla każdego symbolu zastępczego skryptu. Wpisz wartość, naciśnij **Uruchom SQL** i obserwuj, jak zmienia się graf. Zob. [Symbole zastępcze](/pl/docs/placeholders/) i [lewy panel](/pl/docs/left-pane/#parametry). |
| [Tryb prosty](/pl/docs/simple-mode/) | Przełącznik na pasku tytułu zamienia okno w mniejsze, dla osoby, która dostaje gotowy model: wybierz plik, wpisz wartości, o które prosi, i naciśnij **Uruchom SQL**. |
| [Zapisz kopię do udostępnienia](/pl/docs/sharing/) | Przekaż projekt komuś innemu z wynikami lub bez nich albo tylko sam graf, po sprawdzeniu, co nie zadziałałoby u odbiorcy. |
| Cofnij i Ponów | Przechodzą przez Twoje zmiany, czego skoroszyt nie zapewni po uruchomieniu makra, bo Excel czyści wtedy historię cofania. Zob. [lewy panel](/pl/docs/left-pane/). |
| [Znajdź i zamień](/pl/docs/find-and-replace/) | **Ctrl+F** przeszukuje karty Dane, Style, SQL, DOT i Graf wiedzy, a **Ctrl+H** zamienia. |
| [Inne języki](/pl/docs/languages/) | Zob. niżej. |

### Inne języki

Narzędzie Excel mówi po angielsku, francusku, niemiecku, włosku i polsku. Graph Modeler ma te języki, a także hiszpański, rosyjski, chiński, japoński,
portugalski i koreański oraz angielski z pisownią brytyjską.

- Polski został przetłumaczony i sprawdzony przez człowieka; pozostałe to tłumaczenia maszynowe, oznaczone jako takie, dopóki nie sprawdzi ich człowiek.
- Możesz też dodać własny plik językowy.
- Tekst licencji pozostaje w języku angielskim, w aplikacji i w tej witrynie. Objaśnienia wokół niego są przetłumaczone.

## Jeśli coś się nie zgadza

Jeśli te same dane dają w obu narzędziach inny graf, warto o tym napisać. Zob. [Pomoc techniczna](/pl/support/).
