---
description: "Karta SVG dodaje do publikowanego pliku SVG pasek narzędzi, powiększanie i przesuwanie, filtry i podświetlanie za pomocą reguł znajdź i zamień. Jest wyłączona, dopóki jej nie włączysz."
---

# Karta SVG

SVG to format obrazu, który otwiera się w przeglądarce, a zwykły plik SVG to tylko rysunek. Karta SVG może dodać do niego działanie: pasek narzędzi,
powiększanie i przesuwanie, filtry oraz podświetlanie tego, co klikniesz.

::: warning Reguły dodają skrypt
Karta przepisuje tekst SVG za pomocą listy **reguł**, a **reguły dodają skrypt**. Dlatego ta karta jest wyłączona, dopóki jej nie włączysz. Zob.
[Dlaczego to kwestia bezpieczeństwa](#dlaczego-to-kwestia-bezpieczenstwa).
:::

<img class="shot shot-light" src="/shots/svg-light.png" alt="Karta SVG z przełącznikiem i listą reguł znajdź i zamień">
<img class="shot shot-dark" src="/shots/svg-dark.png" alt="Karta SVG w ciemnym motywie">

## Włączanie

Pole **Przetwarzanie końcowe wyjścia SVG** jest wyłączone przy każdym otwarciu projektu i pozostaje wyłączone, dopóki go nie włączysz.

| Pole | Diagram i publikowane pliki SVG |
| --- | --- |
| Wyłączone | Dokładnie to, co narysował Graphviz. |
| Włączone | Reguły są wykonywane na pokazywanym diagramie i na każdym zapisywanym pliku SVG. |

::: warning Włączaj je tylko dla reguł, którym ufasz
Plik projektu zawiera własne reguły, a projekt, który dał Ci ktoś inny, może mieć reguły robiące coś, czego się nie spodziewasz.
Dlatego pole jest wyłączone za każdym razem, gdy projekt jest otwierany.
:::

Włączenie go zmienia też sposób, w jaki karta Diagram pokazuje obraz. Bez niego obraz jest częścią strony programu, oczyszczoną ze skryptów, a podpowiedzi i kliknięcia
działają. Z nim diagram jest pokazywany jako strona utworzona przez reguły, we własnej ramce, aby dodane przez nie skrypty mogły działać. Zob.
[Jak pokazywany jest obraz](/pl/docs/diagram/#jak-pokazywany-jest-obraz).

## Reguły

Reguła ma pola **Znajdź** i **Zamień** i jest zwykłą zamianą tekstu, bez specjalnych kodów do nauczenia się. Reguły są wykonywane od góry, a każda
z nich zastępuje każde wystąpienie swojego **Znajdź** w tekście SVG.

| Element | Działanie |
| --- | --- |
| **Dodaj** (przycisk z plusem u góry) | Dodaje regułę. |
| Przyciski na końcu wiersza | Przesuwają regułę w górę lub w dół, dodają nową pod nią albo ją usuwają. |
| Sześć kropek przed nimi | Przeciągnij, aby przenieść regułę dalej za jednym razem. Linia pokazuje, gdzie trafi, a **Esc** ją cofa. |
| Ołówek obok komórki | Otwiera okno z całym tekstem, na potrzeby długiego skryptu, który może zawierać reguła. |
| Komórka **#** | Zamienia regułę w komentarz. Reguła w komentarzu jest pomijana i służy też jako notatka. |
| **Reguły standardowe** | Zastępuje wszystkie reguły tymi, które są dostarczane z aplikacją. |

- Przyciski na końcu wiersza są widoczne w wierszu pod wskaźnikiem, w wybranym wierszu i w wierszu, w którym piszesz, a także w pierwszym wierszu, gdy żaden nie jest wybrany.
- Komórka pokazuje długi tekst jako jego początek, z liczbą znaków obok.

### Okno długiego tekstu

<img class="shot shot-light" src="/shots/svg-edit-light.png" alt="Okno edycji tekstu zamiany reguły, zawierające skrypt">
<img class="shot shot-dark" src="/shots/svg-edit-dark.png" alt="Okno edycji tekstu zamiany reguły, zawierające skrypt, w ciemnym motywie">

| Element | Działanie |
| --- | --- |
| **Zawijaj tekst** | Zawija długie wiersze. |
| **Zapisz** | Zachowuje zmiany. |
| **Anuluj** | Odrzuca je. |

### Reguły standardowe

Reguły widoczne powyżej to reguły standardowe. Kilka pierwszych to notatki, a pozostałe wstawiają do SVG pasek narzędzi, powiększanie i podświetlanie, po jednym
fragmencie na regułę.

Reguły standardowe opierają się na pracy Barta Brooda w projekcie
[dynamic-SVG-from-Graphviz](https://github.com/BartBrood/dynamic-SVG-from-Graphviz). Dodają pasek narzędzi, powiększanie i przesuwanie, filtry
oraz podświetlanie po kliknięciu, a zmiany w nich są pokazywane w liczniku u góry karty.

## Dlaczego to kwestia bezpieczeństwa

Plik SVG może zawierać skrypt, a przeglądarka uruchamia go, gdy plik jest otwierany bezpośrednio. Przy włączonym przetwarzaniu końcowym publikowany plik SVG
zawiera skrypt, który umieściłeś Ty lub osoba, która napisała reguły.

| Gdzie jest pokazywany plik SVG | Czy jego skrypt może się uruchomić? |
| --- | --- |
| **Na ekranie**, w aplikacji | Tylko w ramce bez dostępu do aplikacji i do czegokolwiek na Twoim komputerze. |
| **Opublikowany plik** otwarty w przeglądarce jako osobna strona | Tak, więc jest tak bezpieczny jak jego reguły. Otwieraj tylko pliki SVG, których regułom ufasz. |
| Jako obraz na innej stronie, na przykład w znaczniku `<img>` | Nie. |

::: tip Aplikacja pyta przed otwarciem pliku ze skryptem
Gdy otwierasz opublikowany plik SVG ze skryptem z listy w lewym panelu, aplikacja najpierw pyta, a bezpieczna odpowiedź jest tą, od której zaczyna.
Plik SVG bez skryptu, czyli taki, jaki powstaje przy wyłączonym przetwarzaniu końcowym, można otworzyć bez pytania.
:::

## Czcionki i obrazy

- **Pogrubienie i kursywa.** Są widoczne w przeglądarce tylko wtedy, gdy styl czcionki jest tam, gdzie szuka go strona, więc aplikacja dodaje go do każdego zapisywanego pliku SVG, z przetwarzaniem końcowym lub bez.
- **Czcionki na innym komputerze.** To, których czcionek używa plik i co się z nimi dzieje na innym komputerze, opisuje strona [Czcionki](/pl/docs/fonts/).

::: info Obrazy w węzłach są łączami
Obraz w węźle jest w pliku SVG łączem, więc jest widoczny tylko wtedy, gdy plik można znaleźć z miejsca, w którym jest SVG, na przykład w katalogu `images` obok niego.
:::
