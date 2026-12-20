---
title: "Placeholders"
description: "Placeholders are words in braces, such as {label}, that Graph Modeler replaces when it builds the graph. See which are built in and how to make your own."
---

# Placeholders

A **placeholder** is a word in braces, such as `{label}`, that Graph Modeler replaces with a value when it builds the graph. They let one
piece of text serve many rows: a style can wrap every label in the same markup, and a query can number its rows and clusters.

This page lists the placeholders that are built in, says where each one works, and shows how to make your own.

- All placeholders are written the same way, `{name}`.
- Capital letters do not matter: `{Label}` is the same as `{label}`.

::: tip A mistake is easy to see
A placeholder that nothing replaces is left as it was typed.
:::

## Where placeholders work

| Where | Placeholders | Replaced by |
| --- | --- | --- |
| The **Format** of a style on the [Styles](/docs/styles/) tab | `{label}`, `{xlabel}`, `{taillabel}`, `{headlabel}` | The row's own text |
| Any label or tooltip, and any value in a row's **Attributes** or a style's Format, a cluster's or the graph's, and native DOT rows | `{view}`, `{project}` | The view being drawn, and the project's name |
| The values a query returns on the [SQL](/docs/sql/) tab | `{rsc}`, `{clc}`, `{scc}`, `{level}`, `{step}` | A count |
| The detail query of `ITERATE` | `{id}` | The ID being worked on |
| The queries after a `SET PLACEHOLDER` line | `{name}`, for a name you choose | The value you gave it |
| The file names that [Publish](/docs/publishing/) writes, and the prefix a `PUBLISH` line gives | `{prefix}`, `{view}`, `{version}`, `{date}` and others | Parts of the name |

The rest of this page goes through the first five. The file name placeholders have their own table on the
[Publishing](/docs/publishing/#the-template) page.

## In labels

A style's **Format** may set a label for the things that use it. If the format has `{label}` in it, the label of the row goes there, which is
how a style puts the same frame around every label, such as a bold word, a bracket or a picture:

```text
shape=box label="Team: {label}"
```

A row with the label `Billing` is then drawn as `Team: Billing`. The four placeholders are:

| Placeholder | Is replaced by |
| --- | --- |
| `{label}` | The row's **Label** |
| `{xlabel}` | The row's **External Label** |
| `{taillabel}` | The row's **Tail Label**, on an edge |
| `{headlabel}` | The row's **Head Label**, on an edge |

They can be used in a style's label, external label, tail label, head label or tooltip. They are most useful in HTML-like labels, where a
table can hold a picture beside the text:

```text
label=<<table border="0" cellborder="0"><tr><td><img src="server.png"/></td><td>{label}</td></tr></table>>
```

### The view and the project

| Placeholder | Is replaced by |
| --- | --- |
| `{view}` | The name of the view being drawn |
| `{project}` | The name of the project, as shown in the Project name box |

They work wherever the text comes from:

- every label and tooltip: a row's own **Label**, **External Label** and **Tooltip**, a style's Format, a cluster's label, and the label of the graph itself, which a row with the keyword `graph` gives;
- the values of the **Attributes** column and of a style's Format, so `URL="{view}.html"` works;
- the DOT that a native row (`>` in the **Item** column) writes as it is, so a row with `label="{view}"` in the **Label** column titles the graph.

::: tip Title each diagram with its view
A `graph` row with the label `Network map: {view}` titles each diagram with its view, and **Publish all views** writes every file with its own title.
:::

They are worked out when the graph is drawn, so switching the view changes them at once. The same words are used when the
[Knowledge Graph](/docs/knowledge-graph/) is made, so the labels there match the diagram.

The style [preview](/docs/styles/) on the Styles tab has no row to take a label from, so it shows a placeholder as it was typed.

## In the values of a SQL query

A query on the SQL tab can number the rows it produces, and the clusters it makes. Write the placeholder in any text value of the result,
and the number is put there as the rows are made.

| Placeholder | Is replaced by |
| --- | --- |
| `{rsc}` | The position of the row in the results of its statement: 1 for the first, 2 for the second. Each statement starts again at 1. The count carries on across the detail queries of an `ITERATE`. |
| `{clc}` | The number of the cluster. With `Cluster1`, `Cluster2` and deeper columns, a running total of the clusters opened so far, at every level. |
| `{scc}` | The number of the subcluster inside its cluster, starting again at 1 in each cluster. With `Cluster1`, `Cluster2` and deeper columns, the number of the cluster among those at its level inside its parent. |
| `{level}` | How deep a cluster is, with `Cluster1`, `Cluster2` and deeper columns: 1 for the outermost. |
| `{step}` | The number in an `ENUMERATE` loop, as it goes from `START AT` to `STOP AT`. |
| `{id}` | In the `SQL FOR DATA` query of an `ITERATE`, the ID being worked on. |

| Placeholder | Where it can be used |
| --- | --- |
| `{rsc}`, `{step}` | Any value. |
| `{clc}`, `{scc}` | The cluster columns: **Cluster Style Name** and **Cluster Attributes**, and the same two for subclusters. When the clusters are written as `Cluster1`, `Cluster2` and deeper, every cluster column and the values of the rows as well. |

::: info {view} and {project} wait for the drawing
A `{view}` or `{project}` in a value is not replaced by the query. It goes into the row as typed and is replaced when the graph is drawn, so each view shows its own name.
:::

### Examples

```sql
SELECT [Task] AS [Item], 'sortv={rsc}' AS [Attributes] FROM [plan$]
```

Every node gets `sortv` set to its position in the results, so layouts that sort by it keep the order of the sheet.

```sql
SELECT [Name] AS [Item], [Region] AS [Cluster], 'sortv={clc}' AS [Cluster Attributes] FROM [sites$]
```

Each region's cluster gets `sortv` set to its own number.

```sql
SELECT TRUE AS [ENUMERATE], MIN(CLng([Year])) AS [START AT], MAX(CLng([Year])) AS [STOP AT],
       1 AS [STEP BY], '{step}' AS [Item], '{step}' AS [Label]
FROM [shells$]
```

One node for each year, from the earliest in the sheet to the latest.

- [Enumerate values](/docs/sql-extensions/enumerate/) says more about `ENUMERATE`, and [Iterate query results](/docs/sql-extensions/iterate/) about `ITERATE`.
- [Number rows and clusters](/docs/sql-extensions/counters/) shows the counters at work, keeping an order and giving each cluster a style.

### The Excel tool's spelling

::: info The old spelling still works
The Excel tool wrote the three counters between percent signs: `%clc%`, `%scc%` and `%rsc%`. Graph Modeler writes them in braces like all the
others, and the old spelling still works wherever the new one does.
:::

- A script from the Excel tool needs no change.
- A project or an exchange file that has the old spelling in its settings is given the new one when it is opened.
- Use either, but the braces are the form to learn.

## Your own placeholders

A line in a SQL script can define a placeholder of its own:

```sql
SET PLACEHOLDER year = 2026
```

From then on, every `{year}` in the **queries** after that line is replaced by `2026` before the query is run:

```sql
SELECT [Name] AS [Item] FROM [sales$] WHERE [Year] = {year}
```

This keeps a value that changes, such as the year or the month to look at, in one place at the top of the script.

::: warning The replacement is plain text
Write the value as the query needs it: `'West'` with its quotes for a text value, and without quotes for a number.
:::

- A later `SET PLACEHOLDER` with the same name replaces the value for the lines that follow it.
- Placeholders you define work in queries, not in the values the queries return.

### Choose from a list

A placeholder can point to a **list** of choices, so that the left pane shows them to pick from in place of a box to type in. A list is made on the [Mappings](/docs/mappings/#lists) tab, from a column of a data file or typed, and the **List** box of the placeholder form points to it. The form writes comment lines above the placeholder:

```sql
-- Application:
-- @list Applications
-- @several
SET PLACEHOLDER application = Okta Identity Cloud
```

`@list` names the list, and `@several`, which is optional, lets more than one choice be made. These two lines are never part of the question the box asks, and to the script they are plain comments, so a placeholder written by hand and one made in the form are the same thing.

- With one value, the value is what the person chose.
- With several, the value is a comma list such as `Bakerloo,DLR`, which a filter set to "is one of" reads. A choice that has a comma in it is put in double quotes.
- A choice **(All)**, from a typed entry `*=(All)`, is the value `*`, which keeps every row.
- A typed value is kept on the computer, and a value that is no longer in the list is kept, marked **(not in the list)**, and can be replaced.
- See [A box that has a list](/docs/left-pane/#a-box-that-has-a-list) for what the person sees.

### Let a click choose the value

A placeholder can be marked so that a click on a node of the diagram chooses its value. The click sets the placeholder to the node's name, the text in the **Item** column of its row, and runs the script again. This is how a person walks along an organization chart, or from one application to its neighbors, without typing anything.

On the [Mappings](/docs/mappings/#placeholders) tab, tick **Clicking a node in the diagram chooses this**, and choose **All nodes**, or **Only nodes of these styles** and tick the styles. The form writes one more comment line above the placeholder:

```sql
-- Employee:
-- @click Department,Department Above,Department Below
SET PLACEHOLDER id_number = EID-0589
```

`-- @click` alone means every node. After it, the styles are separated by commas, and a style name that has a comma in it is written in double quotes.

- Only one placeholder in a script can be chosen by a click. A second one is refused when it is saved.
- The value is the node's name, the same text that is typed in the left pane for it, so a query that looks the name up in the data finds the node again.
- A script that finds nothing for a name makes no rows, and the diagram says so. Choose only the styles whose names the script can look up, so that a click on anything else does nothing.
- See [the Diagram tab](/docs/diagram/#clicking-a-node) for what the person who clicks sees.

### Other places that use them

| Where | What it does |
| --- | --- |
| The [Mappings](/docs/mappings/#placeholders) tab | Writes a `SET PLACEHOLDER` line from a form, with a prompt in a comment above it. A filter there can use a placeholder as its value. |
| The [left pane](/docs/left-pane/#parameters) | Shows a box for each of your own placeholders, so you can try a value and run the script without leaving the tab you are on. |
| [Simple mode](/docs/simple-mode/) | The same boxes are how a person who only runs the model gives its values. |
| The [Diagram](/docs/diagram/#clicking-a-node) tab | A click on a node can choose the value, with Back and Forward to walk along the nodes. See [Let a click choose the value](#let-a-click-choose-the-value). |
