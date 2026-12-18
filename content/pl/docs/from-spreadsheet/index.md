---
title: "Wizualizacja relacji z arkusza Excel jako grafu"
description: "Zamień arkusz Excel z osobami i ich przełożonymi, albo dowolne wiersze wskazujące na siebie nawzajem, w diagram grafu. Wybierz kolumny w programie Graph Modeler; bez formuł i kodu."
---

# Wizualizacja relacji z arkusza Excel jako grafu

::: info Tłumaczenie
To tłumaczenie udostępniamy dla wygody. Wiążąca jest [wersja angielska](/docs/from-spreadsheet/).
:::

Wiele arkuszy Excel zawiera relacje, choć tego nie mówi: pracownik i jego przełożony, zadanie i to, od czego zależy, część i część, do której wchodzi.
Każdy wiersz wskazuje na inny wiersz. Graph Modeler zamienia taki arkusz w graf. Wskazujesz, które kolumny zawierają dwa końce, a Graphviz go rysuje.
Nie piszesz formuł ani kodu.

Ta strona zajmuje kilka minut. Używa małego arkusza z siedmioma osobami i ich przełożonymi, który możesz <a href="/examples/excel-to-graph/team.xlsx" download>pobrać</a>.
Osoby są zmyślone.

## Arkusz

Jeden wiersz na osobę. Pierwszy wiersz zawiera nazwy kolumn, a arkusz nazywa się `People`.

| Employee | Manager | Department |
| --- | --- | --- |
| Dana Reyes | | Executive |
| Omar Haddad | Dana Reyes | Engineering |
| Mei Tanaka | Dana Reyes | Finance |
| Lucas Meyer | Omar Haddad | Engineering |
| Ravi Kumar | Omar Haddad | Engineering |
| Tom Walsh | Mei Tanaka | Finance |
| Ana Silva | Lucas Meyer | Engineering |

- Każda osoba ma swój wiersz, więc każda osoba jest węzłem. Kolumna **Employee** je nazywa.
- **Manager** mówi, komu każda osoba podlega. To krawędź od przełożonego do osoby.
- Dana Reyes nie ma przełożonego, więc arkusz tworzy węzeł dla Dany i żadnej krawędzi wskazującej na ten węzeł. Wiersz z pustym końcem jest pomijany przy tworzeniu krawędzi i nie wymaga to żadnego ustawienia.
- **Department** nada osobom kolor.

To ten sam kształt, co w arkuszu Excel z listą części i zespołem, do którego każda należy, zadań i zadania poprzedzającego albo kont i ich kont nadrzędnych.
Arkusz musi tylko powiedzieć w każdym wierszu, na kogo lub co wiersz wskazuje.

## Tworzenie grafu

1. Otwórz program Graph Modeler i naciśnij **Zapisz jako** w lewym panelu. Zapisz projekt w folderze, w którym leży skoroszyt. Plik obok pliku projektu jest zapamiętywany tylko z nazwy, więc projekt działa nadal po przeniesieniu folderu.
2. Przejdź na kartę **Mapowania**, wybierz **Wybierz plik…** i wskaż skoroszyt. Okno podaje nazwę arkusza i liczbę jego wierszy, w skoroszycie z kilkoma arkuszami pozwala wybrać jeden z nich i pokazuje pierwsze pięć wierszy. Naciśnij **OK**.
3. Wybierz u góry karty **Krawędź**. Ustaw **Pozycję** na `Manager`, a **Pozycję powiązaną** na `Employee`. Naciśnij **Zapisz**. Strzałka prowadzi od każdego przełożonego do osoby, która mu podlega.
4. Naciśnij **Węzeł**. Pola zostają takie, jakie były. Ustaw **Pozycję** na `Employee` i **Nazwę stylu** na `Department`. Zostaw **Etykietę** jako `(brak kolumny)`: węzeł bez etykiety nosi nazwę swojej **Pozycji**. Naciśnij **Zapisz**.
5. Program wyświetla listę stylów, które jeszcze nie istnieją, `Engineering`, `Executive` i `Finance`. Naciśnij **Dodaj je i zapisz**. Zostaną dodane z pustym formatem, więc program narysuje je domyślnym wyglądem, dopóki nie nadasz im innego.
6. Naciśnij **Uruchom SQL** w lewym panelu. Wiersze pojawią się na karcie **Dane**, a graf zostanie narysowany.

<img class="shot shot-light" src="/shots/excel-mappings-light.png" alt="Karta Mapowania z dwoma mapowaniami na liście po lewej, krawędzią i węzłem, oraz edytorem węzła po prawej">
<img class="shot shot-dark" src="/shots/excel-mappings-dark.png" alt="Karta Mapowania w ciemnym motywie">

::: tip Dlaczego tutaj wystarczy jedno mapowanie węzłów
Każdy w tym arkuszu ma własny wiersz, także przełożeni. Arkusz, w którym przełożony pojawia się tylko w kolumnie **Manager**, bez własnego wiersza, potrzebuje drugiego mapowania węzłów z **Pozycją** ustawioną na `Manager`.
Zob. [Krawędzie i ich węzły](/pl/docs/mappings/#krawedzie-i-ich-wezły).
:::

::: tip Zapisz nie uruchamia skryptu
**Zapisz** tylko zapisuje mapowanie. Graf pojawia się po naciśnięciu **Uruchom SQL**.
:::

## Nadanie działom wyglądu

Trzy style działów istnieją, ale wyglądają tak samo. Aby je pokolorować:

1. Otwórz kartę **Style** i kliknij komórkę **Format** stylu `Engineering`. Naciśnij ołówek, który otwiera styl w [Projektancie stylów](/pl/docs/designer/).
2. Wybierz kolor wypełnienia i naciśnij **Zapisz w stylach**. To samo zrób dla `Finance` i `Executive`.
3. Wróć na kartę **Diagram**. Każda osoba z działu podąża teraz za jego stylem, a zmiana stylu zmienia wszystkie naraz.

<img class="shot shot-light" src="/shots/excel-styles-light.png" alt="Karta Style z listą trzech stylów działów, każdy z podglądem koloru">
<img class="shot shot-dark" src="/shots/excel-styles-dark.png" alt="Karta Style w ciemnym motywie">

<ExampleDiagram image="/examples/excel-to-graph/team.svg" alt="Schemat podległości siedmiu osób, z Daną Reyes na górze i osobami pod nią, pokolorowanymi według działu" caption="Schemat podległości pokolorowany według działu." />

Zob. [Karta Style](/pl/docs/styles/).

## Rysowanie jako schemat od góry do dołu

Otwórz kartę **Diagram**. Przyciski nad obrazem zmieniają silnik układu i kierunek. Układ `dot` rysowany od góry do dołu umieszcza przełożonych nad osobami, które im podlegają,
co jest zwykłym sposobem czytania linii podległości. Zob. [Karta Diagram](/pl/docs/diagram/).

## Wyprowadzenie obrazu

W lewym panelu, w części **Publikuj**, wybierz, gdzie trafią pliki, i naciśnij **Publikuj**. Diagram może być plikiem SVG, PNG lub PDF, a ten sam graf można zapisać jako
[graf wiedzy](/pl/docs/knowledge-graph/) w formacie JSON. Zob. [Publikowanie](/pl/docs/publishing/).

## Gdy arkusz się zmienia

Graf powstaje z pliku za każdym razem, gdy naciśniesz **Uruchom SQL**. Zmień arkusz w Excelu, zapisz go i uruchom ponownie. Aby użyć innego skoroszytu z tymi samymi
kolumnami, nadaj mu nazwę pierwszego i umieść go w tym samym folderze, a mapowania pozostaną takie same.

## Ograniczenia

- Pierwszy wiersz arkusza jest odczytywany jako nazwy kolumn. Kolumna bez nagłówka otrzymuje nazwę od swojej pozycji, na przykład `F3`.
- Graph Modeler czyta zapisany plik. Najpierw zapisz skoroszyt lub go zamknij, aby miał najnowsze wartości.
- Arkusz zawierający więcej niż około 5 milionów komórek jest odrzucany z komunikatem, który mówi, co zrobić. Zob. [Plik, który jest za duży](/pl/docs/sql/#plik-ktory-jest-za-duzy).
- Program czyta pliki `.xlsx` i `.ods`. Skoroszyt w starym formacie `.xls` najpierw zapisz jako `.xlsx`.
- Graph Modeler jest bezpłatny do użytku osobistego, edukacyjnego, badawczego oraz innych celów niekomercyjnych. Do pracy zob. [Ceny](/pl/pricing/).

## Dalej

- Narysuj osoby z jednego działu w ramce za pomocą [klastrów](/pl/docs/sql-extensions/clusters/) albo części **Grupuj w klastry** na [karcie Mapowania](/pl/docs/mappings/#grupuj-w-klastry).
- Wybierz, które wiersze rysować, albo posortuj je lub ogranicz, w części **Więcej opcji** na [karcie Mapowania](/pl/docs/mappings/#wiecej-opcji).
- Zacznij od pliku CSV: [Graf z pliku CSV](/pl/docs/from-csv/).
