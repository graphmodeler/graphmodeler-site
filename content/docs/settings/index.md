---
description: "The Settings tab holds choices that apply to the whole project, such as layout, units and what is written into the graph. They are saved with the project."
---

# The Settings tab

Settings are the choices that apply to the whole project, such as how it is laid out and what is written into the graph. They are saved
with the project, except the few marked as kept on this computer.

::: tip The ones you change often are buttons too
The settings you flip between often, such as the layout engine, are also buttons on the [Diagram](/docs/diagram/) tab.
:::

<img class="shot shot-light" src="/shots/settings-light.png" alt="The Settings tab, in groups">
<img class="shot shot-dark" src="/shots/settings-dark.png" alt="The Settings tab in the dark theme">

Where a setting has a picture, such as the layout engine, the picture of the one in use is shown beside it.

## Language

The first group is the language of the program itself. The choice is saved on this computer and not with the project. See [Languages](/docs/languages/).

| Control | What it does |
| --- | --- |
| The list | The languages the program has: English first, then the languages that come with the program in alphabetical order, and any file you add last. |
| The folder button | Opens the folder for your own language files. |
| The circular arrow | Reads the files again. |

## Layout

| Setting | What it does |
| --- | --- |
| **Layout engine** | Which Graphviz engine places the nodes. |
| **Graph type** | Directed (`->`) or undirected (`--`). |
| **Direction** | Which way the ranks run. Only the `dot` engine uses it. |
| **Edge routing (splines)** | How edges are drawn, from curves to right angles to none. |
| **Output order** | Whether nodes or edges are drawn first, which decides whether an edge crosses over or under a node. |

## Options for the layout

This group is named after the layout in use, such as "Options for the dot layout", and shows only the options that layout has.

| Layout | Options |
| --- | --- |
| **dot** | Edges between clusters, the newer ranking, how clusters are ranked, and the order of the edges out of or into a node. |
| **neato**, **fdp**, **sfdp** | How overlapping nodes are moved apart, the dimensions, and for some of them the mode, the model and the smoothing. |
| Every layout except **patchwork** | The **space between separate parts**, the **pack mode** and the **array packing options**, which say how the parts of a graph that are not joined are fitted together. See [Units and packing](/docs/units-and-packing/#packing). |

## Spacing

How much room there is between nodes and around the drawing, as a length in the unit of the project. A box left blank leaves the length to Graphviz, and a picture beside each box shows which gap it sets.
A length is shown only for the layouts that use it.

<img class="shot shot-light" src="/shots/settings-spacing-light.png" alt="The Spacing group of the Settings tab, with the space between columns, the space between rows and the space around the drawing, each with a picture of the gap">
<img class="shot shot-dark" src="/shots/settings-spacing-dark.png" alt="The Spacing group of the Settings tab in the dark theme">

| Setting | Layouts | What it does |
| --- | --- | --- |
| **Space between columns** | **dot** | The space from side to side between nodes. |
| **Space between rows** | **dot** | The space from top to bottom between nodes. |
| **Space between rings** | **twopi** | The space from one ring of nodes to the next. |
| **Least space between nodes** | **circo**, **fdp**, **sfdp**, **neato** | The least space between nodes. In the spring layouts it has an effect only when the overlap setting moves overlapping nodes apart. |
| **Least space between edges and nodes** | **neato**, **sfdp** | The least space between an edge and the nodes it passes. It has an effect only when the edges are routed around nodes. |
| **Edge length (roughly)** | **fdp** | About how long the edges are. The result is only roughly this, and it cannot be less than the nodes allow. |
| **Space around the drawing** | Every layout | The room left around the drawing, on every side. |

A box is grayed out, with the reason beside it, when another setting must change first, such as **Overlap** for the least space between nodes, or an edge routing that goes around nodes for the space between edges and nodes.

The columns and rows are named for where they are on the screen, so they keep their meaning when the direction of the ranks changes.
The same lengths can be stepped on the [Diagram](/docs/diagram/#spacing) tab while the picture is in view.

## Units

| Setting | What it does |
| --- | --- |
| **Units for this project** | Inches or millimeters, for the lists and boxes that take a length. Saved in the project file. |
| **Units for new projects** | The unit a new project starts in. Kept on this computer, not in the project, and chosen from your region the first time. |

See [Units and packing](/docs/units-and-packing/#units) for what changes when a unit changes, and what happens when a file is in other units than yours.

## On this computer

These settings are kept on this computer and not with the project.

| Setting | What it does |
| --- | --- |
| **Show the invitation on an empty project** | Shows the card that says "Starting from a spreadsheet?" on the Data tab of an empty project. It is ticked until you close the card or save a first mapping; tick it again to bring the card back. See [The Mappings tab](/docs/mappings/#a-first-project). |
| **Graphviz** | Which Graphviz draws the pictures: the one included with the program, or the one installed on your computer, each shown with its version number. With no Graphviz installed, the other choice is to draw no pictures. See [The included Graphviz](/docs/builtin-graphviz/). |
| **Show which Graphviz drew the diagram** | Puts a small line in a strip under the diagram, or takes it away. |

## Cluster style names

The words added to a cluster's name to make the names of its opening and closing styles: `Begin` and `End` to start with, and the format that
joins them, `{name} {affix}`. See [Styles](/docs/styles/#naming-clusters).

## Styling

| Setting | What it does |
| --- | --- |
| **Apply styles** | Use the format of each row's style. Turn it off to see the graph with no styling. |
| **Apply attributes** | Use the **Attributes** column of the rows. |
| **Add image path** and **Image path** | Where to look for the pictures a style names, in addition to the folder of the project. |
| **Transparent background** | A graph with no background color. |
| **Rotate 90 degrees** | Draw the graph on its side. |
| **Additional graph options** | Raw DOT added to the graph, such as `bgcolor=lightgrey;`. |

## Labels and tooltips

One table says which labels and tooltips are written, and where. It has a row for each kind on a node, an edge and a cluster.

| Column | What it does |
| --- | --- |
| **Diagram** | Writes it to the drawing, the [DOT](/docs/dot/) and the published pictures. |
| **Knowledge Graph** | Writes it to the [Knowledge Graph](/docs/knowledge-graph/). The tab's [Include](/docs/knowledge-graph/#leaving-labels-and-tooltips-out) button changes the same boxes. |
| **When blank in the diagram** | What the drawing gets when a row has nothing typed. |

- A blank node or edge label can **show the name** or **show nothing**. A blank cluster label can **use the default** or **show nothing**. A blank tooltip can **leave it out** or **use a blank tooltip**.
- A new project includes the external label of nodes; a saved project keeps its own choice.
- A tooltip is written to the DOT and to every published SVG. The Diagram tab shows it, and a browser shows it in a published SVG, when the pointer rests on the item. See [Tooltips](/docs/diagram/#tooltips).

## Nodes and Edges

| Setting | What it does |
| --- | --- |
| **Include stand-alone nodes** | Keeps nodes that no edge touches. |
| **Include edges that name undefined nodes** | Turn it off to leave out an edge that names an item with no row of its own. |
| **Include ports** | Keeps the port written after an item's name, which says where on the node an edge ends. |
| **Apply "strict" rules** | Removes duplicate edges. |
| **Concentrate edges** | Merges edges that share a path. |
| **Force xlabel placement** | Makes sure external labels are drawn. |

## Publishing

| Setting | What it does |
| --- | --- |
| **Format** | The picture format a publish writes. The list holds what your Graphviz can write. |
| **Knowledge Graph layout** | Compact, or indented by two or four spaces. A new project is compact. |
| **File name template** | How a file name is put together, from the file name and the view, date, time, a counter and other parts. |
| **Leave the view name out when there is only one view** | With one view there is nothing to tell apart, so the file name goes without it. |
| **File name style** | Spaces kept, or turned into underscores or hyphens, or the name written in camelCase, PascalCase or as a web address slug. |
| **Digits in the counter** | How many digits a numbered file name has. |

[Publishing](/docs/publishing/) explains how the template, the style and the counter make a file name.

::: tip Publishing, advanced
This group holds the Graphviz renderer. The default is Graphviz's own choice, which is best unless you know you need another.
:::

## Troubleshooting

**Graphviz verbose messages** asks Graphviz to describe what it is doing, and its messages show in the left pane. It is for finding out why a
layout did something, and it is not saved with the project.
