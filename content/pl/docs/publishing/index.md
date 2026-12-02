---
title: "Publikowanie: jak nazywane są pliki"
description: "Jak Graph Modeler buduje nazwę każdego publikowanego pliku z szablonu, prefiksu i licznika, aby każdy plik był nazwany tak, jak chcesz."
---

# Publikowanie

**Publikuj** zapisuje graf do plików, a nazwa każdego pliku jest budowana z wybranych przez Ciebie części. Ta strona wyjaśnia, jak budowana jest
nazwa, abyś mógł sprawić, że będzie mówić to, co chcesz.

Przyciski i pozostałe wybory publikowania są opisane na stronie [Lewy panel](/pl/docs/left-pane/#publikowanie).

## Co decyduje o nazwie pliku

Współdziałają cztery rzeczy, a dwie z nich są w lewym panelu, bo zmienia się je często.

| Gdzie | Wybór | Co robi |
| --- | --- | --- |
| Lewy panel | **Nazwa pliku** | Początek nazwy, nazywany **prefiksem**. |
| Lewy panel | **Dodaj do nazwy** | Nic, datę i godzinę albo licznik. |
| [Ustawienia](/pl/docs/settings/#publikowanie) | **Szablon nazwy pliku** | Gdzie trafia każda część. |
| Ustawienia | **Styl nazwy pliku** | Jak zapisywana jest gotowa nazwa: spacje, podkreślenia, camelCase i tak dalej. |

::: tip Zobacz nazwę przed publikowaniem
Pod polem **Nazwa pliku** panel pokazuje nazwę, której użyje **następne** publikowanie, na przykład `Graph All Styles 002.svg .json .gv`. Zmień dowolny
z wyborów, a wiersz zmieni się razem z nim, więc możesz wypróbować szablon przed publikowaniem.
:::

## Szablon

Szablon to wiersz tekstu z **symbolami zastępczymi** w nawiasach klamrowych, a każdy symbol zastępczy jest zastępowany częścią nazwy. Wszystko inne w
szablonie pozostaje tak, jak wpisano. Standardowy szablon to:

```text
{prefix} {view} {version}
```

| Symbol zastępczy | Jest zastępowany przez |
| --- | --- |
| `{prefix}` | To, co jest w polu **Nazwa pliku**. Sam prefiks może zawierać `{view}`, `{date}`, `{time}`, `{engine}`, `{splines}`, `{options}` i `{project}`. |
| `{view}` | Nazwę zapisywanego [widoku](/pl/docs/styles/#widoki). |
| `{version}` | To, co daje **Dodaj do nazwy**: datę i godzinę, licznik albo nic. |
| `{date}` | Datę, na przykład `2026-10-24`, bez względu na **Dodaj do nazwy**. |
| `{time}` | Godzinę, na przykład `14-30-05`, bez względu na **Dodaj do nazwy**. |
| `{n}` | Licznik, uzupełniony zerami do szerokości ustawionej w Ustawieniach, na przykład `007`, bez względu na **Dodaj do nazwy**. |
| `{engine}` | Silnik układu, na przykład `dot`. |
| `{splines}` | Sposób prowadzenia krawędzi, na przykład `ortho`. |
| `{options}` | Silnik i sposób prowadzenia krawędzi razem, na przykład `dot,ortho`. Tylko silnik, gdy nie wybrano sposobu prowadzenia krawędzi. |
| `{project}` | [Nazwę projektu](/pl/docs/left-pane/#projekt), która nie jest nazwą pliku projektu. |

- Wielkie litery w symbolu zastępczym nie mają znaczenia.
- Godziny używają łączników zamiast dwukropków, bo w systemie Windows dwukropka nie można użyć w nazwie pliku.

### Przykłady

Dotyczą projektu o nazwie Order fulfillment z widokiem o nazwie All Styles, opublikowanego o 14:30:05 24 października 2026 r. O ile tabela nie mówi
inaczej, **Dodaj do nazwy** ma wartość **Nic**.

| Szablon | Nazwa pliku |
| --- | --- |
| `{prefix} {view} {version}`, **Dodaj do nazwy** to Data i godzina | `Graph All Styles 2026-10-24 14-30-05` |
| `{prefix} {view} {version}`, **Dodaj do nazwy** to Licznik | `Graph All Styles 001` |
| `{project} {view} {date}` | `Order fulfillment All Styles 2026-10-24` |
| `{prefix} {engine}` | `Graph dot` |
| `{view} {n}` | `All Styles 001` |

### Puste części

Niektóre symbole zastępcze nie mają czego w sobie umieścić:

- `{version}`, gdy **Dodaj do nazwy** ma wartość **Nic**;
- `{view}`, gdy widok jest pomijany;
- `{splines}`, gdy w grafie nie wybrano sposobu prowadzenia krawędzi.

::: info Pusta część zabiera ze sobą swój separator
Pusta część **znika razem ze spacjami, podkreśleniami, łącznikami lub kropkami, które po niej następują**, więc nie powstaje nazwa kończąca się kreską.
:::

Z szablonem `{prefix} - {view} - {version}`:

| Sytuacja | Nazwa pliku |
| --- | --- |
| Jest widok, a **Dodaj do nazwy** to Licznik | `Graph - All Styles - 001` |
| Jest widok, a **Dodaj do nazwy** to Nic | `Graph - All Styles` |
| Brak widoku, a **Dodaj do nazwy** to Nic | `Graph` |

### Nazwa widoku

Gdy w Ustawieniach włączone jest **Pomiń nazwę widoku, gdy jest tylko jeden widok**, `{view}` jest puste dla projektu, który ma jeden widok, bo nie ma
czego odróżniać.

Projekt z kilkoma widokami zawsze ma widok w nazwie, jeśli szablon zawiera `{view}`. W ten sposób odróżnia się pliki widoku, który ukrywa
legendę, i widoku, który ją pokazuje.

### Gdy szablon nie jest tym, o co chodziło

| Sytuacja | Co się dzieje |
| --- | --- |
| Nazwa, której szablon nie zna | Pozostaje tak, jak wpisano: `{prefix} {veiw}` daje `Graph {veiw}`, a wiersz pod polem **Nazwa pliku** pokazuje to, zanim cokolwiek zostanie zapisane. |
| Pusty szablon | Używany jest standardowy. |
| Wybrano Datę i godzinę albo Licznik, ale szablon nie zawiera `{version}`, `{n}`, `{date}` ani `{time}` | Wersja jest dodawana na końcu, więc wybór zawsze działa. |

## Styl nazwy

**Styl nazwy pliku** jest stosowany do całej gotowej nazwy. Dla nazwy `Graph All Styles 2026-10-24 14-30-05`:

| Styl | Wynik |
| --- | --- |
| Jak wpisano | `Graph All Styles 2026-10-24 14-30-05` |
| Spacje zamieniane na podkreślenia | `Graph_All_Styles_2026-10-24_14-30-05` |
| Spacje zamieniane na łączniki | `Graph-All-Styles-2026-10-24-14-30-05` |
| camelCase | `graphAllStyles_2026-10-24_14-30-05` |
| PascalCase | `GraphAllStyles_2026-10-24_14-30-05` |
| Slug: małe litery, łączniki, bez znaków diakrytycznych | `graph-all-styles-2026-10-24-14-30-05` |

- camelCase i PascalCase wstawiają podkreślenie przed słowem zaczynającym się od cyfry, aby data pozostała czytelna.
- Slug jest pisany małymi literami, nie ma znaków diakrytycznych ani interpunkcji i jest wyborem dla plików, które trafiają do witryny internetowej.

::: info Każda nazwa jest zabezpieczana
Bez względu na styl nazwa jest następnie zabezpieczana dla każdego rodzaju komputera. Znaki, których Windows nie dopuszcza w nazwie pliku
(`< > : " / \ | ? *`), zamieniają się w podkreślenia, nazwa nie kończy się kropką ani spacją i nazwa nigdy nie jest pusta.
:::

## Licznik

Licznik daje każdemu publikowaniu nowy numer, a numery sortują się po kolei. Przydaje się do serii wersji roboczych i do klatek animacji.

::: warning Bez licznika nazwa jest nadpisywana
Nazwa z licznikiem nigdy nie nadpisuje pliku. Nazwa bez niego nadpisuje, więc ponowne publikowanie, gdy **Dodaj do nazwy** ma wartość **Nic**,
zastępuje poprzednie pliki o tej samej nazwie.
:::

- **Numer pochodzi z katalogu, a nie z zapisu prowadzonego przez aplikację.** Aplikacja przegląda pliki w katalogu publikowania i bierze
  numer następny po najwyższym, jaki znajdzie, zaczynając od 1, gdy nie ma żadnego.
- **Liczy się więc katalog.** Usuń plik z najwyższym numerem, a numer zostanie użyty ponownie. Przejdź na inny komputer lub do innego katalogu, a licznik
  będzie kontynuowany od tego, co jest w tym katalogu.
- **Numer użyty przez dowolny rodzaj pliku liczy się jako użyty.** Diagram, graf wiedzy i kod DOT jednego widoku mają wspólny numer: `Graph 004.svg`,
  `Graph 004.json` i `Graph 004.gv`. Nie ma znaczenia, które z nich nadal są w katalogu ani w jakim formacie był diagram.
- **Każdy widok liczy osobno**, gdy widok jest w nazwie, więc mogą istnieć jednocześnie `Graph Plan 003` i `Graph Review 001`. Gdy nazwa nie ma widoku,
  widoki jednego **Publikuj wszystkie widoki** dostają kolejne numery jeden po drugim.
- **Szerokość jest ustawieniem**, **Cyfry w liczniku**, od 1 do 6, domyślnie 3. Numer zbyt duży dla tej szerokości po prostu się wydłuża.
- **Porównanie nie uwzględnia wielkości liter**, tak jak systemy plików Windows i macOS.

## Nazwy, które byłyby takie same

::: warning Dwa widoki, jedna nazwa: nic nie jest zapisywane
Jeśli dwa widoki w jednym publikowaniu dostałyby tę samą nazwę, nic nie jest zapisywane, a panel podpowiada, aby dodać do szablonu `{view}` lub `{n}`.
:::

Data i godzina ich nie rozróżnią, bo są takie same dla całego publikowania.

## Czego Publikuj nie nadpisze

Graf wiedzy to plik JSON, podobnie jak projekt, więc nazwa pliku może trafić na otwarty projekt. Zanim zapisze pierwszy
plik, Publikuj sprawdza je wszystkie.

| Plik, który już istnieje | Co robi Publikuj |
| --- | --- |
| Otwarty plik projektu | Nigdy go nie nadpisuje. |
| Plik `.json`, który jest grafem wiedzy | Nadpisuje go, bo to właśnie oznacza ponowne publikowanie pod tą samą nazwą. |
| Każdy inny plik JSON, na przykład inny projekt | Zostawia go w spokoju. |
| Inne rodzaje plików | Zastępuje je, jak zawsze. |

Gdy nazwa zostanie odrzucona, nic nie jest zapisywane, a panel podaje, którą nazwę zmienić.

## Z SQL

[Wiersz `PUBLISH` w skrypcie SQL](/pl/docs/sql/#publish) tworzy nazwy w ten sam sposób, z tych samych wyborów. Może podać prefiks tylko dla tego
publikowania, jak w `PUBLISH ALL VIEWS AS DIRECTED GRAPH Q3`, gdzie zamiast zawartości pola **Nazwa pliku** używane jest `Q3`.

Podobnie jak w tym polu, prefiks może zawierać symbole zastępcze, jak w `PUBLISH ALL VIEWS Q3 {date}`.
