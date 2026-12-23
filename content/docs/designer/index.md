---
description: "The Designer builds Graphviz node, edge and cluster styles from menus with a live preview, and holds a style's description and properties."
---

# The Designer tab

A style is a name and a format, and the format is a list of Graphviz attributes such as `shape="box"` and `fillcolor="#e0f2f7"`.
The Designer lets you choose them from menus, shows the result as you go, and writes the format for you.

You can type a format into the Styles tab instead, but you need to know the attribute names and what values they take. The Designer
also holds the **Description** and the **Properties** of a style, which do not change the drawing but travel with the style into the
[Knowledge Graph](/docs/knowledge-graph/).

<img class="shot shot-light" src="/shots/designer-light.png" alt="The Designer building a node style, with a preview and the format string it writes">
<img class="shot shot-dark" src="/shots/designer-dark.png" alt="The Designer in the dark theme">

## Using it

1. Choose what you are designing with **Node**, **Edge** or **Cluster** at the top, each with a small picture of what it is. Only the choices that apply to it are shown.
2. Pick values on the left. The preview on the right is drawn by Graphviz after every change, and the **Format string** below
   it shows what is being written.
3. Give the style a **Style name**. A **Description** and **Properties** say what the style means, for the Knowledge Graph; see
   [Description and properties](#description-and-properties).
4. Press **Save to styles**. The style is added to the Styles tab, or updated if one of that name is there. The row with the button stays at the foot of the column, so it is in view wherever you have scrolled.

Closing the program while a design is not saved to styles asks first.

To change a style you already have, click its **Format** cell on the Styles tab and press the pencil that appears in the cell. The
Designer opens with that style loaded, and **Start over** clears everything.

::: info Attributes the Designer does not offer
If a format has attributes the Designer does not know, they are kept in the format string and written back unchanged. You can add
your own by typing in the format string.
:::

## What you can set

The choices are in groups, and the ones that do not apply to what you are designing are left out. Nodes and clusters have
**Color scheme**, **Font**, **Shape**, **Size**, **Image**, **Label**, **Fill** and **Border**; edges have their counterparts, such as arrowheads.

<img class="shot shot-light" src="/shots/designer-light.png" alt="The Designer's choices on the left, beside the preview" style="max-width: 240px;">
<img class="shot shot-dark" src="/shots/designer-dark.png" alt="The Designer's choices on the left, beside the preview, in the dark theme" style="max-width: 240px;">

| Control | Available settings | Effect on the drawing |
| --- | --- | --- |
| **Color scheme** | A set of colors, such as one of the ColorBrewer palettes. | The color names in the lists read from that set, so a diagram can use a palette from one choice. |
| Any color | A name or a hex value. The button after the box shows the color and opens the picker. | The picker starts on the color Graphviz would use: black, or light gray for a fill. |
| **Font** | The fonts installed on your computer, each with a small picture in the list. | See [Fonts](/docs/fonts/) for how they are found and what to do after installing one. |
| **Shape** | Each shape, with a small picture in the list. | The outline of the node. |
| **Height** and **Width** | A length in the unit of the project, inches or millimeters, set under [Settings](/docs/settings/). | See [Units and packing](/docs/units-and-packing/#units). |
| **Image** | A picture file. | See [Pictures in nodes](#pictures-in-nodes). |
| **Label text** | Text, with tick boxes under it. | The tick boxes decide whether the text becomes part of the style, or is only used to draw the preview. |
| **Head port** and **Tail port** | A circle for the node and an arrow at one of its compass points, clockwise from north, then the center. | Where the edge arrives or leaves. The default, `_`, leaves it to Graphviz. |
| **Padding**: **Room inside** | A minus and a plus button. **Standard** is Graphviz's own, and each press is one step. | More space between a node's text and its edge, or between a cluster's nodes and its edge. Written as the `margin` attribute. |
| **Packing (osage layout)** | Offered for a cluster when the layout is osage. | See [Units and packing](/docs/units-and-packing/#the-osage-layout-and-clusters). |
| **Position** | Buttons with an icon: vertical position first, then horizontal. | Where a label sits, such as in a cluster. A second press on the chosen button clears it. |

::: tip Room inside is offered where Graphviz uses it
That is a cluster's in the dot and fdp layouts, and a node's in all but patchwork. **Padding** is at the end of the list.
:::

How a choice shows whether it is set:

- A list that is not set says **(default)**, and a choice that is set has its name in semibold.
- A color that is not set shows as an empty swatch with a gray diagonal line.
- A checkerboard means no color, such as `transparent`.

### The line under the preview

A line under the preview says what it was drawn with, in the words Graphviz uses in the DOT: `layout=dot rankdir=LR
splines=ortho`. A node is drawn alone, so for a node only the layout is shown, and the line also says when the layout cannot draw clusters.

::: tip If a style does not look as you expect
The preview takes its layout, direction and edge routing from the project's Settings. A picture can look quite different with another
layout or direction, so look there first.
:::

For the meaning of each attribute, see [Graphviz's own pages on attributes](https://graphviz.org/doc/info/attrs.html).

## Description and properties

A style says how something looks, and it can also say what it is. Under the preview, beside the **Style name**, are a **Description**
and **Properties**.

::: info They change no drawing
Both go into every [Knowledge Graph](/docs/knowledge-graph/) that uses the style, so a program or an AI tool that reads the file learns
what a `Step` is without having to see the picture.
:::

- **Description** is a sentence about the kind of thing the style stands for, such as "A step in the process" or "Somewhere data is kept". It is also the **Description**
  column of the [Styles](/docs/styles/) tab.
- **Properties** are facts that go with every node, edge or cluster of the style: who owns that kind of thing, how critical it is, which system it lives in. The box shows
  them as `name=value` pairs, in color, as the format string is.

### Editing the properties

Press the **pencil** beside the box to open **Properties of style "Step"**, a small grid with a line for each property.

<img class="shot shot-light" src="/shots/properties-light.png" alt="The Properties box of a style, with three properties and how each is read">
<img class="shot shot-dark" src="/shots/properties-dark.png" alt="The Properties box of a style, with three properties and how each is read in the dark theme">

| Control | Action |
| --- | --- |
| **Name** and **Value** | The property and what it is for this style. |
| **Read as** | Says how the value will be written into the Knowledge Graph. |
| Plus button | Adds a line. |
| Minus button, at the end of a line | Removes that line. |
| **Save** | Keeps the changes in the style. |
| **Cancel** | Leaves it as it was. |

### How a value is read

The way a value is typed decides how it is read:

| You type | Read as | In the Knowledge Graph |
| --- | --- | --- |
| `"Fulfillment team"` | text | `"Fulfillment team"` |
| `3` | number | `3` |
| `true` | true/false | `true` |
| `"3"` | text | `"3"` |

::: tip Quotes make text
Text with spaces goes in double quotes. A bare number is a number, and a bare `true` or `false` is a true/false value; the same words
in quotes are text. So `criticality=3` lets a program add up and compare, where `criticality="3"` does not.
:::

The style above comes out in the Knowledge Graph like this:

```json
"Step": {
  "description": "A step in the process",
  "type": "node",
  "properties": { "owner": "Fulfillment team", "criticality": 3, "automated": true }
}
```

Press **Save to styles** to write the Description and the Properties along with the format.

A row on the [Data](/docs/data/) tab can have properties of its own, in its **Properties** column. Those belong to that one node or edge,
and the style's belong to every one of that style.

## Pictures in nodes

A node can show a picture with the **Image** group. Choose the file, or give a name that is found beside the project file or
in the image path set under Settings.

::: warning A picture can look different in SVG and PNG
When the node is bigger than its picture, how the picture fills the space depends on the output format. This comes from Graphviz, not from the app.

- In **SVG**, which the Designer and the Diagram tab show, a picture keeps its proportions. It is fitted inside its box, not
  stretched, and set at the top left.
- In **PNG, PDF** and the other drawn formats, the picture is scaled to fill the box. A square picture in a wide node is
  stretched across it, whatever the image scaling is set to, unless it is set to scale both ways together (`true`).

So a graph that looks right on screen can show a stretched picture when it is published as a PNG. To have the same picture in
every format, scale both ways together, or give the node the shape of the picture. If in doubt, publish a PNG and open it.
:::

### How the picture's path is written

| Where the picture is | What the style holds |
| --- | --- |
| In the project's folder, or a folder below it | A path from the project's folder (`images/alarm.png`), so you can give someone the project file with its `images` folder beside it and the pictures are found. |
| Somewhere else | Its file name, and its folder is added to the image path. |
| Somewhere else, with **Use a relative path** ticked | Its path from the project's folder, climbing out with `..` if it has to. |

::: info Use a relative path needs a saved project
A path can only be relative to a folder, so the box is off while the project has not been saved.
:::

When you save a project for the first time, or in another folder (**Save as**), the pictures its styles name that lie in that folder are
given relative paths. The image path then loses the folders that were only there for them.
