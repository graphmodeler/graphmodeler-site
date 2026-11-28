---
description: "The DOT tab shows the Graphviz DOT source that Graph Modeler writes from your rows and styles, so you can see exactly what a setting does."
---

# The DOT tab

DOT is the text Graphviz reads. Graph Modeler writes it from your rows and styles, and the DOT tab shows it as it will be sent to Graphviz.

You never have to write DOT yourself, but reading it is the quickest way to see exactly what a setting or a style does.

<img class="shot shot-light" src="/shots/dot-light.png" alt="The DOT tab, with the source in color and a line number beside each line">
<img class="shot shot-dark" src="/shots/dot-dark.png" alt="The DOT tab in the dark theme">

The text is colored to be read: keywords such as `digraph` and `subgraph`, attribute names, quoted strings, numbers, arrows and comments
each have a color.

::: info A very large graph is shown without color
A graph of more than half a million characters is shown without color, so that the tab stays quick.
:::

## The buttons

| Control | Action |
| --- | --- |
| **Copy** | Puts the whole text on the clipboard. |
| **Save** | Writes it to a `.gv` file of your choosing. |
| **Indent** | Sets how many spaces each level is indented by, from none to eight. It changes the text and not the graph. |
| **Ctrl+F** | Searches the text and paints every match over the colors, with the current one stronger and scrolled into view. |

- The DOT is for reading, so the search has no Replace. See [Find and replace](/docs/find-and-replace/).
- A strip along the bottom counts the characters and the lines.

::: tip Write the DOT with every publish
The DOT file can also be written with **Publish**. Turn on the third **Write** button, the one with the angle brackets, in the left pane.
:::

## What is in it

| Part of the DOT | Where it comes from |
| --- | --- |
| The graph's name | The project's name. |
| Settings written into the graph | Settings such as the direction, the output order and any extra options you typed in Settings. |
| A node or edge for each row | The attributes of its style, and then of the row. |
| A `subgraph` for each cluster | The style of its opening row. |
| Raw DOT | Any row you made with `>`, written out exactly as you typed it. |

Problems the app finds in the data are listed in the left pane.

## Using it elsewhere

The text is ordinary DOT. Paste it into any tool that reads Graphviz, run it with the `dot` command, or keep it with your documents.

Graphviz's own pages explain the language, at [graphviz.org](https://graphviz.org/doc/info/lang.html).
