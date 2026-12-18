---
title: "Turn an Access database into a diagram"
description: "Draw the tables of a Microsoft Access database as a graph diagram. Graph Modeler reads .accdb and .mdb files, joins the tables with SQL, and draws the result with Graphviz."
---

# Turn an Access database into a diagram

A Microsoft Access database holds its facts in tables, and the tables hold a graph: a row in one table points at a row in another through a key. Graph Modeler reads an Access file, runs SQL over its tables, and draws the rows the
queries return as a graph. You do not need Access, or any other Microsoft program, installed: Graph Modeler reads the file itself.

This page takes a few minutes. It uses a small project-planning database, which you can <a href="/examples/access-to-graph/timeline.accdb" download>download</a>. It holds the events of a roadmap, and which
events must finish before others can start. The events are made up. The [timeline roadmap example](/examples/timeline-roadmap/) draws a roadmap like it from a spreadsheet.

## The database

Two tables:

| Table | Columns |
| --- | --- |
| `timeline` | `EventID`, `EventName`, `StartYear`, `StartQuarter`, `EndYear`, `EndQuarter`, `Status` |
| `dependencies` | `ID`, `Must Complete`, `Before the Start Of` |

The first has 20 events, such as `Atlas 2.0 Development`, each with a status: `Completed`, `On Schedule`, `Planned` or `Behind Schedule`. The second has three rows, and each says that one event must finish before another begins. Its two columns hold `EventID` values from the first table.

This page draws the first table: a colored box for each event, and a larger box around the events that start in the same year, with the years in order. It is a board, a heat map of the roadmap, and it has no arrows. The `dependencies` table, with its arrows, and a drawn timeline are in the [timeline roadmap example](/examples/timeline-roadmap/), which uses more SQL.

::: tip Your files are safe
Queries run on SQLite and cannot change the Access file or any other file.
:::

## Make the graph

1. Open Graph Modeler and go to the **SQL** tab.
2. On the toolbar, press the folder button (**Choose the data folder**) and choose the folder that holds the database. Then choose the database in the **Data file** list. The tables of the file are the tables a query can read.
3. Write one line, a `SELECT`. To write a line, click its **SQL Statement** cell and press the pencil that appears at the end of the cell. A window opens for the statement. Type it and press **Save**.

```sql
SELECT [EventName] AS [Item], [Status] AS [Style Name], 'sortv={rsc}' AS [Attributes],
       [StartYear] AS [Cluster], [StartYear] AS [Cluster Label],
       'Year' AS [Cluster Style Name], 'sortv={clc}' AS [Cluster Attributes]
FROM [timeline]
ORDER BY [StartYear], [StartQuarter]
```

4. Press **Run SQL**. The rows appear on the **Data** tab, and the graph is drawn. A green check mark shows that the line ran.

<img class="shot shot-light" src="/shots/access-sql-light.png" alt="The SQL tab with the query, with a green check mark after it ran, and the Access file chosen in the Data file list">
<img class="shot shot-dark" src="/shots/access-sql-dark.png" alt="The SQL tab in the dark theme">

How it works: the columns of a result are named after the columns of the **Data** tab. `Item` is a node. The query makes 20 nodes, one for each event, and names each node's style after its status. Its `Cluster` column puts the events that share a start year into one box, `Cluster Label` is the text on the box, and `Cluster Style Name` names a style for the box. The `ORDER BY` lists the events in time order. `sortv={rsc}` writes the number of each row into a `sortv` attribute of its node, and `sortv={clc}` writes the number of each cluster into its box, so the layout can keep that order. See [Group rows into clusters](/docs/sql-extensions/clusters/) and [Number rows and clusters](/docs/sql-extensions/counters/). See also [The SQL tab](/docs/sql/#writing-a-query).

::: tip Square brackets
A name with a space in it, such as `Must Complete`, goes in square brackets. A query written for Access with `&` to join text, and with `Nz`, `Mid`, `UCase` and similar functions, mostly runs unchanged. Functions that SQLite does not have, such as `Format` and `DateDiff`, are the exceptions. See [Queries from the Excel tool](/docs/sql/#queries-from-the-excel-tool).
:::

## Give it a look

The four statuses are style names that have no style yet, so every node is drawn alike, and the Data tab marks the rows. The picture below needs a few settings, and none of them is about Access.

1. In the **Designer**, make one node style for each status: a green fill for `Completed`, a blue one for `On Schedule`, a yellow one for `Planned`, and a red fill and border for `Behind Schedule`. Every event of a status follows its style, and a change to a style changes all of them at once. See [Style nodes and edges visually](/docs/style-nodes-and-edges/).
2. Give the nodes a fixed rectangular size, so that they line up like the cells of a grid: edit the `node` style, which all the others build on, and set the shape to `box`, the height to 0.5, the width to 1.8, and the fixed size to true.
3. In the Designer's **Cluster** mode, make a style named `Year` with a light gray fill and, under **Packing (osage layout)**, the pack mode **array**, **Items per row or column** set to 1, **Align vertically** at the top, and **Sort by sortv** ticked, so the events of a year stand in one column, in the order of their `sortv` numbers.
4. On the **Settings** tab, set the layout engine to **osage - clusters**. Set **Pack mode** to **array** and **Array packing options** to `tu4`, so the year boxes stand four to a row, in the order of their `sortv` numbers.

Run SQL again. The picture is the SVG that **Publish** wrote. The osage layout and its packing options are described in [Units and packing](/docs/units-and-packing/). The examples [A kanban board from a spreadsheet](/examples/kanban-board/) and [Rock bands by decade and genre](/examples/rock-bands-by-decade/) use the same technique.

<ExampleDiagram image="/examples/access-to-graph/timeline.svg" alt="Twenty project events as colored boxes, grouped in boxes by start year from 2022 to 2029, four year boxes to a row, with no arrows" caption="The roadmap events grouped by start year in time order, colored by status." />

## Get the picture out

In the left pane, under **Publish**, choose where the files go and press **Publish**. The diagram can be an SVG, a PNG or a PDF, and the same graph can be written as a JSON [Knowledge Graph](/docs/knowledge-graph/). See [Publishing](/docs/publishing/).

## Limits

- Graph Modeler reads the tables of an Access file, in `.mdb` and `.accdb` form. Saved Access queries, linked tables and password-protected databases are not read.
- A statement returns at most 100,000 rows. A query that would return more stops with a message that says so.
- Graph Modeler is free for personal, educational, research and other non-commercial use. For work, see [Pricing](/pricing/).

## Next

- See the dependencies drawn as arrows, with a real timeline: [A timeline roadmap from a spreadsheet](/examples/timeline-roadmap/).
- Draw a box around each group of rows: [Group rows into clusters](/docs/sql-extensions/clusters/).
- Start from a different source: [Graph from a SQLite database](/docs/from-sqlite/), [Graph from an Excel sheet](/docs/from-spreadsheet/) or [Graph from a CSV file](/docs/from-csv/).
