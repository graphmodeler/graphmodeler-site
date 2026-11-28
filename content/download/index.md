---
title: "Download for Windows, macOS and Linux"
description: "Download Graph Modeler for Windows, macOS and Linux, with signed checksums and steps to install it and to check what you downloaded."
---

# Download

**Graph Modeler** is free for personal, educational, research and other non-commercial use. Using it for work needs a commercial license: the
[license](/license/) says what applies, and the [Pricing](/pricing/) page has the price.

The Windows installer is signed with a certificate, and the Mac app is signed and notarized by Apple, so neither should warn when you install it.

## Get Graph Modeler

This is version 1.7.0, released November 28, 2026. See [what is new](/docs/changelog/).

::: info Before you download
Graph Modeler needs a 64-bit computer: check the [system requirements](#system-requirements) first.
:::

| Your computer | Download | Size |
| --- | --- | --- |
| **Windows** 10 or 11, 64-bit | [Graph-Modeler-Setup-1.7.0.exe](https://github.com/graphmodeler/graphmodeler-releases/releases/download/v1.7.0/Graph-Modeler-Setup-1.7.0.exe) | 122 MB |
| **macOS** 13 or later, Intel or Apple silicon | [Graph-Modeler-1.7.0-universal.dmg](https://github.com/graphmodeler/graphmodeler-releases/releases/download/v1.7.0/Graph-Modeler-1.7.0-universal.dmg) | 236 MB |
| **Linux**, 64-bit, Debian, Ubuntu and relatives | [graph-modeler_1.7.0_amd64.deb](https://github.com/graphmodeler/graphmodeler-releases/releases/download/v1.7.0/graph-modeler_1.7.0_amd64.deb) | 102 MB |
| **Linux**, 64-bit, anything else | [Graph-Modeler-1.7.0.AppImage](https://github.com/graphmodeler/graphmodeler-releases/releases/download/v1.7.0/Graph-Modeler-1.7.0.AppImage) | 130 MB |

Then:

1. [Install it](#install).
2. Install [Graphviz](#install-graphviz) too, to see pictures.
3. Once it is installed, **Check for updates** on its [About page](/docs/about/#updates) tells you when a newer version is out.

The [release page](https://github.com/graphmodeler/graphmodeler-releases/releases/tag/v1.7.0) holds the same files and a list of
checksums, so that you can [check what you downloaded](#check-your-download).

## System requirements

Graph Modeler needs a **64-bit** operating system on a 64-bit processor. There is no 32-bit version: the program is built on
Electron, which stopped publishing 32-bit versions with its release 44.

| System | You need |
| --- | --- |
| **Windows** | Windows 10 or 11, 64-bit. Windows 7, 8 and 8.1 are not supported. A 32-bit Windows 10 is refused by the installer, with a message that a 64-bit system is required. |
| **macOS** | macOS 13 (Ventura) or later, on an Intel or Apple silicon Mac. One download serves both. A Mac that Apple stopped at macOS 12 or earlier, in general one from before 2017, is not supported. |
| **Linux** | A 64-bit (x86-64) distribution with a desktop, on an Intel or AMD processor. The `.deb` needs the usual desktop libraries (GTK 3, NSS and a few others), which apt installs for you. There is no ARM version. |

::: tip Is my Windows 64-bit?
Open **Settings, System, About** and look at **System type**. It should say **64-bit operating system**.
:::

- **Disk space:** about 400 MB once installed.
- **Graphviz:** a copy is included, so nothing else is needed for SVG pictures. For PNG and PDF, install the full Graphviz; see [Install Graphviz](#install-graphviz).
- **Nothing else:** no Node, browser, Java or Excel is needed.

## What it has run on

Graph Modeler is a desktop app. During development and testing it has run on:

| OS Family                 | OS Version / Distro             | Hardware Device      | Device Year | Graphviz Version | Graphviz installation method            |
|---------------------------|---------------------------------|----------------------|:-----------:|:----------------:|-----------------------------------------|
| Microsoft Windows         | Windows 11                      | Lenovo IdeaPad       | 2021        | 16.1             | Graphviz.org's 64-bit Windows installer |
| Apple macOS               | macOS 15 Sequoia                | Apple iMac           | 2013        | 16.1             | `brew install graphviz`                 |
| Linux - Ubuntu 24.04 based| Zorin OS 18.1 w/GNOME           | Apple iMac           | 2013        | 2.42             | `sudo apt install graphviz`             |
| Linux - Debian 13 based   | Q4OS 6.10 w/KDE Plasma          | Lenovo Thinkpad T400 | 2010        | 2.42             | `sudo apt install graphviz`             |

It has run well on all devices regardless of device age or Operating System.

- On each of them the [SQL tab](/docs/sql/) was tried with Excel and LibreOffice workbooks, CSV files and Access databases.
- The installers for Windows, Linux and the Mac (Intel and Apple silicon together) are each started and checked by an automated test on a computer of that kind.
- The app needs no Node, browser or other program installed, apart from Graphviz for pictures.

## Install

Jump to the instructions for your system:

| Windows .exe | macOS .dmg | Linux .deb | Linux .AppImage |
|:--:|:--:|:--:|:--:|
| [Instructions](#windows) | [Instructions](#macos) | [Instructions](#linux-deb) | [Instructions](#linux-appimage) |

### Windows

To see who signed the installer, right-click the downloaded file, choose **Properties**, open the **Digital Signatures** tab, select the signature, and click **Details**, then
**View Certificate**. The certificate is issued to **Jeffrey Long**.

::: info A certificate that lasts a few days
It is valid for only a few days, as the certificates of this kind of signing service are. The signature carries a timestamp from when the
file was signed, so it stays good after the certificate ends.
:::

![Screenshot of the installer's signing certificate](/shots/install-win-00.png)

Then run the installer. It begins with the license agreement. Click **I Agree**, and follow the prompts.

![Screenshot of the Windows installer](/shots/install-win-01.png)

::: tip If something warns anyway

Neither your browser nor Windows should warn about the installer, which is signed. If one does, choose **Keep** in the browser, or **More info** and then **Run anyway** in
Windows, and please [write to me](mailto:support@graphmodeler.com) about it, so that I know.
:::

### macOS

Open the `.dmg` file you downloaded, and drag Graph Modeler to Applications.

![Screenshot of the macOS disk image, with Graph Modeler to be dragged to Applications.](/shots/install-mac-01.png)

The app is signed with Jeffrey Long's Apple Developer ID and has been checked by Apple (notarized), so macOS opens it without a warning. The first time you open it,
macOS asks once whether you want to open an app that was downloaded from the Internet. Click **Open**.

::: tip If macOS refuses anyway
If macOS says the app cannot be opened, open **System Settings**, choose **Privacy & Security**, scroll to the **Security** section and click **Open Anyway** beside the message about
Graph Modeler, then [write to me](mailto:support@graphmodeler.com) so that I know. A Mac that your employer manages may not show **Open Anyway**.
:::

### Linux .deb

On Debian, Ubuntu and relatives, run this in a terminal, in the folder that holds the download:

```bash
sudo apt install ./graph-modeler_1.7.0_amd64.deb
```

The program appears in the **Programming** or **Development** group of the applications menu.

::: warning Warning message?
`apt` may end with a note that the `file couldn't be accessed by user _apt`. That message is harmless. It only means apt read the file as root,
  because your Downloads folder is private.
:::

If you open the file from your file manager instead, the software center shows a window before it installs, and that window may say **Unknown License** and **No age rating information available**.

It reads only the basic details of the package. Once Graph Modeler is installed, its page in the software center shows its license (Proprietary), its all-ages rating and its web addresses.

### Linux .AppImage

Make it executable, then run it:

```bash
chmod +x Graph-Modeler-1.7.0.AppImage
```

A recent Ubuntu also needs this:

```bash
sudo apt install libfuse2t64
```

## Install Graphviz

Graph Modeler draws its pictures with [Graphviz](https://graphviz.org/download/), a free program that is installed on its own.

::: info A copy is included
A copy of Graphviz is included with the app (see [The included Graphviz](/docs/builtin-graphviz/)), and it makes SVG pictures. Install the full
Graphviz if you want PNG or PDF pictures, or the Graphviz of your own system.
:::

The app works without any Graphviz for everything except pictures: the Data, Styles, SQL, Knowledge Graph and DOT tabs, the Designer's settings,
and publishing the Knowledge Graph and the DOT file.

| System | How to install it |
| --- | --- |
| **Windows** | Run the installer from [graphviz.org/download](https://graphviz.org/download/), or `winget install Graphviz.Graphviz`. The installer offers to add Graphviz to the PATH. Say yes if you can, but the app also looks in the usual install folders. |
| **macOS** | `brew install graphviz`, with [Homebrew](https://brew.sh). On an older Intel Mac, Homebrew may have to build Graphviz and the programs it needs from source, which can take hours. |
| **Debian and Ubuntu** | `sudo apt install graphviz`. |
| **Fedora** | `sudo dnf install graphviz`. |

Any recent version should work. The app has been run with versions from 2.42, the one some Linux distributions still package, up to 16.1.
Newer versions have more, so a newer one is better where you can choose.

### Checking it worked

Press **About** in the title bar. The **Graphviz** line shows the version found, or `not found`.

::: tip Installed it while the app was open?
Press the button to look again on the tab that says it was not found, or close the app and start it again, since a program is given its list
of places to look only when it starts.
:::

## Your data

The [SQL tab](/docs/sql/) reads Excel and LibreOffice workbooks (`.xlsx`, `.ods`), CSV and TSV files, Access databases and SQLite databases.
Nothing has to be installed to read them, and Excel is not needed.

On Linux, use a LibreOffice or ONLYOFFICE spreadsheet saved as `.xlsx`, a LibreOffice `.ods` file, or a CSV file exported from the program that holds the data.

## Check your download

Each release page has a list of checksums, `SHA256SUMS.txt`, and a signature for it, `SHA256SUMS.txt.asc`. You do not have to check, but you can.

| File | What it says |
| --- | --- |
| `SHA256SUMS.txt` | Whether your copy is the file that was published. |
| `SHA256SUMS.txt.asc` | That the list came from Graph Modeler. |

### 1. Check the file against the list

::: code-group

```bash [Linux]
sha256sum -c --ignore-missing SHA256SUMS.txt
```

```bash [macOS]
shasum -a 256 Graph-Modeler-1.7.0-universal.dmg
```

```powershell [Windows]
Get-FileHash -Algorithm SHA256 Graph-Modeler-Setup-1.7.0.exe
```

:::

- On Linux, run it in the folder that holds the downloads.
- On macOS and Windows, compare the result with the line for that file in `SHA256SUMS.txt`. The two are the same when the letters and digits match, whether they are in capitals or not.

### 2. Check that the list is signed by Graph Modeler

You need [GnuPG](https://gnupg.org/download/), which most Linux systems already have.

1. Download the <a href="/graph-modeler-release-key.asc" download>public key</a>, then run `gpg --import graph-modeler-release-key.asc`.
2. Run `gpg --fingerprint support@graphmodeler.com`. The fingerprint must be exactly this one:

   `82B4 ECBE 7270 EA17 6430 9DBF 5C39 AD68 084C 132C`

3. Run `gpg --verify SHA256SUMS.txt.asc SHA256SUMS.txt`. It should say **Good signature from "Graph Modeler Releases"**.
   A warning that the key is not certified with a trusted signature is normal, because you have not marked the key as trusted.

::: danger If the signature is bad, or the fingerprint is different
Do not use the file, and write to [support@graphmodeler.com](mailto:support@graphmodeler.com).
:::

The same fingerprint is in the README of the [releases repository](https://github.com/graphmodeler/graphmodeler-releases), a second place to compare it.
The key expires on 27 October 2028, and a new one is published here before then.

## Uninstall

| System | To uninstall Graph Modeler |
| --- | --- |
| **Windows** | Settings, Apps, Installed apps, Graph Modeler, Uninstall. |
| **macOS** | Drag Graph Modeler from Applications to the Trash. |
| **Linux** | `sudo apt remove graph-modeler` for the `.deb`; for the AppImage, delete the file. |

::: info Your projects stay
Your projects and data files are yours and are never touched.
:::

The app's own settings and its list of fonts stay behind in a folder named `Graph Modeler`, which you can delete too. See [Fonts](/docs/fonts/#starting-over).

| System | Folder |
| --- | --- |
| Windows | `%APPDATA%\Graph Modeler` |
| macOS | `~/Library/Application Support/Graph Modeler` |
| Linux | `~/.config/Graph Modeler` |

## Coming from the Excel tool

If you use Relationship Visualizer, also called Excel to Graphviz, see [Coming from the Excel tool](/docs/from-excel/): what opens,
what is the same and what is different.

## License

Free for personal and non-commercial use, and licensed for commercial use. See [License](/license/).

## Tell me how it went

Write to [support@graphmodeler.com](mailto:support@graphmodeler.com), and say how the download and the install went as well as how the app did.

In the app, the **About** page has a **Copy** button for your support information: the version and your system, and nothing about your data.
