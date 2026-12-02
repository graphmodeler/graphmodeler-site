---
description: "Styl to nazwa i format Graphviz. Zobacz, jak karta Style nazywa i pokazuje w podglądzie style węzłów, krawędzi i klastrów, których używają Twoje wiersze."
---

# Karta Style

Styl to nazwa i format. Wiersz na karcie [Dane](/pl/docs/data/) wskazuje styl, a format tego stylu jest stosowany
do węzła, krawędzi lub klastra, który tworzy wiersz.

Zmień styl raz, a każdy wiersz, który go używa, podąży za zmianą.

<img class="shot shot-light" src="/shots/styles-light.png" alt="Karta Style z obrazkiem tego, co rysuje każdy styl">
<img class="shot shot-dark" src="/shots/styles-dark.png" alt="Karta Style w ciemnym motywie">

## Kolumny

| Kolumna | Co zawiera |
| --- | --- |
| **#** | Kliknij, aby zamienić styl w komentarz. Styl w komentarzu nie jest używany. |
| **Nazwa stylu** | To, co wiersz wpisuje w komórce **Nazwa stylu**. Wielkość liter w nazwach nie ma znaczenia. Jeśli dwa style mają tę samą nazwę, wygrywa pierwszy, a oba są pokazane na czerwono. |
| **Podgląd** | Obrazek stylu narysowany przez Graphviz. Wymaga Graphviz i informuje, gdy go nie ma. |
| **Opis** | Twoja własna notatka. Trafia też do grafu wiedzy. |
| **Format** | Atrybuty Graphviz, na przykład `shape="box" style="rounded,filled"`. Kliknij komórkę, a pojawi się w niej przycisk z ołówkiem; ołówek otwiera [Projektant stylów](/pl/docs/designer/) z wczytanym tym stylem. Zob. [Edycja formatu w Projektancie stylów](#edycja-formatu-w-projektancie-stylow). Pokazywany czcionką kodu, z nazwami i wartościami w kolorze. |
| **Właściwości** | Fakty, które nie zmieniają rysunku, ale trafiają do grafu wiedzy, na przykład `kind="app"`. Ołówek otwiera małą siatkę. Pokazywane tak jak **Format**. |
| **Rodzaj stylu** | Do czego służy styl: **Węzeł**, **Krawędź**, **Początek klastra**, **Koniec klastra**, **Słowo kluczowe** lub **Natywny DOT**. |
| Jedna kolumna dla każdego **widoku** | Czy styl jest używany w tym widoku. |

::: tip Styl może otoczyć etykietę wiersza
Format może zawierać `{label}`, `{xlabel}`, `{taillabel}` i `{headlabel}`, a w ich miejsce są wstawiane wartości z wiersza. Zob. [Symbole zastępcze](/pl/docs/placeholders/).
:::

**Ctrl+F** znajduje tekst w komórkach stylów, a **Ctrl+H** go zamienia, na przykład kolor, którego używa kilka formatów. Zob. [Znajdź i zamień](/pl/docs/find-and-replace/).

## Edycja formatu w Projektancie stylów

Format możesz wpisać ręcznie albo zbudować go za pomocą elementów karty [Projektant stylów](/pl/docs/designer/) i na bieżąco oglądać, jak jest rysowany.

1. Kliknij komórkę **Format** stylu. W komórce pojawi się przycisk z **ołówkiem**.
2. Kliknij ołówek. Otworzy się karta Projektant stylów z wczytanym stylem: jego format jest rozkładany na części, każdy atrybut jest ustawiany we własnym elemencie, a
   Projektant stylów podaje, który styl wczytał.
3. Zmień ustawienia. Format, który tworzą, jest pokazywany obok obrazka.
4. Naciśnij **Zapisz w stylach**. Styl o tej nazwie na karcie Style zostanie zaktualizowany.

| Rodzaj stylu | Gdzie edytuje się jego format |
| --- | --- |
| **Węzeł**, **Krawędź**, **Początek klastra** | W Projektancie stylów, za pomocą ołówka. |
| **Koniec klastra**, **Słowo kluczowe**, **Natywny DOT** | W komórce, bo nie mają elementów w Projektancie stylów. |

Ołówek w komórce **Właściwości** otwiera zamiast tego małą siatkę dla nich.

## Sześć stylów, które ma każdy projekt

Każdy projekt ma sześć stylów nazwanych od rodzajów: `node`, `edge`, `subgraph-open`, `subgraph-close`, `keyword` i `native`.

::: info Wiersze bez stylu używają tych stylów
Wiersz, który nie wskazuje stylu, bierze ten, który pasuje do tego, czym jest wiersz, więc zmiana stylu `node` zmienia każdy węzeł,
który nie ma własnego stylu.
:::

## Widoki

Widok to nazwany zestaw używanych stylów, a każdy widok to kolumna wartości tak i nie. Styl wyłączony w widoku nie jest używany podczas rysowania tego
widoku, a wiersz, który go wskazuje, jest pomijany.

<img class="shot shot-light" src="/shots/styles-views-light.png" alt="Karta Style z przyciskami Widoki na pasku narzędzi i kolumną wartości tak i nie dla każdego widoku">
<img class="shot shot-dark" src="/shots/styles-views-dark.png" alt="Karta Style z przyciskami Widoki na pasku narzędzi i kolumną wartości tak i nie dla każdego widoku, w ciemnym motywie">

::: tip Jeden zestaw danych, kilka diagramów
Widok, który pomija style szczegółów, daje przegląd, a widok, który włącza je wszystkie, daje pełny obraz. Publikowanie może
zapisać jeden widok albo każdy widok.
:::

Przyciski widoków na pasku narzędzi, z podpisem **Widoki**, działają na widok, którego kolumnę ostatnio kliknąłeś:

| Element | Działanie |
| --- | --- |
| Pole **Nazwa** | Zawiera jego nazwę. Wpisz nową nazwę, aby go przemianować. |
| Dwa przyciski kolumn | Dodają widok przed nim lub po nim, z tymi samymi używanymi stylami. |
| Kciuk w górę | Włącza w widoku każdy styl. |
| Kciuk w dół | Wyłącza w widoku każdy styl. |
| Kosz | Usuwa widok. Ostatniego nie można usunąć. |

## Podglądy

Przyciski **Podglądy** rysują ponownie każdy obrazek oraz usuwają obrazki i kolumnę **Podgląd**.

- Podglądy są rysowane po kilka naraz, więc projekt z wieloma stylami wypełnia się stopniowo.
- Styl, którego format wskazuje plik z obrazem, rysuje go, a plik jest odnajdywany tak samo jak na diagramie.

## Nazwy stylów klastrów

Klaster jest rysowany za pomocą dwóch stylów: jednego, który go otwiera, i jednego, który go zamyka. Na karcie **Ustawienia** grupa „Nazwy stylów klastrów” ustawia
słowa dodawane do nazwy klastra dla tych dwóch stylów, na początku `Begin` i `End`, oraz sposób ich łączenia.

Klaster `Warehouse` może więc mieć style `Warehouse Begin` i `Warehouse End`, a pierwszy może zawierać etykietę i kolory ramki.
