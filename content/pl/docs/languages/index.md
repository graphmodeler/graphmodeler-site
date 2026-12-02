---
description: "Wybierz język kart, przycisków i komunikatów Graph Modeler na karcie Ustawienia i używaj własnego pliku językowego. Tekst licencji pozostaje w języku angielskim."
---

# Języki

Graph Modeler może pokazywać karty, przyciski, podpowiedzi i komunikaty w innych językach. Angielski jest wbudowany, a inny język jest dostarczany jako
plik językowy, który program znajduje bez nowego instalatora.

Z programem, oprócz angielskiego, jest dostarczanych dziesięć języków oraz angielski z pisownią brytyjską; są wymienione [niżej](#jezyki-dostarczane-z-programem).
Przetłumaczona jest każda karta, każdy przycisk, każda podpowiedź i każdy komunikat, a także pasek menu u góry okna.

## Wybieranie języka

Na karcie [Ustawienia](/pl/docs/settings/) grupa **Język** u góry ma listę.

| Pozycja | Co robi |
| --- | --- |
| **Automatycznie** | Podąża za językiem Twojego komputera, gdy Graph Modeler go ma, a gdy nie ma, używa angielskiego. Podaje, którego języka używa w danej chwili, na przykład **Automatycznie (Polski)**. |
| Każda inna pozycja | Język nazwany we własnym języku, na przykład Polski. Wybranie go od razu zmienia okno. |

### Jak wybiera Automatycznie

Bierze pierwszy język z listy Twojego komputera, który ma Graph Modeler.

| Twój komputer | Dostaje |
| --- | --- |
| Niemiecki szwajcarski | Niemiecki |
| Hiszpański meksykański | Hiszpański |
| Portugalski | Portugalski brazylijski |
| Chiński tradycyjny (Tajwan, Hongkong, Makau) | Nie plik uproszczony: zamiast niego próbowany jest następny język z Twojej listy, a potem angielski. |
| Angielski z regionem innym niż amerykański (Kanada, Wielka Brytania, Australia, Nowa Zelandia, Irlandia, Indie, Republika Południowej Afryki i tak dalej) | Pisownię brytyjską. |

::: info Twój projekt się nie zmienia
Wybór jest zapisywany na tym komputerze, a nie w projekcie, więc projekt, który wyślesz komuś innemu, nie zmienia jego języka. Twoje
dane, wpisane przez Ciebie nazwy stylów i atrybuty Graphviz należą do Ciebie i pozostają takie, jak je zapisałeś.
:::

Język dostarczony z Graph Modeler, którego nie sprawdził żaden człowiek, jest oznaczony jako **(tłumaczenie maszynowe)**, a mówi o tym też uwaga pod listą. Sprawdzony pokazuje tylko swoją nazwę.

## Co pozostaje w języku angielskim

| Co | Dlaczego |
| --- | --- |
| **Ta witryna w językach innych niż [polski](/pl/)** | Przeglądarka może tłumaczyć stronę podczas czytania. |
| **Sam tekst licencji** | Aby nic nie zgubiło się w tłumaczeniu. Pytania i przyciski wokół niego są przetłumaczone, w aplikacji i w tej witrynie. |
| **Własne słowa Graphviz**, takie jak nazwy atrybutów i kształtów, oraz słowa SQL | Nazwy kolumn, które zwraca zapytanie (`Item`, `Related Item`, `Style Name`), wpisuje się w skryptach. |
| **Słowa stanu uruchomienia SQL:** `SUCCESS`, `FAILURE`, `SKIPPED` i `FILTERED OUT` | Program je czyta. |
| **Informacje dla pomocy technicznej** na stronie [O programie](/pl/docs/about/) | Są kopiowane dla osoby, która Ci pomaga. |

Na karcie [Dane](/pl/docs/data/) nagłówek w innym języku pokazuje w podpowiedzi angielską nazwę, na przykład **SQL: Related Item**.

## Własny plik

Plik językowy to plik PO, czyli format, który czytają i zapisują narzędzia tłumaczeniowe, takie jak [Poedit](https://poedit.net/). Aby użyć pliku lub go zmienić:

1. Naciśnij **przycisk katalogu** pod listą języków. Otwiera katalog na Twoje własne pliki językowe.
2. Umieść w nim plik. Jego nazwa to znacznik języka, na przykład `nl.po`, `pl-mine.po` lub `en-CA.po`. Podkreślenie, które zapisuje Poedit, jak w `en_GB.po`, jest odczytywane jako łącznik, a
   wiersz `Language` w pliku musi wskazywać ten sam język.
3. Naciśnij **przycisk ponownego wczytania**, a potem wybierz język z listy. Jest oznaczony jako **(Twój plik)**, a uwaga pod listą mówi, z którego pliku pochodzi.

::: info Graph Modeler nie rusza Twojego katalogu
Nigdy nie zmienia, nie przenosi ani nie usuwa pliku w tym katalogu i nigdy sam nie wybiera z niego pliku.
:::

### Zmiana języka dostarczonego z programem

Plik w katalogu nie może zastąpić języka dostarczonego z programem. Aby go zmienić:

1. Zrób kopię pod własnym znacznikiem, na przykład `pl-mine`.
2. Ustaw nagłówek `X-GraphModeler-BasedOn` na język, od którego zaczyna.

Kopia zawiera wtedy tylko zmienione przez Ciebie teksty, a resztę bierze z tamtego języka, a potem z angielskiego.

### Gdy plik ma problem

- Tekst, który plik zostawia pusty albo którego nie ma, jest pokazywany po angielsku.
- Plik, którego nie można użyć, jest wymieniony pod listą języków z przyczyną, po angielsku, abyś mógł go poprawić.
- Błędny wiersz pliku jest pomijany, a reszta pliku jest nadal używana.

## Języki dostarczane z programem

Każdy jest na liście pod własną nazwą, a osoby, które przetłumaczyły dany język, są wymienione na stronie **O programie**. Zob. [O programie](/pl/docs/about/).

| Język | Autor |
|---|---|
| Polski | Arek Czak, sprawdzony |
| Deutsch (niemiecki) | Tłumaczenie maszynowe |
| Français (francuski) | Tłumaczenie maszynowe |
| Español (hiszpański) | Tłumaczenie maszynowe |
| Русский (rosyjski) | Tłumaczenie maszynowe |
| 中文 (chiński uproszczony) | Tłumaczenie maszynowe |
| Italiano (włoski) | Tłumaczenie maszynowe |
| 日本語 (japoński) | Tłumaczenie maszynowe |
| Português do Brasil (portugalski brazylijski) | Tłumaczenie maszynowe |
| 한국어 (koreański) | Tłumaczenie maszynowe |
| English (United Kingdom) | Tylko pisownia: colour, centre, millimetres |

::: warning Tłumaczenia maszynowe nie są jeszcze sprawdzone
Powstały na podstawie stałej listy terminów i zostały sprawdzone przez program, ale nie przejrzała ich jeszcze żadna osoba znająca dany język, więc możesz trafić
na niezgrabne lub błędne zdanie.
:::

### Pomoc przy tłumaczeniu

Jeśli znasz jeden z tych języków i chcesz go poprawić, napisz na adres [support@graphmodeler.com](mailto:support@graphmodeler.com).

- Możesz pracować na pliku językowym w programie [Poedit](https://poedit.net/).
- Gdy Twoja praca trafi do programu, zostaniesz wymieniony na stronie O programie i na tej stronie.
- Język, którego tu nie ma, można dodać w ten sam sposób, bez zmiany programu.
