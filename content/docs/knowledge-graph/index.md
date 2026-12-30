---
description: "Publish your rows and styles as a Knowledge Graph: a JSON file of nodes, edges, styles and properties that programs and AI tools can read."
---

# The Knowledge Graph tab

The same rows and styles that make a diagram can also be published as a **Knowledge Graph**: a JSON file that lists the nodes, the
edges and the styles, along with the properties you attached to them.

It is meant to be read by programs, and by AI tools that you want to ask questions about your graph, since it states in words and values what a picture only shows.

::: info No Graphviz needed
The Knowledge Graph is made by the app itself.
:::

<img class="shot shot-light" src="/shots/knowledge-graph-light.png" alt="The Knowledge Graph tab, with its viewer showing the JSON">
<img class="shot shot-dark" src="/shots/knowledge-graph-dark.png" alt="The Knowledge Graph tab in the dark theme">

## The viewer

The tab shows the Knowledge Graph for the view chosen in the left pane, in the same look as the rest of the app, light or dark.

| Control | Action |
| --- | --- |
| **Raw (line numbers)** | Shows the JSON as text. |
| **Tree (collapsible)** | Shows it as a tree you can open and close. |
| **Include** | Chooses which labels and tooltips the Knowledge Graph has. See [Leaving labels and tooltips out](#leaving-labels-and-tooltips-out). |
| **Copy** menu | **Copy Raw** and **Copy Pretty** put the text on the clipboard, compact or indented. |
| **Save as a file** menu | **Save Raw As File** and **Save Pretty As File** write it to a file. |
| **Ctrl+F** | Opens the search bar, the same one as on the other tabs. |

### Searching

- The search finds text in the raw view by line, and in the tree by its keys and values, opening the branches to show the match.
- **Enter** and **F3** go to the next match, and **Esc** closes the bar. See [Find and replace](/docs/find-and-replace/).
- The tab is for reading, so it has no Replace.

### The line of counts

A line at the bottom shows the characters, an estimate of how many tokens an AI tool will count, the lines, and the numbers of nodes and edges.

- Each has its name beside its icon where the viewer is 760 pixels wide or more; otherwise point at one to see its name.
- The numbers are grouped as your language groups them, such as 36,861.

::: tip Will it fit in a request?
The token estimate is about four characters to a token, with eight percent on top. It is a guide to whether the file will fit in a request.
:::

Anything that was left out, such as a row whose style is not used in the chosen view, is listed in the left pane under **Knowledge Graph
messages**, with its row number.

## Leaving labels and tooltips out

A Knowledge Graph for an AI tool often needs less than the picture does. **Include**, in the row of controls, lists the labels and tooltips of nodes, edges and clusters. Untick one to leave it out of the file. The diagram keeps it.

<img class="shot shot-light" src="/shots/kg-include-light.png" alt="The Include list: each kind of label and tooltip with a box and its estimated tokens, the layout of the file, and the characters its spacing adds" style="max-width: 340px">
<img class="shot shot-dark" src="/shots/kg-include-dark.png" alt="The Include list in the dark theme" style="max-width: 340px">

- Beside each one is the estimated number of tokens it adds to this view, or **none in this data**.
- At the foot is the **Knowledge Graph layout** of published files. For an indented layout, a line says how many characters its spacing adds. The counts at the bottom of the tab are of the compact form.
- The choices are saved with the project, so **Publish**, **Copy** and **Save as a file** all use them, and **Undo** takes one back.
- They are the **Knowledge Graph** column of the [Labels and tooltips](/docs/settings/#labels-and-tooltips) table in Settings.
- **Include** is not in [Simple mode](/docs/simple-mode/), which does not edit the model.

## What is in the file

```json
{
  "format": "RV-KGF",
  "version": "1.1",
  "directed": true,
  "view": "All Styles",
  "styles": {
    "Step": {
      "description": "A step in the process",
      "type": "node",
      "properties": { "owner": "Fulfillment team", "criticality": 3, "automated": true }
    }
  },
  "nodes": [
    { "id": "Order received", "style": "Step", "label": { "value": "Order received", "type": "text" } }
  ],
  "edges": [
    { "id": "Order received->Credit check", "source": "Order received", "target": "Credit check", "style": "Flow" }
  ]
}
```

| Key | What it holds |
| --- | --- |
| `styles` | Each style in use, with its description, its type, and the properties set on the style. |
| `nodes` | One entry for each node, and one for each cluster, which says which cluster it is inside. |
| `edges` | One entry for each edge, with its labels. |
| `properties` | The **Properties** of a row or a style, with their types kept. A style's are listed with the style, and a node's or an edge's are its own. |
| `source_workbook` | Where the file came from: the name of the project file, or the project name when the project is not saved yet. |

- In `properties`, a bare number is a number, `true` and `false` are booleans, and a quoted value is text.
- The name `source_workbook` is kept from the [Excel tool](/docs/from-excel/) that this app grew out of. The time the file was made is there too.

## Where each part comes from

| In the file | It comes from |
| --- | --- |
| a style's `description` | The **Description** of the style, on the [Styles](/docs/styles/) tab and in the [Designer](/docs/designer/#description-and-properties). |
| a style's `type` | The **Style Type** of the style: node, edge, cluster and so on. |
| a style's `properties` | The **Properties** of the style. |
| a node's `id`, `label` and `style` | The **Item**, **Label** and **Style Name** of the row on the [Data](/docs/data/) tab. |
| an edge's `source`, `target` and `style` | The **Item**, **Related Item** and **Style Name** of the row. |
| a node's or an edge's `properties` | The **Properties** of the row, which belong to that one node or edge. |

## The format

The file follows the **Relationship Visualizer Knowledge Graph Format (RV-KGF)**. Its schema and examples are published at
[github.com/jjlong150/rv-kgf](https://github.com/jjlong150/rv-kgf), and the `format` and `version` fields at the top of every file name it.

So a program that reads the file, or a prompt that describes it to an AI tool, can rely on a written definition and not on a guess.

The Excel tool, [Relationship Visualizer](/docs/from-excel/) (also called Excel to Graphviz), writes the same format. The two tools produce
files that can be compared, and a file from either can be read by the same program.

## Writing the file

Turn on the second **Write** button in the left pane, the one with the three joined dots, and press **Publish**. The file is a `.json` file beside the others.

- The **Knowledge Graph layout** setting chooses between a compact file and one indented by two or four spaces.
- The compact one is smallest, which matters for what an AI tool is given. A new project writes it.

::: info Publish refuses a clashing name
Publish will not write over the open project file, or over a `.json` file that is not a Knowledge Graph, so a name that clashes is refused
and not replaced.
:::

## Properties are what make it useful

A diagram needs only names and links. A Knowledge Graph is worth more when each node and edge says what it is, who owns it, how critical it
is, and so on.

Add those as properties, on the style when everything of that kind shares them and on the row when it is particular, and the file carries them.

| Where | What it holds | Example |
| --- | --- | --- |
| A description on every style | What the kind of thing is, so a reader, or an AI tool you ask, has the words and not only the shape. | "A step in the process" |
| Properties on the style | What every thing of that kind shares. | `owner="Finance"`, `layer="database"`, `criticality=3` |
| Properties on a row | What is particular to one node or edge. | `rpo_hours=4`, `last_reviewed="2026-09-30"` |

::: tip Type the value the way you want it read
A bare number is a number and `true` is a true/false value, so a program can add up and compare. Put a value in quotes to keep it as text.
:::

The [Designer](/docs/designer/#description-and-properties) has a small grid for a style's properties, and the **Properties** column of the
[Data](/docs/data/) and [Styles](/docs/styles/) tabs has the same pencil.

Use the same names on every style and row, for the same kind of fact, so that the file can be searched and compared.
