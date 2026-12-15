---
description: "The Data tab holds the rows of your graph: items, relationships and clusters. See how a row is read, and how to type, paste and style rows."
---

# The Data tab

The Data tab holds the rows of your graph. A row says that something exists, or that two things are connected, or that a
cluster begins or ends.

What a row means depends on which cells you fill in, and the mark at the start of the row shows how the app has read it.

<img class="shot shot-light" src="/shots/data-light.png" alt="The Data tab with rows of items, relationships and clusters">
<img class="shot shot-dark" src="/shots/data-dark.png" alt="The Data tab in the dark theme">

## The kinds of row

| You fill in | The row is | The mark is |
| --- | --- | --- |
| **Item** only | A node | A blue ellipse |
| **Item** and **Related Item** | An edge from the item to the related item | An orange arrow |
| An item that ends in `{`, such as `cluster_Warehouse {` | The start of a cluster | A teal box with two dots |
| An item that is `}` | The end of the innermost open cluster | A teal box with two dots |
| An item that is `node`, `edge` or `graph` | Default attributes for everything after it, in the same scope. A [Graph mapping](/docs/mappings/#a-graph-mapping) writes a `graph` row for you | A gray diamond |
| An item that is `>` | Raw DOT, written into the output exactly as you typed it in **Label** | A purple triangle |

::: tip Hollow marks
A hollow red mark, in the shape of its kind, means the row names a style that does not exist. A row that is commented out shows its
mark hollow too, and is left out of the graph.
:::

### Several at once

One row can hold several nodes: `Packing, Shipping, Billing` in **Item** makes three. A row with a list in **Item**, or in
both **Item** and **Related Item**, makes an edge for every pairing, so `a, b` to `c, d` makes four edges.

### Clusters

Open a cluster with a row whose item ends in `{`, and close it with a row whose item is `}`. Everything between the two is
inside it, and clusters can be nested.

| Opening row | What you get |
| --- | --- |
| `{` alone | Graph Modeler names the cluster itself (`cluster_1`, `cluster_2` and so on) and Graphviz draws a box round it. |
| `cluster_Warehouse {` | A cluster with a name of your own, for when something else has to refer to it, such as the `lhead` and `ltail` attributes of an edge with `compound=true`. |
| `Warehouse {` | The nodes are grouped, but there is no box. |

::: warning Only a name that starts with cluster gets a box
Graphviz draws a box only round a cluster whose name starts with `cluster`.
:::

Put the cluster's label in the **Label** cell of the row that opens it, and its colors and other formatting in a style, chosen in its
**Style Name** cell. A style holds a label only when it formats it, as in `<<b>Name: {label}</b>>`, or when every cluster that uses it has the same label.

To put rows you already have in a cluster, choose them and press **Wrap rows in a cluster** (the braces on the toolbar). It adds a row
with `{` above them and a row with `}` below, as one change that a single Undo takes back.

If your choice cuts through a cluster, with a `{` but not its `}`, or the reverse, the button says so and does nothing.

## The columns

| Column | What goes in it |
| --- | --- |
| **#** | Click to comment the row out or back in. |
| (the mark) | Shows the kind of row. You cannot type in it. |
| **Item** | The node, or the start of an edge. |
| **Label** | The text drawn on the node or the edge. Leave it empty to use the item's name. |
| **Related Item** | The end of an edge. |
| **Style Name** | The style the row uses. The list holds the styles that suit the row: the node styles for a node, the edge styles for an edge, and so on. A row whose **Item** is `node` or `edge` sets the defaults for every node or every edge after it, so its list holds the node styles or the edge styles. A `graph` row is offered the keyword styles. |
| **Attributes** | Graphviz attributes for this row alone, such as `color=red penwidth=2`. They win over the style's. Shown in the code font, in color, on one line. |
| **Properties** | Facts about the item that do not change the drawing but go into the Knowledge Graph, such as `owner="Finance" tier=1`. The pencil opens a small grid to edit them. In the code font and in color, as **Attributes** is. |

**Tail Label**, **External Label**, **Head Label** and **Tooltip** are also there, and a new project hides them. The columns
button on the toolbar shows or hides any column, and the choice is saved with the project.

A style's label can use `{label}`, `{xlabel}`, `{taillabel}` and `{headlabel}`, and the row's values are put in their places.

## Editing

<img class="shot shot-light" src="/shots/home-data-light.png" alt="Rows being edited on the Data tab" style="max-width: 240px;">
<img class="shot shot-dark" src="/shots/home-data-dark.png" alt="Rows being edited on the Data tab, in the dark theme" style="max-width: 240px;">

### Typing and pasting

- Type in a cell, or paste rows copied from Excel or another grid. Several cells paste at once.
- Drag the small handle at the corner of the chosen cell to fill down.
- **Ctrl+F** finds text in the cells, and **Ctrl+H** replaces it, as one change that a single Undo takes back. See [Find and replace](/docs/find-and-replace/).
- **Undo** and **Redo** in the left pane step through your changes, including a paste or a fill.

### Rows

- The row buttons add a row above or below, remove the chosen rows, comment them out or back in, and wrap them in a cluster.
- Choose several rows and **Add row above** or **Add row below** adds as many rows as you chose, the way **Delete rows** removes as many.
- **Clear data** (the trash can with sweep lines) removes every row and keeps your styles. A new project starts with a few empty rows to type into.

### Column widths

- Drag the edge of a column's heading to change the width of the column.
- The widths are saved with the project, and each of the Data, Styles and SQL tabs keeps its own.
- **Reset widths**, in the menu of the columns button, puts the columns of that tab back to their usual widths.

## Seeing the graph

The button with the split window on the toolbar shows the diagram beside the data, so that you see it change as you type. Press it again when you want the whole width for the data.

<img class="shot shot-light" src="/shots/data-graph-light.png" alt="The Data tab with the diagram beside the rows">
<img class="shot shot-dark" src="/shots/data-graph-dark.png" alt="The Data tab with the diagram beside the rows, in the dark theme">

### The diagram beside the data

- It is as tall as the rows, and a large diagram scrolls in its own pane.
- The diagram is always on the [Diagram](/docs/diagram/) tab as well.
- It is drawn again after every change while it is shown. Hiding it stops the drawing, and showing it again draws the latest.
- **Refresh the diagram**, the round arrow beside the split window, draws it again after a change made outside the project, such as an image file edited in another program.

### The dividing line

The line between the data and the diagram can be dragged to give either more room, which helps on a small screen. Where you left it is saved with the project.

| To | Do this |
| --- | --- |
| Put it back in its usual place | Double-click it, or select it and press **Enter**. |
| Move it | Select it and press the left or right arrow key. |
| Take it to its limits | Select it and press **Home** or **End**. |

## The toolbar

The buttons are in groups under captions, from left to right:

| Caption | Button | Action |
| --- | --- | --- |
| **Rows** | The row buttons | Add a row above or below, delete, comment out or back in, and wrap in a cluster. |
| **Diagram** | Split window | Shows the diagram beside the data, or hides it. |
| | **Refresh the diagram** | Draws it again, after a change made outside the project. |
| **Columns** | Columns button | Shows or hides columns, and resets their widths. |
| | Wrap button | Wraps text, where a column can wrap. |
| **Tools** | **Clear data** | Removes every row and keeps your styles. |
| | Bug | Adds each row's number to its label, to find the row behind something odd in the picture. |

::: tip The buttons used least come last
**Clear data** is at the far end so that it is not pressed by mistake.
:::
