---
title: "Chain nodes with edges"
description: "CREATE EDGES turns an ordered list of values into a chain of edges, one from each value to the next. See how to use it for timelines, steps and versions, and what each edge carries."
---

# Chain nodes with edges

Many lists are an order: the steps of a process, the versions of a program, the years of a timeline. A query can return them in order, but a list has no edges. `CREATE EDGES` makes them: each
row is joined to the row after it, so a column of values becomes a chain, `A` to `B`, `B` to `C`, `C` to `D`.

::: tip Without writing SQL
On the [Mappings](/docs/mappings/#link-each-row-to-the-one-before) tab, an edge mapping writes this query when **Link each row to the one before** is **On**, under **More options**.
:::

## The columns

| Column | What it holds |
| --- | --- |
| `CREATE EDGES` | `TRUE`. The column switches it on, and its value is not read. |
| `Item` | The ID of a node. Each row is a link in the chain. |
| `FOR EACH` | Optional. A chain for each value of this column, instead of one for the whole query. |

The order of the rows is the order of the chain, so a query that chains needs an `ORDER BY`. The query makes edges and not nodes: it makes a row of the Data tab for each edge, with the two IDs. Graphviz draws a node for each ID it finds,
and a second query can make the nodes themselves when they need a label or a style.

## An example

A file `steps.csv` has a `Position`, a `Step` and an `Owner` column, with four steps: Draft, Review, Approve and Publish. This chains them in order:

```sql
SELECT [Step] AS [Item], TRUE AS [CREATE EDGES]
FROM [steps]
ORDER BY [Position]
```

It makes three edges, `Draft` to `Review`, `Review` to `Approve` and `Approve` to `Publish`. There is none for `Publish`, because nothing follows it.

## What each edge carries

An edge takes the other columns of the row it points **to**. Add the owner as a label and a style:

```sql
SELECT [Step] AS [Item], [Owner] AS [Label], 'Handoff' AS [Style Name], TRUE AS [CREATE EDGES]
FROM [steps]
ORDER BY [Position]
```

The edge from `Draft` to `Review` is labeled `Editor`, the owner of `Review`, the edge from `Review` to `Approve` is labeled `Manager`, and the edge from `Approve` to `Publish` is labeled `Web team`. The first row gives only its `Item`: the writer's
name is not on any edge, because no edge points to `Draft`. `Label`, `Style Name`, `Tooltip` and `Attributes` all work this way, and so does `{rsc}`, which numbers the edges from 1.

## A chain for each group

`FOR EACH` makes a chain for each value of a column, in the order the values first appear, and each chain in the order of the rows. A file
`stations.csv` has a `Line`, a `Position` and a `Station` column. This chains the stations of each line, and none from one line to the next:

```sql
SELECT [Station] AS [Item], TRUE AS [CREATE EDGES], [Line] AS [FOR EACH]
FROM [stations]
ORDER BY [Line], [Position]
```

A row with no value in the `FOR EACH` column is in no chain. `FOR EACH` is Graph Modeler's own: the Excel tool does not have it, and Graph
Modeler 1.7 and earlier make one chain of every row.

## A chain in clusters

The cluster columns work with a chain. Each edge is written in the clusters its row names, the row the edge ends at, and Graphviz draws both ends of an edge written in a cluster inside it. A file `timeline.csv` has an `EventName`, a `StartYear` and a `StartQuarter` column. This makes a cluster for each year with a cluster for each quarter inside it, and chains the events of each year:

```sql
SELECT [EventName] AS [Item],
  [StartYear] AS [CLUSTER1], [StartYear] AS [CLUSTER1 LABEL],
  [StartQuarter] AS [CLUSTER2], [StartQuarter] AS [CLUSTER2 LABEL],
  TRUE AS [CREATE EDGES], [StartYear] AS [FOR EACH]
FROM [timeline]
WHERE [EventName] IS NOT NULL
ORDER BY [StartYear], [StartQuarter]
```

- The rows with the same cluster value share the cluster, even when they are in different chains. The clusters come out in the order of their values.
- The first row of a chain makes no edge, so a cluster whose only row is the first of a chain is not drawn.
- `ENUMERATE` takes no clusters.
- The Excel tool drew no clusters for a chain. Graph Modeler does.

## Things to know

- **A `Related Item` is not used.** The chain makes it, and a column of that name is replaced.
- **Two rows make one edge, and one row makes none.** A query that finds a single row adds nothing.
- **Use `DISTINCT` for a list with repeats.** A value that appears twice in a row is joined to itself, with an edge that loops back to the same node, and one that appears in two places is in two places in the chain.
- **A range of numbers** can be chained without a table, with `ENUMERATE`. See [Enumerate values](/docs/sql-extensions/enumerate/), which chains the years of a timeline.

## Where to see it

The [timeline roadmap](/examples/timeline-roadmap/) example chains one node for each year, from the first to the last, with invisible edges, so the years form a row. Its download holds the whole script.
