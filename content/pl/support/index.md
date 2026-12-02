---
title: "Pomoc i częste pytania"
description: "Jak uzyskać pomoc dotyczącą Graph Modeler: co napisać w wiadomości, odpowiedzi na częste pytania i jak zgłosić problem."
---

# Pomoc

## Prośba o pomoc

Napisz na adres [support@graphmodeler.com](mailto:support@graphmodeler.com). Pomoże, jeśli podasz:

- Co robiłeś i czego się spodziewałeś.
- Co stało się zamiast tego, z komunikatem, jeśli się pojawił.
- **Informacje dla pomocy technicznej** ze [strony O programie](/pl/docs/about/). Przycisk **Kopiuj** umieszcza je w schowku.
- Plik projektu, jeśli nie jest prywatny. Najpierw usuń z niego wszystko, czego nie chcesz udostępniać.

## Pytania, które ludzie zadają

### Program mówi, że nie znaleziono Graphviz

Obrazy, podglądy oraz pliki PNG, PDF i SVG wymagają Graphviz. Kopia jest dołączona do programu i tworzy obrazy SVG; PNG i PDF wymagają
pełnego Graphviz, który instaluje się osobno. Zob. [Dołączony Graphviz](/pl/docs/builtin-graphviz/) i [Instalacja Graphviz](/pl/download/#zainstaluj-graphviz).

- Strona **O programie** pokazuje, który z nich znalazł program.
- Po instalacji naciśnij przycisk, aby sprawdzić ponownie, albo uruchom program od nowa.
- Wszystko, co nie jest obrazem, działa bez niego, a komunikat możesz zamknąć krzyżykiem.

### Obraz w moim pliku PNG jest rozciągnięty, a na ekranie nie

Tak rysuje Graphviz, co opisuje strona [Projektant stylów](/pl/docs/designer/#obrazy-w-wezłach).

| Format | Obraz w węźle, który jest od niego większy |
| --- | --- |
| SVG | Zachowuje proporcje. |
| PNG lub PDF | Jest skalowany, aby wypełnić węzeł. |

Skaluj w obu kierunkach naraz (`imagescale=true`) albo nadaj węzłowi kształt obrazu.

### Gdzie trafiły moje opublikowane pliki?

Do katalogu pokazanego w sekcji **Publikowanie** [lewego panelu](/pl/docs/left-pane/). Na początku jest to katalog pliku projektu, który otworzyłeś lub zapisałeś, a gdy go nie ma, Twój katalog Dokumenty.

Po publikowaniu pliki są tam wymienione, a kliknięcie otwiera wybrany plik.

### Moje zapytanie działa w programie Excel, a tutaj nie

Zapytania są wykonywane w SQLite, a nie w silniku bazy danych programów Excel i Access, więc niektóre funkcje i przyzwyczajenia się różnią.

Komunikat wiersza, który się nie powiódł, mówi, czego nie zrozumiał, a strona [karty SQL](/pl/docs/sql/) wymienia, co jest odtworzone, a co nie.

### Otwarcie pliku SVG wywołało pytanie

Plik zawiera skrypt. Pochodzi on z reguł na [karcie SVG](/pl/docs/svg/), które dodają pasek narzędzi i powiększanie.

::: warning Otwieraj go tylko wtedy, gdy ufasz regułom
Program pyta przed otwarciem pliku ze skryptem, bo przeglądarka go uruchomi. Otwórz go tylko wtedy, gdy sam napisałeś reguły albo ufasz osobie, która je napisała.
:::

### Co to za obciążenie na wyciągu z mojej karty?

Zakup licencji Graph Modeler pojawia się jako `POLAR*graph-modeler`, bo płatność pobiera Polar, który sprzedaje licencje. Paragon, który wysyła
Polar, pokazuje tę samą nazwę.

Jeśli nie rozpoznajesz obciążenia, napisz na adres [sales@graphmodeler.com](mailto:sales@graphmodeler.com), zanim je zakwestionujesz, o co prosi [Polityka zwrotów](/pl/refunds/).

### Mój klucz licencyjny nie jest przyjmowany

Skopiuj cały klucz z portalu klienta Polar, czyli ze strony, którą otwiera przycisk **Access purchase** w e-mailu z zakupem po podaniu 6-cyfrowego kodu, bez dodawania spacji.

| Komunikat mówi | Oznacza to |
| --- | --- |
| Klucz jest **nieprawidłowy** | Polar go nie zna. |
| Klucz **nie jest już aktywny** | Został zwrócony albo wyłączony. Programu można nadal używać na bezpłatnych [warunkach osobistych](/pl/license/). |
| **Nie udało się połączyć** z serwerem | Internet, zapora sieciowa lub serwer proxy; spróbuj ponownie później. |

Jeśli pobrano opłatę, a klucz nie działa, napisz na adres [sales@graphmodeler.com](mailto:sales@graphmodeler.com), podając imię i nazwisko z zamówienia. Zob.
[Twoja licencja](/pl/docs/about/#twoja-licencja).

### Czy mogę zmienić kolory programu?

Program ma motyw jasny i ciemny. Przełącznik to **Tryb ciemny**, z księżycem, na pasku tytułu, a na początku podąża za wyborem Twojego systemu.

Obraz grafu zachowuje własne kolory, czyli te z Twoich stylów.

## Zgłaszanie problemu

Jeśli coś nie działa tak, jak mówi ta witryna, warto o tym napisać, nawet jeśli to drobiazg. Podaj, na której stronie to przeczytałeś.
