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
| **Spacing** | Opens a small window that makes the space between the nodes larger or smaller while you watch the picture. See [Spacing](#spacing). |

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

A fit never goes below 5%. A very wide or tall graph is shown at 5% and you scroll it, so the picture never shrinks to nothing and looks as if nothing was drawn.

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

### Spacing

The **Spacing** button, after the output order, opens a small window under the row of buttons. It holds the lengths of the **Spacing** group of
[Settings](/docs/settings/#spacing) that the layout engine in use takes. For **dot** they are the space between columns, the space between rows and the space around
the drawing. Each length has a minus button, a box, its unit (in or mm) and a plus button.

<img class="shot shot-light" src="/shots/diagram-spacing-light.png" alt="The Diagram tab with the Spacing window open, showing the space between columns, the space between rows and the space around the drawing">
<img class="shot shot-dark" src="/shots/diagram-spacing-dark.png" alt="The Diagram tab with the Spacing window open, in the dark theme">

- Press minus or plus to step a length. A step is 0.1 in, or 2 mm, and half of that for the space around the drawing and the space between edges and nodes. A length is never below 0.
- The Up and Down keys in a box do the same. You can also type a length. A blank box leaves the length to Graphviz, and the first step starts from the length Graphviz uses.
- The picture is drawn again at each change, and it stays in view, so you see the result as you step. Several steps in a row end in one drawing.
- **Use Graphviz defaults** clears every length in the window as one change, and **Undo** takes it back at once.
- If you choose another layout engine while the window is open, its rows change. A length that does nothing as things are set is grayed out and says why, as it does in Settings.

**Ctrl+Shift+G** opens and closes the window wherever the diagram is in view, beside the data too. It also closes with its X, with the button, with **Esc**
inside it, and when the diagram goes out of view.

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

### How the picture is shown

The picture is part of the program's page, not an image, which is why [tooltips](#tooltips) show on it and a [click](#clicking-a-node) can choose a node. It is shown from a cleaned copy of what Graphviz wrote:

- Scripts, and styles that reach outside the picture, are taken out.
- A link stays only if it goes to a web page or a mail address, and clicking it opens it in your web browser.
- A picture inside it stays only if the program put it there as data, as it does for the image files of your project.
- Nothing changes in the DOT, in the files you publish or in the project. The cleaning is only for what is on the screen.
- With [SVG post-processing](/docs/svg/) on, the diagram is shown as the page the rules made, in a frame of its own, so that their scripts can run.

A strip along the bottom of the tab says which Graphviz drew it, unless that is turned off in [Settings](/docs/settings/#on-this-computer).

When a drawing takes longer than a second, the strip also says which layout engine is drawing and for how many seconds, and it has a **Stop** button. A layout of
thousands of nodes can run for minutes with some engines. **Stop** ends the drawing, the strip says **Drawing stopped**, and the earlier picture stays, dimmed, until
the next change draws a new one.

### Graphviz messages

- **Warnings.** If Graphviz has something to say about the graph, it appears in the left pane under **Graphviz messages**.
- **Errors with a picture.** When Graphviz reports an error but still draws the graph, the picture is shown with a red notice above it.
- **Errors without one.** If Graphviz cannot draw the graph at all, the notice says so and quotes the error.

Either way, the full messages are in the left pane. With **Graphviz verbose messages** on in the Troubleshooting part of Settings, Graphviz
describes everything it does, which can be hundreds of lines, so the list scrolls.

## Clicking a node

A model can be walked by clicking. When its script has a placeholder that a click chooses, a click on a node sets that placeholder to the node's name and runs the script again, so the diagram is drawn from the node you clicked. On an organization chart a click moves up and down the reporting lines, and on an application landscape it moves to the applications upstream and downstream of the one you clicked.

<img class="shot shot-light" src="/shots/diagram-explore-light.png" alt="The Diagram tab after a click on an employee of an organization chart: the chart is drawn from that person, and the Back button in the Explore group is on">
<img class="shot shot-dark" src="/shots/diagram-explore-dark.png" alt="The Diagram tab after a click on an employee of an organization chart, in the dark theme">

- A node that can be clicked shows a pointer, and a faint glow when the mouse pointer is on it. If the model chose only some styles, the nodes of the other styles do not.
- The script runs just as **Run SQL** does. If you typed some of the rows yourself, the program asks first, as it does for **Run SQL**, and **Undo** brings them back. [Simple mode](/docs/simple-mode/) does not ask, and marks the project as changed when the rows differ from the ones in the file.
- **Back** and **Forward**, in the group **Explore** after the zoom, go to the node you clicked before and to the next one. They show only when the model has a placeholder that a click chooses.
- A value typed in the left pane, or another project, starts the trail again.
- A click that finds no rows says so under the diagram: **No rows were produced for** the name of the node.
- A click during a run is ignored, and so is a click on the node the diagram is already centered on.
- A node that has a link goes to its link, and is not chosen.

The click changes the value of the placeholder, the same one the left pane shows, and nothing else. The DOT, and the files you publish, are the same as if you had typed the value. The author of a model sets this up on the [Placeholders](/docs/placeholders/#let-a-click-choose-the-value) page.

::: info Only with the mouse
A node cannot be chosen with the keyboard yet. Type a value in the left pane instead.
:::

## Tooltips

A tooltip you give a node, an edge or a cluster is written into the DOT, and into every SVG you publish. On this tab it appears when the pointer
rests on the item, so you can read it while you work. In a published file it appears when you open the file in a browser.

- Only the tooltips you set are shown here. The plain name that a browser shows for an item that has none, such as `Baker Street--Bond Street` for an edge, is in a published SVG and not on this tab.

The **Diagram** column of the [Labels and tooltips](/docs/settings/#labels-and-tooltips) table in Settings decides whether tooltips are written to the drawing.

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
