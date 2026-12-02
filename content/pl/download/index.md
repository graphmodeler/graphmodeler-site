---
title: "Pobierz dla systemów Windows, macOS i Linux"
description: "Pobierz Graph Modeler dla systemów Windows, macOS i Linux, z podpisanymi sumami kontrolnymi oraz krokami instalacji i sprawdzania pobranego pliku."
---

# Pobieranie

**Graph Modeler** jest bezpłatny do użytku osobistego, edukacyjnego, badawczego i innego niekomercyjnego. Używanie go w pracy wymaga licencji komercyjnej:
[licencja](/pl/license/) mówi, co obowiązuje, a strona [Cennik](/pl/pricing/) podaje cenę.

Instalator dla systemu Windows jest podpisany certyfikatem, a aplikacja dla Maca jest podpisana i notaryzowana przez Apple, więc żaden z nich nie powinien ostrzegać przy instalacji.

## Pobierz Graph Modeler

To wersja %%release.version%%, wydana %%release.date%% Zob. [historię zmian](/pl/docs/changelog/).

::: info Zanim pobierzesz
Graph Modeler wymaga komputera 64-bitowego: najpierw sprawdź [wymagania systemowe](#wymagania-systemowe).
:::

| Twój komputer | Plik do pobrania | Rozmiar |
| --- | --- | --- |
| **Windows** 10 lub 11, 64-bitowy | [%%release.windows.name%%](%%release.windows.url%%) | %%release.windows.size%% |
| **macOS** 13 lub nowszy, Intel lub Apple silicon | [%%release.mac.name%%](%%release.mac.url%%) | %%release.mac.size%% |
| **Linux**, 64-bitowy, Debian, Ubuntu i pokrewne | [%%release.deb.name%%](%%release.deb.url%%) | %%release.deb.size%% |
| **Linux**, 64-bitowy, każdy inny | [%%release.appimage.name%%](%%release.appimage.url%%) | %%release.appimage.size%% |

Potem:

1. [Zainstaluj go](#instalacja).
2. Zainstaluj też [Graphviz](#zainstaluj-graphviz), aby widzieć obrazy.
3. Po instalacji przycisk **Sprawdź aktualizacje** na jego [stronie O programie](/pl/docs/about/#aktualizacje) powie Ci, kiedy wyjdzie nowsza wersja.

[Strona wydania](%%release.page%%) zawiera te same pliki i listę
sum kontrolnych, abyś mógł [sprawdzić, co pobrałeś](#sprawdz-pobrany-plik).

## Wymagania systemowe

Graph Modeler wymaga **64-bitowego** systemu operacyjnego na procesorze 64-bitowym. Nie ma wersji 32-bitowej: program jest zbudowany na
Electron, który przestał publikować wersje 32-bitowe wraz z wydaniem 44.

| System | Czego potrzebujesz |
| --- | --- |
| **Windows** | Windows 10 lub 11, 64-bitowy. Windows 7, 8 i 8.1 nie są obsługiwane. Instalator odmawia instalacji na 32-bitowym Windows 10, z komunikatem, że wymagany jest system 64-bitowy. |
| **macOS** | macOS 13 (Ventura) lub nowszy, na Macu z procesorem Intel lub Apple silicon. Jeden plik obsługuje oba. Mac, którego Apple zatrzymało na macOS 12 lub starszym, zwykle sprzed 2017 roku, nie jest obsługiwany. |
| **Linux** | Dystrybucja 64-bitowa (x86-64) ze środowiskiem graficznym, na procesorze Intel lub AMD. Plik `.deb` wymaga zwykłych bibliotek środowiska graficznego (GTK 3, NSS i kilku innych), które apt instaluje za Ciebie. Nie ma wersji ARM. |

::: tip Czy mój Windows jest 64-bitowy?
Otwórz **Ustawienia, System, Informacje** i spójrz na **Typ systemu**. Powinno tam być **64-bitowy system operacyjny**.
:::

- **Miejsce na dysku:** około 400 MB po instalacji.
- **Graphviz:** kopia jest dołączona, więc do obrazów SVG nic więcej nie jest potrzebne. Do PNG i PDF zainstaluj pełny Graphviz; zob. [Instalacja Graphviz](#zainstaluj-graphviz).
- **Nic więcej:** nie są potrzebne Node, przeglądarka, Java ani Excel.

## Na czym działał

Graph Modeler to aplikacja na komputer. Podczas tworzenia i testów działał na:

| Rodzina systemu | Wersja systemu / dystrybucja | Urządzenie | Rok urządzenia | Wersja Graphviz | Sposób instalacji Graphviz |
|---------------------------|---------------------------------|----------------------|:-----------:|:----------------:|-----------------------------------------|
| Microsoft Windows | Windows 11 | Lenovo IdeaPad | 2021 | 16.1 | 64-bitowy instalator dla Windows z graphviz.org |
| Apple macOS | macOS 15 Sequoia | Apple iMac | 2013 | 16.1 | `brew install graphviz` |
| Linux oparty na Ubuntu 24.04 | Zorin OS 18.1 z GNOME | Apple iMac | 2013 | 2.42 | `sudo apt install graphviz` |
| Linux oparty na Debianie 13 | Q4OS 6.10 z KDE Plasma | Lenovo Thinkpad T400 | 2010 | 2.42 | `sudo apt install graphviz` |

Działał dobrze na wszystkich urządzeniach, bez względu na ich wiek i system operacyjny.

- Na każdym z nich wypróbowano [kartę SQL](/pl/docs/sql/) ze skoroszytami Excel i LibreOffice, plikami CSV i bazami danych Access.
- Instalatory dla systemów Windows i Linux oraz dla Maca (Intel i Apple silicon razem) są uruchamiane i sprawdzane przez automatyczny test na komputerze danego rodzaju.
- Aplikacja nie wymaga zainstalowanego Node, przeglądarki ani innego programu, poza Graphviz do obrazów.

## Instalacja

Przejdź do instrukcji dla swojego systemu:

| Windows .exe | macOS .dmg | Linux .deb | Linux .AppImage |
|:--:|:--:|:--:|:--:|
| [Instrukcje](#windows) | [Instrukcje](#macos) | [Instrukcje](#plik-deb-dla-systemu-linux) | [Instrukcje](#linux-appimage) |

### Windows

Aby zobaczyć, kto podpisał instalator, kliknij pobrany plik prawym przyciskiem myszy, wybierz **Właściwości**, otwórz kartę **Podpisy cyfrowe**, zaznacz podpis i kliknij **Szczegóły**, a potem
**Wyświetl certyfikat**. Certyfikat jest wystawiony dla **Jeffrey Long**.

::: info Certyfikat ważny kilka dni
Jest ważny tylko kilka dni, jak certyfikaty tego rodzaju usług podpisywania. Podpis niesie znacznik czasu z chwili podpisania
pliku, więc pozostaje ważny po wygaśnięciu certyfikatu.
:::

![Zrzut ekranu certyfikatu podpisu instalatora](/shots/install-win-00.png)

Potem uruchom instalator. Zaczyna się od umowy licencyjnej. Kliknij **I Agree** (Zgadzam się) i postępuj zgodnie z instrukcjami.

![Zrzut ekranu instalatora dla systemu Windows](/shots/install-win-01.png)

::: tip Jeśli mimo to coś ostrzega

Ani przeglądarka, ani Windows nie powinny ostrzegać przed instalatorem, który jest podpisany. Jeśli któreś to zrobi, wybierz **Zachowaj** w przeglądarce albo **Więcej informacji**, a potem **Uruchom mimo to** w
systemie Windows, i proszę, [napisz do mnie](mailto:support@graphmodeler.com) o tym, abym wiedział.
:::

### macOS

Otwórz pobrany plik `.dmg` i przeciągnij Graph Modeler do folderu Aplikacje.

![Zrzut ekranu obrazu dysku macOS z Graph Modeler do przeciągnięcia do folderu Aplikacje.](/shots/install-mac-01.png)

Aplikacja jest podpisana identyfikatorem Apple Developer ID Jeffreya Longa i została sprawdzona przez Apple (notaryzowana), więc macOS otwiera ją bez ostrzeżenia. Za pierwszym razem
macOS pyta raz, czy chcesz otworzyć aplikację pobraną z internetu. Kliknij **Otwórz**.

::: tip Jeśli macOS mimo to odmawia
Jeśli macOS mówi, że aplikacji nie można otworzyć, otwórz **Ustawienia systemowe**, wybierz **Prywatność i ochrona**, przewiń do sekcji **Ochrona** i kliknij **Otwórz mimo to** obok komunikatu o
Graph Modeler, a potem [napisz do mnie](mailto:support@graphmodeler.com), abym wiedział. Mac zarządzany przez Twojego pracodawcę może nie pokazywać **Otwórz mimo to**.
:::

### Plik .deb dla systemu Linux

W systemach Debian, Ubuntu i pokrewnych uruchom to w terminalu, w katalogu, w którym jest pobrany plik:

```bash
sudo apt install ./%%release.deb.name%%
```

Program pojawia się w menu aplikacji, w grupie **Programowanie** (po angielsku Programming lub Development).

::: warning Komunikat ostrzegawczy?
`apt` może zakończyć się uwagą, że `file couldn't be accessed by user _apt`. Ten komunikat jest nieszkodliwy. Oznacza tylko, że apt odczytał plik jako root,
  bo Twój katalog Pobrane jest prywatny.
:::

Jeśli zamiast tego otworzysz plik z menedżera plików, centrum oprogramowania pokazuje przed instalacją okno, które może mówić **Unknown License** i **No age rating information available**.

To okno czyta tylko podstawowe dane pakietu. Po zainstalowaniu Graph Modeler jego strona w centrum oprogramowania pokazuje licencję (Proprietary), klasyfikację dla każdego wieku i adresy internetowe.

### Linux .AppImage

Nadaj plikowi prawo wykonywania, a potem go uruchom:

```bash
chmod +x %%release.appimage.name%%
```

Nowsze Ubuntu potrzebuje też tego:

```bash
sudo apt install libfuse2t64
```

## Zainstaluj Graphviz

Graph Modeler rysuje obrazy za pomocą [Graphviz](https://graphviz.org/download/), bezpłatnego programu instalowanego osobno.

::: info Kopia jest dołączona
Kopia Graphviz jest dołączona do programu (zob. [Dołączony Graphviz](/pl/docs/builtin-graphviz/)) i tworzy obrazy SVG. Zainstaluj pełny
Graphviz, jeśli chcesz obrazów PNG lub PDF albo Graphviz swojego systemu.
:::

Program działa bez żadnego Graphviz we wszystkim poza obrazami: karty Dane, Style, SQL, Graf wiedzy i DOT, ustawienia Projektanta stylów
oraz publikowanie grafu wiedzy i pliku DOT.

| System | Jak go zainstalować |
| --- | --- |
| **Windows** | Uruchom instalator ze strony [graphviz.org/download](https://graphviz.org/download/) albo `winget install Graphviz.Graphviz`. Instalator proponuje dodanie Graphviz do zmiennej PATH. Zgódź się, jeśli możesz, ale program szuka też w zwykłych katalogach instalacji. |
| **macOS** | `brew install graphviz`, za pomocą [Homebrew](https://brew.sh). Na starszym Macu z procesorem Intel Homebrew może musieć zbudować Graphviz i potrzebne mu programy ze źródeł, co może trwać godzinami. |
| **Debian i Ubuntu** | `sudo apt install graphviz`. |
| **Fedora** | `sudo dnf install graphviz`. |

Każda nowsza wersja powinna działać. Program był uruchamiany z wersjami od 2.42, którą niektóre dystrybucje Linuksa nadal dostarczają, do 16.1.
Nowsze wersje mają więcej, więc tam, gdzie masz wybór, nowsza jest lepsza.

### Sprawdzenie, czy zadziałało

Naciśnij **O programie** na pasku tytułu. Wiersz **Graphviz** pokazuje znalezioną wersję albo `not found`.

::: tip Zainstalowałeś go, gdy program był otwarty?
Naciśnij przycisk ponownego sprawdzenia na karcie, która mówi, że go nie znaleziono, albo zamknij program i uruchom go ponownie, bo program dostaje listę
miejsc do przeszukania tylko przy uruchomieniu.
:::

## Twoje dane

[Karta SQL](/pl/docs/sql/) czyta skoroszyty Excel i LibreOffice (`.xlsx`, `.ods`), pliki CSV i TSV, bazy danych Access i bazy danych SQLite.
Do ich odczytu nie trzeba niczego instalować, a Excel nie jest potrzebny.

W systemie Linux używaj arkusza LibreOffice lub ONLYOFFICE zapisanego jako `.xlsx`, pliku `.ods` z LibreOffice albo pliku CSV wyeksportowanego z programu, który przechowuje dane.

## Sprawdź pobrany plik

Każda strona wydania ma listę sum kontrolnych, `SHA256SUMS.txt`, i jej podpis, `SHA256SUMS.txt.asc`. Nie musisz sprawdzać, ale możesz.

| Plik | Co mówi |
| --- | --- |
| `SHA256SUMS.txt` | Czy Twoja kopia jest plikiem, który został opublikowany. |
| `SHA256SUMS.txt.asc` | Że lista pochodzi od Graph Modeler. |

### 1. Porównaj plik z listą

::: code-group

```bash [Linux]
sha256sum -c --ignore-missing SHA256SUMS.txt
```

```bash [macOS]
shasum -a 256 %%release.mac.name%%
```

```powershell [Windows]
Get-FileHash -Algorithm SHA256 %%release.windows.name%%
```

:::

- W systemie Linux uruchom to w katalogu, w którym są pobrane pliki.
- W systemach macOS i Windows porównaj wynik z wierszem tego pliku w `SHA256SUMS.txt`. Oba są takie same, gdy litery i cyfry się zgadzają, bez względu na to, czy są wielkie, czy małe.

### 2. Sprawdź, czy lista jest podpisana przez Graph Modeler

Potrzebujesz [GnuPG](https://gnupg.org/download/), który ma już większość systemów Linux.

1. Pobierz <a href="/graph-modeler-release-key.asc" download>klucz publiczny</a>, a potem uruchom `gpg --import graph-modeler-release-key.asc`.
2. Uruchom `gpg --fingerprint support@graphmodeler.com`. Odcisk musi być dokładnie taki:

   `82B4 ECBE 7270 EA17 6430 9DBF 5C39 AD68 084C 132C`

3. Uruchom `gpg --verify SHA256SUMS.txt.asc SHA256SUMS.txt`. Powinien pojawić się komunikat **Good signature from "Graph Modeler Releases"**.
   Ostrzeżenie, że klucz nie jest poświadczony zaufanym podpisem, jest normalne, bo nie oznaczyłeś klucza jako zaufanego.

::: danger Jeśli podpis jest zły albo odcisk jest inny
Nie używaj pliku i napisz na adres [support@graphmodeler.com](mailto:support@graphmodeler.com).
:::

Ten sam odcisk jest w pliku README [repozytorium wydań](https://github.com/graphmodeler/graphmodeler-releases), w drugim miejscu do porównania.
Klucz wygasa 27 października 2028 r., a nowy zostanie tu opublikowany wcześniej.

## Odinstalowanie

| System | Aby odinstalować Graph Modeler |
| --- | --- |
| **Windows** | Ustawienia, Aplikacje, Zainstalowane aplikacje, Graph Modeler, Odinstaluj. |
| **macOS** | Przeciągnij Graph Modeler z folderu Aplikacje do Kosza. |
| **Linux** | `sudo apt remove graph-modeler` dla pliku `.deb`; dla AppImage usuń plik. |

::: info Twoje projekty zostają
Twoje projekty i pliki z danymi należą do Ciebie i nigdy nie są ruszane.
:::

Własne ustawienia programu i jego lista czcionek zostają w katalogu o nazwie `Graph Modeler`, który też możesz usunąć. Zob. [Czcionki](/pl/docs/fonts/#zaczynanie-od-nowa).

| System | Katalog |
| --- | --- |
| Windows | `%APPDATA%\Graph Modeler` |
| macOS | `~/Library/Application Support/Graph Modeler` |
| Linux | `~/.config/Graph Modeler` |

## Przejście z narzędzia Excel

Jeśli używasz Relationship Visualizer, zwanego też Excel to Graphviz, zob. [Przejście z narzędzia Excel](/pl/docs/from-excel/): co się otwiera,
co jest takie samo, a co inne.

## Licencja

Bezpłatny do użytku osobistego i niekomercyjnego, z licencją na użytek komercyjny. Zob. [Licencja](/pl/license/).

## Napisz, jak poszło

Napisz na adres [support@graphmodeler.com](mailto:support@graphmodeler.com) i powiedz, jak poszło pobieranie i instalacja, a także jak sprawował się program.

W programie strona **O programie** ma przycisk **Kopiuj** dla informacji dla pomocy technicznej: wersji i Twojego systemu, bez niczego o Twoich danych.
