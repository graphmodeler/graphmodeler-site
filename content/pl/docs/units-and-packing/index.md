---
description: "Wybierz cale lub milimetry dla długości i ustaw, jak Graphviz pakuje oddzielne części grafu. Oba są ustawieniami całego projektu."
---

# Jednostki i pakowanie

Dwie rzeczy są ustawieniami całego projektu: czy długości są w calach, czy w milimetrach, i jak pakowane są oddzielne części grafu.

W narzędziu Excel decydowało o nich jedno pole i jeden róg projektanta.

<img class="shot shot-light" src="/shots/settings-light.png" alt="Karta Ustawienia z opcjami pakowania układu dot i grupą Jednostki" style="max-width: 240px;">
<img class="shot shot-dark" src="/shots/settings-dark.png" alt="Karta Ustawienia z opcjami pakowania układu dot i grupą Jednostki, w ciemnym motywie" style="max-width: 240px;">

## Jednostki

Graph Modeler pokazuje i przyjmuje długość w **calach** lub **milimetrach**. W angielskiej wersji programu pisownia tej nazwy (millimeters lub millimetres)
zależy od Twojego regionu.

Jednostka jest używana wszędzie tam, gdzie wybierasz lub wpisujesz długość:

- **Wysokość** i **Szerokość** węzła w [Projektancie stylów](/pl/docs/designer/);
- **odstęp między oddzielnymi częściami** grafu na karcie [Ustawienia](/pl/docs/settings/), w opcjach układu; oraz
- **Margines** między upakowanymi węzłami i klastrami w stylu klastra dla układu osage.

Są dwa ustawienia, w grupie **Jednostki** na karcie Ustawienia:

| Ustawienie | Gdzie jest przechowywane | Co robi |
| --- | --- | --- |
| **Jednostki tego projektu** | W pliku projektu. | Jednostka, której listy i pola używają w tym projekcie. Plik mówi, w jakiej jednostce pracował jego autor, więc współpracownik, który go otworzy, widzi to, co Ty. |
| **Jednostki dla nowych projektów** | Na tym komputerze, nie w projekcie. | Jednostka, od której zaczyna nowy projekt. Ustawiasz ją raz i jest zapamiętywana. Przy pierwszym uruchomieniu aplikacji jest wybierana według Twojego regionu: cale w Stanach Zjednoczonych, Liberii i Mjanmie, milimetry gdzie indziej. |

### Otwieranie pliku w innej jednostce

- **Używana jest jednostka pliku.** Komunikat pod nazwą projektu proponuje **przełączenie** projektu na Twoją jednostkę albo jej **zachowanie**. Przełączenie można cofnąć.
- **Otwarcie pliku nigdy nie oznacza go jako zmienionego.**
- **Plik bez jednostki przyjmuje Twoją preferencję** i zachowuje ją od tej chwili. Jest to plik zapisany, zanim pojawiły się jednostki, albo wyeksportowany z narzędzia Excel.

### Co się zmienia, a co nie

::: info Jednostka zmienia tylko sposób pokazywania i wpisywania liczby
Graphviz używa cali dla rozmiaru węzła i całych punktów (72 na cal) dla odstępu między upakowanymi częściami. To właśnie zawierają
plik projektu i kod DOT, bez względu na to, w jakiej jednostce pracujesz.
:::

- Zmiana jednostki projektu nie zmienia grafu. Węzeł o wysokości 0,5 cala ma 12,7 milimetra wysokości, a Projektant stylów przelicza pokazywaną liczbę.
- Długość wpisana w milimetrach jest zapisywana w formacie w calach, z dokładnością do czterech miejsc po przecinku.
- Odstęp między upakowanymi częściami to całkowita liczba punktów, więc może różnić się nawet o 0,18 milimetra od tego, co wybrałeś. Odstęp, który jest całkowitą liczbą
  milimetrów, jest pokazywany jako ta liczba.

## Pakowanie

Graf często dzieli się na **części**, grupy węzłów połączonych ze sobą i z niczym innym. Graphviz rozmieszcza każdą część osobno, a potem
**pakuje** je razem.

| Układ | Pakowanie |
| --- | --- |
| **dot** | Części stoją obok siebie w jednym rzędzie, dopóki nie poprosisz o pakowanie. |
| **patchwork** | Nie może pakować: rysuje mapę prostokątną (treemap). |
| Każdy inny układ | Pakuje części, chyba że ustawiono inaczej. |

Na karcie **Ustawienia**, w grupie **Opcje układu** *nazwa układu*, sterują tym trzy ustawienia:

| Ustawienie | Co robi |
| --- | --- |
| **Odstęp między oddzielnymi częściami (pack)** | Odstęp między częściami, wymieniany w Twojej jednostce od 0 do 2 cali co jedną ósmą albo od 0 do 50 milimetrów. W układzie dot wybranie odstępu włącza pakowanie. Pozostałe układy już pakują, a to ustawienie określa odstęp. Pozostawione domyślne oznacza, że Graphviz używa 8 punktów. |
| **Tryb pakowania** | Jak części są do siebie dopasowywane, zob. niżej. Wybranie trybu włącza pakowanie, bez względu na to, czy wybrano odstęp. |
| **Opcje pakowania w siatce** | Używane, gdy trybem pakowania jest **array**, zob. niżej. |

::: tip Każde z tych ustawień wystarczy samo
Odstęp i tryb nie zależą od siebie.
:::

### Tryby pakowania

| Tryb | Jak części są do siebie dopasowywane |
| --- | --- |
| **node** (domyślny) | Według kształtów ich węzłów i krawędzi, tak blisko, jak to możliwe bez nakładania się. |
| **clust** | Klastry najwyższego poziomu pozostają w całości. |
| **graph** | Każda część jest traktowana jak ramka, najmniejszy prostokąt, który ją mieści. |
| **array** | W siatce, wiersz po wierszu. |

W trybie **array** liczba kolumn wynosi domyślnie mniej więcej pierwiastek kwadratowy z liczby części, a największa część jest pierwsza. Część,
która jest mniejsza niż jej komórka, jest wyśrodkowywana.

### Opcje pakowania w siatce

**Opcje pakowania w siatce** to litery i liczba, zapisane jedno po drugim:

| Zapisz | Znaczenie |
| --- | --- |
| `c` | Wypełniaj najpierw kolumny zamiast wierszy. |
| `t` lub `b` | Wyrównaj części do górnej lub dolnej krawędzi ich komórek. |
| `l` lub `r` | Wyrównaj części do lewej lub prawej. |
| `u` | Porządkuj części według atrybutu `sortv`, który nadajesz każdej z nich, z zerem dla części, która go nie ma, zamiast według rozmiaru. |
| `i` | Zachowaj kolejność, w jakiej zapisano części. |
| liczba | Ile części w wierszu albo w kolumnie, jeśli podano `c`. |

Na przykład `c3tl` wypełnia najpierw kolumny, po trzy części w kolumnie, z częściami wyrównanymi do góry i do lewej.

### Układ osage i klastry

Układ osage pakuje wnętrze każdego klastra, a także cały graf, więc jest jedynym układem, który czyta te ustawienia w klastrze.

W Projektancie stylów styl klastra utworzony dla osage ma grupę **Pakowanie (układ osage)** z **Marginesem** między upakowanymi częściami i
**Trybem pakowania**, w tych samych jednostkach.

::: info Tylko osage czyta pakowanie w klastrze
Każdy inny układ pomija ustawienia pakowania klastra i używa ustawień całego grafu.
:::
