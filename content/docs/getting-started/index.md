---
description: "Build your first graph in a few minutes: start a project, type rows, give them a look, lay them out, publish files and save the project."
---

# Getting started

This takes a few minutes and ends with a graph on screen and a file you have written.

::: info Prerequisites
You need Graph Modeler, and a Graphviz to see the picture: the copy [included with the program](/docs/builtin-graphviz/), or
[one you install](/download/#install-graphviz). Everything before the picture works without it.
:::

## 1. Start a project

Open the app. It starts with a new project: a few empty rows on the **Data** tab, and the styles every project has.

The tabs are in three groups, each with its name above it:

| Group | Tabs |
| --- | --- |
| **Data** | Data, Mappings and SQL |
| **Look** | Designer and Styles |
| **Output** | Diagram, Knowledge Graph and DOT |

**Settings** and **SVG** come after them, set apart by a thin line, and the **About** button is in the title bar.

The [left pane](/docs/left-pane/) has the project's name and the buttons for **New**, **Open**, **Save** and **Save as**, then **Undo** and **Redo**, then
**Publish**. A project is saved as a `.json` file.

## 2. Type the things

1. On the **Data** tab, type a name in the **Item** column of the first row: `Order received`. That is a node, and its row has a blue ellipse.
2. Type `Credit check` on the next row, and `Ship order` on the one after.
3. To connect two of them, put one in **Item** and the other in **Related Item**. A row with `Order received` and `Credit check` is an edge from the first to the second, and its mark is an orange arrow.
4. Add `Credit check` to `Ship order` the same way.

The diagram appears beside the data, so you see it change as you type. If you do not see a picture, see [Without Graphviz](/docs/diagram/#without-graphviz).

<img class="shot shot-light" src="/shots/data-light.png" alt="The Data tab with a small graph typed in">
<img class="shot shot-dark" src="/shots/data-dark.png" alt="The Data tab in the dark theme">

::: tip More room for the data
The button with the split window on the toolbar hides the diagram, to give the data the whole width. The diagram is always on the **Diagram** tab.
:::

## 3. Give them a look

Every node and edge so far uses the plain default style, so all of them look alike. A style changes that.

1. Open the **Designer** tab and choose **Node**.
2. Pick a shape, say a rounded box, and a fill color. The preview changes as you choose.
3. Type `Step` as the **Style name** and press **Save to styles**.
4. Back on the **Data** tab, type `Step` in the **Style Name** cell of the node rows, or choose it from the list.

Every row that uses `Step` follows it, so change the style again and they change together. See [the Designer](/docs/designer/) and
[the Styles tab](/docs/styles/).

## 4. Say what they mean

A style says how a thing looks. It can also say what it is, and that is what the Knowledge Graph carries.

1. On the **Styles** tab, click the **Format** cell of `Step` and press the pencil, which opens the style in the **Designer**.
2. Type a **Description**, such as `A step in the process`.
3. Press the pencil beside **Properties** and add a property or two: a **Name** such as `owner` and a **Value** such as `"Fulfillment team"`.
4. Press **Save to styles**.

::: tip How a value is read
A bare number or `true` is read as a number or a true/false value, and a value in quotes is text.
:::

Nothing in the picture changes. Open the **Knowledge Graph** tab and the style is there with its description and properties. See [the Designer](/docs/designer/#description-and-properties).

## 5. Lay it out

Open the **Diagram** tab. The buttons above the picture change the layout, so try a few. See [the Diagram tab](/docs/diagram/).

- Left to right is easier to read for a process.
- The layout engines place nodes in different ways.

## 6. Publish it {#publish}

In the left pane, under **Publish**:

| Choice | What to do |
| --- | --- |
| **Folder** | Choose where the files go. It starts as the folder of the project file, or your Documents folder if the project is not saved yet. |
| **File name** | Type a name. A preview shows what the next file will be called. |
| **Write** | Turn on what you want: the diagram, the Knowledge Graph, the DOT source, or any mix. |
| **Add to the name** | Nothing, the date and time, or a counter. A counter makes each publish a new file instead of replacing the last. |

Press **Publish**, and the files written are listed; click one to open it. **Publish all views** writes a set for every [view](/docs/styles/#views).
The pane is described on [its own page](/docs/left-pane/).

- The diagram can be an SVG, a PNG, a PDF and more; the format is set under **Settings**. The included Graphviz writes SVG only, so PNG and PDF need [an installed Graphviz](/download/#install-graphviz).
- The Knowledge Graph is a JSON file, described in [the Knowledge Graph tab](/docs/knowledge-graph/).

## 7. Save the project

**Save** writes the project to a `.json` file. Open it again later and your rows, styles and settings are back.

The file is plain text, which you can read, keep under version control, or generate from another program.

## Next

- Build the rows from a spreadsheet instead of typing them: choose its columns on [the Mappings tab](/docs/mappings/), or write the queries on [the SQL tab](/docs/sql/).
- Turn on colors for kinds of things by giving each kind its own style, and use [views](/docs/styles/#views) for an overview and a
  detailed picture from the same rows.
- Hand your graph to an AI tool with [the Knowledge Graph](/docs/knowledge-graph/).
- Give a finished model to someone who only needs to run it: [Simple mode](/docs/simple-mode/) and [Save a copy for sharing](/docs/sharing/).
