---
title: "Style nodes and edges visually"
description: "Choose shapes, colors, fonts and arrowheads from menus, watch a live preview, and apply the style to every matching node or edge. No Graphviz attribute names to learn."
---

# Style nodes and edges visually

Graphviz can draw almost any look, but it asks you to know the names of its attributes and what values they take: `shape="box"`, `style="rounded,filled"`, `fillcolor="#e0f2f7"`. In Graph Modeler you build a look from
menus instead. A live preview shows each choice as you make it, and the look is saved as a **style** that you apply to rows by name. Change the style later, and every node or edge that uses it changes with it.

This page walks through making a style, applying it, and changing it. It uses the statuses of a project roadmap: `Completed`, `On Schedule`, `Planned` and `Behind Schedule`, as in [Turn an Access database into a diagram](/docs/from-access/).

## A style is a name and a look

A style has a **name**, such as `Completed`, and a **format**, which is the list of Graphviz attributes that make the look. A row in your data says which style it uses, in its **Style Name** column, and so
you set the look of a hundred nodes by writing one name a hundred times, or by choosing it once from a column of your file.

You make styles in the **Designer**. You do not have to type the format: the Designer writes it.

## Make a node style

1. Open the **Designer** tab and choose **Node** at the top. Only the choices that apply to a node are shown.
2. Pick values on the left. Choose a **Shape**, such as a rounded box. Choose a **Fill** color, with the picker if you like. Choose a **Border** color and a **Font**. The preview on the right is drawn by Graphviz after every change.
3. Watch the **Format string** below the preview. It shows what is being written, such as `shape="box" style="rounded,filled" fillcolor="#c8e6c9"`. You can read it, and you can ignore it.
4. Give the style a **Style name**: `Completed`.
5. Type a **Description**, such as `An event that has finished`. It does not change the drawing, but it travels into the [Knowledge Graph](/docs/knowledge-graph/), so a program or an AI tool learns what `Completed` means.
6. Press **Save to styles**. The style is added to the **Styles** tab, or updated if one of that name is there.

<img class="shot shot-light" src="/shots/designer-light.png" alt="The Designer building a node style, with a preview and the format string it writes">
<img class="shot shot-dark" src="/shots/designer-dark.png" alt="The Designer in the dark theme">

Repeat for `On Schedule`, `Planned` and `Behind Schedule`. For the one that needs attention, `Behind Schedule`, a heavier red border and a warm fill stand out. Here is that style, with a box shape, a pink fill, a red border three points wide, and a description:

<img class="shot shot-light" src="/shots/designer-behind-light.png" alt="The Designer with the Behind Schedule style loaded: the box shape, the fill and border colors on the left, and the preview, description and format string on the right">
<img class="shot shot-dark" src="/shots/designer-behind-dark.png" alt="The Designer in the dark theme with the Behind Schedule style">

The format string below the preview reads `shape=box fillcolor="#f4c7c3" color="#c0392b" penwidth=3 style=filled`.

## Apply it to rows

Back on the **Data** tab, a row names a style in its **Style Name** column. If your rows come from a spreadsheet, a CSV file or a database, the column is filled by the [Mappings](/docs/mappings/) tab or by your [SQL](/docs/sql/)
query. Either way, every row that says `Completed` takes the look you made.

A row that names no style takes the style that matches what the row is: a node takes the style called `node`, and an edge takes `edge`. A change to `node` changes every node with no style of its own.

## Make an edge style

Choose **Edge** in the Designer. The choices are the ones an edge has, such as its color, its font and its arrowheads. Give the style a name, such as `Dependency`, and **Save to styles**. Edges name their style in the same **Style Name** column.

## Change a look later

To change a style you already have, open the **Styles** tab, click the **Format** cell of the style, and press the pencil that appears in the cell. The Designer opens with that style loaded. Change it and **Save to styles**, and every row that uses it follows.
**Start over** clears the Designer for a new style.

This is the point of styles: the look of the whole diagram is decided in a few places, and a change is made once. A name that has no style is marked on the Data tab, so a typo does not go unnoticed.

## What else the Designer sets

| You choose | What it does |
| --- | --- |
| **Color scheme** | A palette, such as a ColorBrewer set, so color names in the lists read from it and a diagram uses one palette. |
| **Font** | Any font installed on your computer. See [Fonts](/docs/fonts/). |
| **Shape** and **Size** | The outline of a node, and its height and width. |
| **Image** | A picture inside a node. |
| **Padding** | The room between a node's text and its edge. |
| **Cluster** | The look of a box that groups nodes. A cluster style needs a `Begin` and an `End` style. See [Naming clusters](/docs/styles/#naming-clusters). |

See [The Designer tab](/docs/designer/) for every choice.

## Properties: what a style means

A style says how something looks, and it can also say what it is. In the Designer, beside the **Style name**, are **Properties**: facts that go with every node of the style, such as `owner="Delivery team"` or `criticality=3`. They change nothing in the picture, but they go into the
Knowledge Graph with the style. See [Description and properties](/docs/designer/#description-and-properties).

## If the Designer does not offer an attribute

You can still use any Graphviz attribute. A format may hold attributes the Designer does not know: they are kept as typed in the format string and written back unchanged. You can add your own by typing in the format string.

## Several looks from the same data

Styles work with views. A view is a named set of styles that are switched on, so the same rows can be drawn as an overview, with the fine detail left out, and as a detail diagram. See [Publish multiple graph views from one dataset](/docs/views-from-one-dataset/).

## Limits

- The preview takes its layout, direction and edge routing from the project's Settings. A style can look different with another layout or direction.
- In SVG a picture inside a node keeps its proportions, and in PNG and PDF it is scaled to fill its box. See [Pictures in nodes](/docs/designer/#pictures-in-nodes).
- Graph Modeler is free for personal, educational, research and other non-commercial use. For work, see [Pricing](/pricing/).

## Next

- Read what every control does: [The Designer tab](/docs/designer/) and [The Styles tab](/docs/styles/).
- Choose the layout of the whole picture: [The Diagram tab](/docs/diagram/).
- Build the rows from your data: [Graph from a CSV file](/docs/from-csv/), [Graph from an Excel sheet](/docs/from-spreadsheet/), [Graph from a SQLite database](/docs/from-sqlite/) or [Turn an Access database into a diagram](/docs/from-access/).
