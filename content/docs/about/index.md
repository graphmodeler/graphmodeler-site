---
description: "What the About page shows: the version you run, your license, how to check for updates, who made Graph Modeler and who helped, and the software it is built on."
---

# The About page

The About page says what you are running, whether it has a commercial license, who made it, who has helped, and what it is built on.

To open it, press **About** in the [title bar](/docs/title-bar/), in Full or Simple mode.

<img class="shot shot-light" src="/shots/about-light.png" alt="The top of the About page, under the title bar with its About button chosen, with the name of the program and the start of the license section">
<img class="shot shot-dark" src="/shots/about-dark.png" alt="The top of the About page in the dark theme">

## Your license

Graph Modeler is free for personal, educational, research and other non-commercial use, and a commercial license is for use at work, for a business or for clients.
From the 14th day after the program first starts, it asks once which applies to you, and this section shows the answer.
**Enter license key** and **Buy a license** are on this page from the first day.

::: info
**Nothing is switched off, whichever you choose.**
:::

### The license question

<img class="shot shot-light" src="/shots/license-welcome-light.png" alt="The license question, with three choices">
<img class="shot shot-dark" src="/shots/license-welcome-dark.png" alt="The license question, with three choices, in the dark theme">

There are three choices:

| Choice | What it does |
| --- | --- |
| **Enter license key** | For a commercial license you have bought. The box takes the key and asks Polar whether it is valid. See below for how to get the key. |
| **I will use it only for personal or other non-commercial purposes** | Goes on to one more step, which says what the license covers and asks you to tick a box that confirms it. **Continue** stays off until the box is ticked. |
| **Buy a license** | Opens the [Pricing](/pricing/) page in your browser, where the price and the buy button are. |

The date you confirmed personal use is kept on your computer and shown here on the About page. Nothing is sent anywhere.

<img class="shot shot-light" src="/shots/license-confirm-light.png" alt="The confirmation for personal use, with its box ticked">
<img class="shot shot-dark" src="/shots/license-confirm-dark.png" alt="The confirmation for personal use, with its box ticked in the dark theme">

<img class="shot shot-light" src="/shots/license-key-light.png" alt="The box that takes a license key">
<img class="shot shot-dark" src="/shots/license-key-dark.png" alt="The box that takes a license key in the dark theme">

If you close the question without answering, it asks again the next time the program starts. You can enter a key at any time from this page.

### What the license section says

<img class="shot shot-light" src="/shots/about-license-light.png" alt="The license and updates sections of the About page">
<img class="shot shot-dark" src="/shots/about-license-dark.png" alt="The license and updates sections of the About page in the dark theme">

| It says | It means |
| --- | --- |
| **Licensed for commercial use** | A commercial license key was entered and Polar accepted it. It shows who the license is for, the key with most of it hidden, and the date it was last checked. |
| **Licensed for non-commercial use** | A key for free non-commercial use was entered. It shows the same lines. |
| **No commercial license: personal and non-commercial use only** | You confirmed free personal use, on the date shown. A choice made in an earlier beta, before the confirmation existed, shows "chosen" in place of "confirmed". |
| **No commercial license** | You have not answered the question yet. |

### The buttons

| Button | Action |
| --- | --- |
| **Enter license key** | Takes the key you copied. The program asks Polar whether the key is valid, and keeps it only if it is. |
| **Check now** | Asks Polar again at once. Otherwise a key is checked when you enter it and about every 30 days when the program starts. |
| **Enter another key**, **Remove key** | Change or clear the key. |
| **Buy a license** | Opens the [Pricing](/pricing/) page in your browser. The [License](/license/) page has the full text of the license. |

::: tip Where to find your key
After you buy, Polar emails you a link, **Access purchase**, which sends a 6-digit code to your email address and then shows your key.
:::

### When Polar cannot be reached

If Polar cannot be reached, because you are offline or behind a firewall, nothing changes: the program keeps the last result and no message is shown.

Only when Polar says the key is no longer active, for example after a refund, does the program take the key off and ask the first question
again, with the reason. It can still be used under the free terms.

### Where the key is kept

- The key and its details are kept in a plain file, `license.json`, in the folder the **Data folder** line of the support information shows. You can read it, and you can delete it.
- The [Privacy Policy](/privacy/) says what is sent to Polar, which is the key and nothing else.
- The status also goes onto the clipboard with **Copy**, so a support request or a compliance check can show it.

## Updates

**Check for updates** asks whether a newer version of Graph Modeler has been released. If there is one, it says which, and a link opens the
[Download](/download/) page in your browser.

::: info Only when you press it
It checks only when you press it, never by itself. The program does not download or install anything itself.
:::

## Support information

If you ask for help, this tells the person helping about your computer. **Copy** puts all of it on the clipboard, ready to paste into a message to [support](/support/).

It lists:

- the version of Graph Modeler, the operating system and the language;
- the versions of Electron, Chromium and Node that the app runs on;
- which Graphviz it found;
- the folder where it keeps its data, and the project file that is open.

::: tip Did the app find Graphviz?
The **Graphviz** line is the quickest way to see whether the app found Graphviz and which version it is. It says `not found` when it did not.
:::

## Translations

When a language that came with Graph Modeler has been translated by someone, this section thanks them, with a line for each language, named
in its own words, and the people who translated it, such as **Polski: Arek Czak**.

- A language that has only a machine translation has no line, and the section is not shown while no language has translators.
- A language file you added yourself is never listed here. See [Languages](/docs/languages/).

## Special thanks

This section names people whose ideas shaped Graph Modeler, and says what each gave.

- **Arek Czak**: the Polish translation, and the suggestion of a simpler way in for people new to the program, which led to the [Mappings tab](/docs/mappings/).

## Built with

Graph Modeler relies on the work of others, and this section lists each piece with what the app uses it for, its license and a link:

| Software | What the app uses it for |
| --- | --- |
| **Graphviz** (Eclipse Public License v2.0) | Draws every diagram. A copy is included with the app, and the one installed on your computer can be used instead; see [The included Graphviz](/docs/builtin-graphviz/). |
| **@hpcc-js/wasm-graphviz** (Apache License 2.0), with the **Expat** XML library (MIT License) | Compiles Graphviz to WebAssembly. |
| **Material Symbols** from Google | The icons. |
| **dynamic-SVG-from-Graphviz** by Bart Brood | The basis of the standard SVG rules. |
| **ColorBrewer** by Cynthia Brewer and others | The color schemes in the Designer. |
| **Electron**, **Angular**, **RevoGrid**, **mdb-reader**, **read-excel-file**, **RxJS** and **tslib** | What the app is built on. |

Each of their licenses is shown, with any notice the license asks to be displayed.

## The license

At the bottom is the license of Graph Modeler itself. It is also on the [License](/license/) page.

The **website** button at the top of the window, the question mark in the banner, opens this site, and the question mark on each tab opens the
documentation page for that tab.
