---
title: "Czcionki na diagramach"
description: "Jak Graph Modeler znajduje czcionki dla diagramów, co zrobić po zainstalowaniu nowej i co dzieje się z czcionką, gdy udostępniasz obraz."
---

# Czcionki

Tekst grafu rysuje Graphviz, więc używane są czcionki **z komputera, na którym działa Graph Modeler**. Aplikacja nie ma własnych czcionek.

Ta strona mówi, jak aplikacja znajduje czcionki, co zrobić po zainstalowaniu nowej i co dzieje się z czcionką, gdy udostępniasz obraz.

::: warning Po zainstalowaniu czcionki uruchom Graph Modeler ponownie
Lista czcionek powstaje raz przy każdym uruchomieniu aplikacji oraz wtedy, gdy Graphviz zostanie znaleziony ponownie. Zamknij Graph Modeler i otwórz go znowu, aby zobaczyć nową czcionkę.
:::

## Jak aplikacja znajduje czcionki

Lista **Czcionka** w [Projektancie stylów](/pl/docs/designer/) pokazuje czcionki zainstalowane na Twoim komputerze, które Graphviz naprawdę potrafi narysować, każdą z
obrazkiem narysowanym przez Graphviz. Powstaje tak:

1. **System jest pytany, jakie czcionki są zainstalowane.** Sposób zależy od systemu operacyjnego i jest opisany niżej.
2. **Każda czcionka jest wypróbowywana.** Graphviz rysuje tekst z nieznaną nazwą czcionką zastępczą i nie zaznacza tego na obrazie. Dlatego
   aplikacja każe Graphviz zmierzyć ten sam tekst w każdej czcionce i w czcionce, która nie istnieje, a czcionka, której Graphviz nie mógł wczytać,
   jest pomijana.
3. **Wynik jest zachowywany.** Lista i obrazki są zapisywane w katalogu danych aplikacji i używane ponownie przy następnym uruchomieniu. Powstają od nowa,
   gdy Graphviz zostanie zaktualizowany lub zmieni się zestaw zainstalowanych czcionek.

::: info Dlaczego czcionki może brakować na liście
Czcionka widoczna w edytorze tekstu może nie być czcionką, której Graphviz może użyć pod tą nazwą, więc krok 2 ją pomija.
:::

Trzy czcionki, które Graphviz zna bez żadnej pomocy, `Times-Roman`, `Helvetica` i `Courier`, są oferowane, nawet jeśli system ich nie wymienia.
`Times-Roman` to czcionka, której Graphviz używa, gdy żadnej nie podano.

## Czcionka, której nie ma na liście

Pole Czcionka jest też polem tekstowym. Możesz wpisać dowolną nazwę, a podgląd pokaże, co zrobi z nią Graphviz.

Jeśli podgląd wygląda jak czcionka domyślna, Graphviz nie znalazł czcionki pod tą nazwą, a odpowiedzi trzeba szukać w sekcji dotyczącej Twojego systemu.

- **Wpisz nazwę rodziny** tak, jak zna ją system, na przykład `Bahnschrift` lub `Segoe UI`.
- **Użyj przycisków Pogrubienie i Kursywa**, aby wybrać odmianę. Aplikacja dołącza ją do nazwy za Ciebie (`Segoe UI Bold Italic`).
- **Odmiana w nazwie może, ale nie musi być oferowana.** Odmiana, która jest częścią nazwy czcionki, na przykład `Bahnschrift SemiBold`, w niektórych systemach jest osobną nazwą, a w innych tylko odmianą rodziny. Sprawdzianem jest obrazek na liście.

::: tip Nazwa kończąca się słowem odmiany dostaje przecinek
Rodzina, której nazwa kończy się słowem, które Graphviz uznaje za odmianę, na przykład `Times New Roman`, jest zapisywana z przecinkiem
(`Times New Roman,`), aby Graphviz odczytał całość jako nazwę. Projektant stylów robi to za Ciebie, gdy czcionka zostanie wybrana z listy.
:::

## Instalowanie czcionki

| System | Gdzie szuka aplikacja | Jak dodać czcionkę |
| --- | --- | --- |
| [Windows](#windows) | Rodziny czcionek zainstalowane w systemie Windows | Otwórz plik czcionki i wybierz **Zainstaluj dla wszystkich użytkowników**. |
| [Linux](#linux) | `fc-list` z pakietu fontconfig | Skopiuj plik do katalogu czcionek, a potem uruchom `fc-cache -f`. |
| [macOS](#macos) | `fc-list`, a potem systemowy raport czcionek | Otwórz plik czcionki i naciśnij **Zainstaluj czcionkę** w aplikacji Album z czcionkami (Font Book). |

Następnie uruchom Graph Modeler ponownie.

### Windows

Aplikacja pyta system Windows o zainstalowane rodziny czcionek.

- Aby dodać czcionkę, otwórz plik czcionki (`.ttf` lub `.otf`) i wybierz **Zainstaluj dla wszystkich użytkowników** albo skopiuj go do katalogu Fonts (`C:\Windows\Fonts`), co wymaga uprawnień administratora.
- Instalacja dla wszystkich użytkowników to niezawodny sposób. Jeśli po ponownym uruchomieniu czcionki nadal nie ma na liście, wpisz nazwę rodziny, którą pokazuje Windows.

### Linux

Graphviz znajduje czcionki przez fontconfig, podobnie jak aplikacja: pyta `fc-list` o znane mu rodziny. Jeśli `fc-list` nie jest zainstalowane,
aplikacja próbuje krótkiej listy znanych nazw czcionek i zachowuje te, które Graphviz potrafi narysować.

::: info Zainstaluj fontconfig
Zainstaluj pakiet `fontconfig`: Graphviz polega na nim w sprawie czcionek.
:::

Aby dodać czcionkę, skopiuj plik do `~/.local/share/fonts` dla siebie albo do `/usr/local/share/fonts` dla wszystkich użytkowników komputera. Następnie poproś
fontconfig o ponowne wyszukanie i uruchom Graph Modeler ponownie. Aby sprawdzić, czy fontconfig ma daną czcionkę i pod jaką nazwą, wyświetl listę czcionek i poszukaj
swojej; nazwa, której należy użyć, to wypisana nazwa rodziny.

::: code-group

```bash [Wyszukaj ponownie]
fc-cache -f
```

```bash [Znajdź nazwę czcionki]
fc-list : family | sort -u | grep -i "part of the name"
```

:::

### macOS

Aplikacja najpierw pyta `fc-list`, tak jak w systemie Linux, a Graphviz z Homebrew instaluje razem ze sobą fontconfig. Program uruchomiony z Findera nie dostaje
katalogów, które Homebrew dodaje w terminalu, więc `fc-list` często nie zostaje znalezione.

| Jeśli | Aplikacja |
| --- | --- |
| `fc-list` zostanie znalezione | Używa jego listy. |
| `fc-list` nie zostanie znalezione | Odczytuje listę z systemowego raportu czcionek, który obejmuje czcionki zainstalowane w aplikacji Album z czcionkami. |
| To też się nie uda | Oferuje krótką listę czcionek dostarczanych z macOS i pomija te, które nie są zainstalowane. |

Aby dodać czcionkę, otwórz plik czcionki i naciśnij **Zainstaluj czcionkę** w aplikacji Album z czcionkami albo skopiuj go do `~/Library/Fonts` (dla siebie) lub `/Library/Fonts` (dla
wszystkich).

Jeśli zainstalowana czcionka się nie pojawia albo pojawia się, ale nie jest rysowana, napisz do [pomocy technicznej](/pl/support/), co zrobiłeś i co pokazał Projektant stylów.

## Gdy udostępniasz obraz

To, jak czcionka podróżuje, zależy od publikowanego pliku.

| Plik | Jak podróżuje czcionka |
| --- | --- |
| **PNG** | Obraz złożony z punktów, więc wszędzie wygląda tak samo. Czcionka musi być zainstalowana tylko na komputerze, który go utworzył. |
| **SVG** | Tekst pozostaje tekstem, z **nazwą** czcionki. Litery rysuje komputer, który otwiera plik. |

::: warning Czcionka, której nie ma druga osoba, jest w SVG zastępowana
Tekst może wtedy być szerszy lub węższy niż ramki, które Graphviz dopasował do Twojej czcionki. Czcionka, którą ma większość komputerów, na przykład `Arial`,
`Helvetica`, `Times New Roman` lub `Courier New`, to bezpieczniejszy wybór dla pliku SVG, który trafi do innych osób.
:::

- Jeśli musisz użyć specjalnej czcionki w SVG, wyślij razem z nim plik PNG albo powiedz odbiorcom, którą czcionkę mają zainstalować.
- Aplikacja zapisuje pogrubienie i kursywę w SVG w sposób zrozumiały dla przeglądarki. Zob. [kartę SVG](/pl/docs/svg/).

## Zaczynanie od nowa

Jeśli lista wygląda źle, zamknij Graph Modeler i usuń katalog `fonts` w katalogu danych aplikacji. Zostanie utworzony ponownie przy następnym uruchomieniu.

Katalog danych nazywa się `Graph Modeler` i znajduje się w:

| System | Gdzie |
| --- | --- |
| Windows | `%APPDATA%\Graph Modeler\fonts` |
| macOS | `~/Library/Application Support/Graph Modeler/fonts` |
| Linux | `~/.config/Graph Modeler/fonts` |
