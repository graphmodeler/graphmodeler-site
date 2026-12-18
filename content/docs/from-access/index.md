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

The graph to draw has a node for each event, colored by its status, and an arrow from each event to the event that waits for it.

::: tip Your files are safe
Queries run on SQLite and cannot change the Access file or any other file.
:::

## Make the graph

1. Open Graph Modeler and go to the **SQL** tab.
2. On the toolbar, choose the database in the **Data source** list. The tables of the file are the tables a query can read.
3. Write two lines, a `SELECT` each. The buttons at the end of a line add a line below it.

```sql
SELECT [EventName] AS [Item], [Status] AS [Style Name] FROM [timeline]
```

```sql
SELECT a.[EventName] AS [Item], b.[EventName] AS [Related Item], 'must finish before' AS [Label]
FROM [dependencies] d
JOIN [timeline] a ON a.[EventID] = d.[Must Complete]
JOIN [timeline] b ON b.[EventID] = d.[Before the Start Of]
```

4. Press **Run SQL**. The rows appear on the **Data** tab, and the graph is drawn.

How it works: the columns of a result are named after the columns of the **Data** tab. `Item` is a node, and a row that also has a `Related Item` is an edge from the item to the related item. The first line makes 20 nodes, one for each event,
and names each node's style after its status. The second makes three edges. It joins the `dependencies` table to the `timeline` table twice, once to find the event that must finish and once to find the event that waits, so each edge is drawn between event names and not between codes. See [The SQL tab](/docs/sql/#writing-a-query).

::: tip Square brackets
A name with a space in it, such as `Must Complete`, goes in square brackets. A query written for Access with `&` to join text, and with `Nz`, `Mid`, `UCase` and similar functions, mostly runs unchanged. Functions that SQLite does not have, such as `Format` and `DateDiff`, are the exceptions. See [Queries from the Excel tool](/docs/sql/#queries-from-the-excel-tool).
:::

## Give the statuses a look

The four statuses are style names that have no style yet, so every node is drawn alike, and the Data tab marks the rows. Make one style for each status in the Designer: a green fill for `Completed`, a red border for `Behind Schedule`,
and so on. Every event of a status follows its style, and a change to a style changes all of them at once. See [Style nodes and edges visually](/docs/style-nodes-and-edges/).

## Get the picture out

In the left pane, under **Publish**, choose where the files go and press **Publish**. The diagram can be an SVG, a PNG or a PDF, and the same graph can be written as a JSON [Knowledge Graph](/docs/knowledge-graph/). See [Publishing](/docs/publishing/).

## Limits

- Graph Modeler reads the tables of an Access file, in `.mdb` and `.accdb` form. Saved Access queries, linked tables and password-protected databases are not read.
- A statement returns at most 100,000 rows. A query that would return more stops with a message that says so.
- Graph Modeler is free for personal, educational, research and other non-commercial use. For work, see [Pricing](/pricing/).

## Next

- See what the same data becomes with more SQL: [A timeline roadmap from a spreadsheet](/examples/timeline-roadmap/).
- Draw a box around each group of rows: [Group rows into clusters](/docs/sql-extensions/clusters/).
- Start from a different source: [Graph from a SQLite database](/docs/from-sqlite/), [Graph from an Excel sheet](/docs/from-spreadsheet/) or [Graph from a CSV file](/docs/from-csv/).
