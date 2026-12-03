---
description: "The Diagram tab draws your graph with Graphviz. Change the layout engine, edge routing, direction and zoom, and watch the picture redraw."
---

# The Diagram tab

The Diagram tab draws the graph with Graphviz. The picture is redrawn as you change the data or the styles.

The buttons above it change how Graphviz lays it out, so you flip between choices until the picture is what you want.

::: info Prerequisites
This tab needs a Graphviz: the one included with the program, or [one installed](https://graphviz.org/download/). See
[The included Graphviz](/docs/builtin-graphviz/) and [Without Graphviz](#without-graphviz).
:::

<img class="shot shot-light" src="/shots/diagram-light.png" alt="The Diagram tab, with its buttons for layout, edge routing, graph type, direction and output order">
<img class="shot shot-dark" src="/shots/diagram-dark.png" alt="The Diagram tab in the dark theme">

The diagram can also sit beside the data: the button with the split window on the Data tab shows or hides it there. The same buttons are
over the picture either way; see [The Data tab](/docs/data/#seeing-the-graph).

## The buttons

Hover over a button to read what it does. The ones you use most are first, and the ones you set once and leave are after them. From left to right:

| Group | Choices |
| --- | --- |
| **Zoom** | The magnification, and buttons to fit the picture. See [Zoom](#zoom). |
| **Graph type** | Directed, with arrows, or undirected, without. |
| **Layout engine** | How Graphviz places the nodes: eight engines, from **dot** to **patchwork**. See [Layout engines](#layout-engines). |
| **Direction** | Which way the ranks run: top to bottom, left to right, bottom to top or right to left. Only the **dot** engine uses this. |
| **Edge routing** | How edges run: curves (`spline`), straight lines, polylines, arcs, right angles (`ortho`), or none. |
| **Output order** | **Nodes first** draws the edges over the nodes, and **Edges first** draws them under. |

For edge routing, direction and output order, pressing the button that is on again goes back to Graphviz's own choice. The same choices
are in **Settings**, with the picture of the one in use beside each.

::: warning ortho can lose an edge
The `ortho` edge routing can lose an edge, and Graphviz then reports an error but still draws the graph. The picture is shown with a red
notice above it, because it may be incomplete. Choosing another edge routing or direction usually clears it.
:::

### Zoom

The box shows the magnification in percent.

| Control | Action |
| --- | --- |
| The box | Type any whole number from 5 to 800, or choose one from its list. |
| Minus and plus | Step to the next value: by 5% up to 150%, by 25% up to 400%, and by 100% above that. |
| The three fit buttons | Fit the whole picture in the window, to the width of the window, or to its height. |

While a fit is on, the box shows the magnification it comes to, and the minus and plus buttons start from it.

### Layout engines

<img class="shot shot-light" src="/shots/diagram-light.png" alt="The Diagram tab's buttons, with the layout engines among them" style="max-width: 240px;">
<img class="shot shot-dark" src="/shots/diagram-dark.png" alt="The Diagram tab's buttons, with the layout engines among them, in the dark theme" style="max-width: 240px;">

| Engine | How it places nodes |
| --- | --- |
| **dot** | In ranks, which suits flows and hierarchies. |
| **neato**, **fdp** | Spring models that pull connected nodes together. |
| **sfdp** | A spring model for large graphs. |
| **circo** | On a circle. |
| **twopi** | In rings around a center. |
| **osage** | Lays out clusters. |
| **patchwork** | Draws a treemap. |

### Output order

Choose **Edges first** when edges cross behind a node in a large graph. The other two orders Graphviz has, breadth first and depth first, are
seldom wanted and are in Settings.

### In a narrow window

The row would not fit on one line, so some of the groups turn into one button each: first the edge routing, then the direction, then the layout engines.

- The button shows the choice that is made, with a small arrow.
- Press it to see every choice with its name, and press one to choose it. It does what the button did.
- When the window is wide again the row of buttons comes back.
- The zoom, the graph type and the output order stay as they are.

## Drawing

The picture is drawn again after every change to the data, the styles or the settings, while it is shown. Changes made while a picture is
being drawn wait for it, and then only the latest is drawn, so a large graph that is slow to draw does not fall behind.

**Refresh the diagram**, beside the split-window button on the Data tab, draws it again after a change made outside the project, such as an image file
edited in another program.

The picture lies on a gray canvas as Graphviz drew it, with nothing added around it.

A strip along the bottom of the tab says which Graphviz drew it, unless that is turned off in [Settings](/docs/settings/#on-this-computer).

### Graphviz messages

- **Warnings.** If Graphviz has something to say about the graph, it appears in the left pane under **Graphviz messages**.
- **Errors with a picture.** When Graphviz reports an error but still draws the graph, the picture is shown with a red notice above it.
- **Errors without one.** If Graphviz cannot draw the graph at all, the notice says so and quotes the error.

Either way, the full messages are in the left pane. With **Graphviz verbose messages** on in the Troubleshooting part of Settings, Graphviz
describes everything it does, which can be hundreds of lines, so the list scrolls.

## Tooltips

A tooltip you give a node, an edge or a cluster is written into the DOT, and into every SVG you publish. Open the published file in a browser and
the tooltip appears when the pointer rests on the item.

The picture on this tab does not show them. It is displayed as an image, which is the way to show an SVG with a guarantee that no script
in it can run, and a browser never shows tooltips for what is inside an image.

::: tip To see tooltips while you work
Turn on [SVG post-processing](/docs/svg/). The diagram is then shown as a live page, so its tooltips appear.
:::

::: warning Only for rules you trust
Turn SVG post-processing on only for rules you trust; the [SVG page](/docs/svg/) says why.
:::

The **Include Tooltip** boxes in [Settings](/docs/settings/) decide whether tooltips are written at all.

## Without Graphviz

This tab needs a Graphviz: the one included with the program, or [one installed](https://graphviz.org/download/). When there is none, the tab says so:

| In the message | Action |
| --- | --- |
| A link | Downloads a Graphviz. |
| A button | Uses the included Graphviz. See [The included Graphviz](/docs/builtin-graphviz/). |
| Another button | Looks again. |

Close the message if you do not want to see it. Everything else in the app works without Graphviz, including the Data and
Styles tabs, the Knowledge Graph and the DOT source.

## Saving the picture

The diagram on screen is not a file. To write it, use **Publish** in the left pane. See [Getting started](/docs/getting-started/).
