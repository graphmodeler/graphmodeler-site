---
title: "The Graphviz that comes with Graph Modeler"
description: "A copy of Graphviz is included with Graph Modeler, so pictures can be drawn with nothing else installed. What it makes, what it does not do, and how to choose."
---

# The included Graphviz

Graph Modeler draws its pictures with [Graphviz](https://graphviz.org/). You can install Graphviz yourself, as the [Download](/download/#install-graphviz)
page says, or use the copy that comes with the program: Graphviz compiled to WebAssembly, which runs inside Graph Modeler.

With it, a computer that has no Graphviz can draw diagrams at once.

::: info A second choice, not a replacement
The included Graphviz makes fewer kinds of file, and it is a little less exact about text, as this page says.
:::

## Choosing

The first time a picture is needed and there is something to choose between, Graph Modeler asks which Graphviz should draw your pictures. Each
choice shows its version number and what it gives:

| Choice | What it gives |
| --- | --- |
| **Graphviz, included with Graph Modeler** | The same picture on every computer, SVG pictures only. |
| **Graphviz, installed on this computer** | Every format, including PNG and PDF. |
| **Draw no pictures** (when nothing is installed) | Everything but pictures works without any Graphviz. |

<img class="shot shot-light" src="/shots/builtin-graphviz-question-light.png" alt="The question: Which Graphviz should draw your pictures? The included Graphviz 16.1.0 or the one installed on this computer, each with what it gives">
<img class="shot shot-dark" src="/shots/builtin-graphviz-question-dark.png" alt="The question, in the dark theme">

- The answer is kept on your computer, not in the project, and is on the **Settings** tab, in the **On this computer** group, in the same words.
- The Graphviz that you installed is never changed or removed by this.
- When both are there, a small line in a strip under the diagram says which one drew the picture. A tick box on the Settings tab hides that line.

<img class="shot shot-light" src="/shots/builtin-graphviz-settings-light.png" alt="The On this computer group of the Settings tab: the invitation tick box, the tick box for the line that names the Graphviz, and the choice of Graphviz">
<img class="shot shot-dark" src="/shots/builtin-graphviz-settings-dark.png" alt="The On this computer group, in the dark theme">

## What it makes

| | Included | Installed |
|---|:---:|:---:|
| SVG pictures | <span role="img" aria-label="yes">✅</span> | <span role="img" aria-label="yes">✅</span> |
| The DOT source and JSON | <span role="img" aria-label="yes">✅</span> | <span role="img" aria-label="yes">✅</span> |
| PNG, PDF and the other picture formats | <span role="img" aria-label="no">❌</span> | <span role="img" aria-label="yes">✅</span> |
| Graphviz's own renderers (Cairo, GD) to choose among | <span role="img" aria-label="no">❌</span> | <span role="img" aria-label="yes">✅</span> |

Where the included Graphviz cannot make the format you chose for **Publish**, the format is dimmed on the Settings tab and the diagram is left
out of a publish, with the reason said.

::: tip SVG goes a long way
SVG pictures open in a browser, and import into the Office programs and most drawing programs.
:::

## What it does not do

- **It does not report warnings.** Graphviz prints a warning when it ignores something, such as a color it does not know or a picture it cannot
  find, and the left pane lists them. The included Graphviz draws the picture and says nothing, so the list is empty. An error that stops a
  picture, such as a mistake in the DOT, is still reported.
- **It has no verbose messages.** The **Graphviz verbose messages** box on the Settings tab does nothing with it.
- **It measures text from tables, not from your fonts.** The width of a label decides the size of its node, so a label can sit tight in its node or run over its edge.

Measured against the installed Graphviz, the width of a label came out:

| Text | Width against the installed Graphviz |
| --- | --- |
| Latin | Within about 4% on average (the worst label 8%) |
| Cyrillic | Narrower, by 1% to 19% |
| Chinese and Japanese | Narrower, by 14% to 45% |

::: tip A label that does not fit
The **Room inside** control of the [Designer](/docs/designer/) adds space around the text, and is the remedy.
:::

## The same picture everywhere

The included Graphviz does not read the fonts or the Graphviz of the computer, so the same graph gives the same picture on Windows, macOS and Linux.

Each build of Graph Modeler is checked by drawing a test graph on each system and comparing the result with the expected picture.

## Speed

It does not start a program for each picture, so a small graph is drawn at once. A graph of 3,000 nodes took:

| Computer | Included Graphviz | Installed Graphviz |
| --- | --- | --- |
| A small old computer (an Atom processor, 2 GB of memory), with Graphviz 2.42 installed | 7 seconds | 15 seconds |
| A laptop from 2010 (a Core 2 Duo, 8 GB) | 3 seconds | 6 seconds |

- On those old computers a small graph can be a fraction of a second quicker with the installed Graphviz, and the included one needs about half a second to load the first time.
- From a graph of a thousand nodes the included one is as quick or quicker.
- A very large graph takes as long as it takes in Graphviz itself, and does not stop the rest of the program.

## Licenses

The included Graphviz is Graphviz 16.1.0, under the Eclipse Public License v2.0, compiled to WebAssembly by the package
[@hpcc-js/wasm-graphviz](https://github.com/hpcc-systems/hpcc-js-wasm) (Apache License 2.0).

| Part | License |
| --- | --- |
| The Expat XML library | MIT License |
| The runtime of Emscripten | MIT License |
| The musl C library | MIT License |
| The C++ library of LLVM | Apache License 2.0 with LLVM Exceptions |
| fzstd, which the package unpacks it with | MIT License |

They are listed on the [About page](/docs/about/), and the full texts are in a `licenses` folder that is installed beside the program, with where to get the source.
