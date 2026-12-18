---
title: "Draw a graph from SQLite database tables"
description: "Turn the tables of a SQLite database, or the results of a SQL query, into a graph diagram with Graph Modeler: join the tables, name the columns, and run."
---

# Draw a graph from SQLite database tables

The tables of a database already hold a graph: a row in one table points at a row in another through a key. Graph Modeler runs SQL queries over a SQLite
file, and the rows the queries return become the nodes and edges of a graph, drawn by Graphviz. It also reads Access databases, Excel and LibreOffice
workbooks and CSV files in the same way.

This page takes a few minutes. It uses a small database of authors and their books, which you can <a href="/examples/sqlite-to-graph/library.sqlite" download>download</a>.
The people and books are made up.

## The database

Two tables, joined by a key:

| Table | Columns |
| --- | --- |
| `authors` | `id`, `name`, `country` |
| `books` | `id`, `title`, `author_id`, `genre`, `year` |

`books.author_id` holds the `id` of the author who wrote the book. The graph to draw has a node for each author, a node for each book, and an edge from an author to each of their books.

::: tip Your files are safe
Queries run on SQLite and cannot change the database file or any other file.
:::

## Make the graph

1. Open Graph Modeler and go to the **SQL** tab.
2. On the toolbar, press the folder button (**Choose the data folder**) and choose the folder that holds the database. Then choose the database in the **Data file** list. The tables of the file are the tables a query can read.
3. Write three lines, a `SELECT` each, one under the other. To write a line, click its **SQL Statement** cell and press the pencil that appears at the end of the cell. A window opens for the statement. Type it and press **Save**. The buttons at the end of a line add a line below it.

```sql
SELECT [name] AS [Item] FROM [authors]
```

```sql
SELECT [title] AS [Item] FROM [books]
```

```sql
SELECT a.[name] AS [Item], b.[title] AS [Related Item], 'wrote' AS [Label]
FROM [authors] a JOIN [books] b ON b.[author_id] = a.[id]
```

4. Press **Run SQL**. The rows appear on the **Data** tab, and the graph is drawn.

How it works: the columns of a result are named after the columns of the **Data** tab. `Item` is a node, and a row that also has a `Related Item` is an edge
from the item to the related item. The first two lines make the nodes, and the third makes the edges. It joins the two tables on the key, which is the one
line that you must write yourself, and it labels each edge `wrote`. See [The SQL tab](/docs/sql/#writing-a-query).

::: tip Not sure the query is right?
Run it, and look at the **Data** tab. Each row is a node or an edge, so a wrong join is easy to see.
:::

## Let the Mappings tab write the simple lines

The two node lines read one table each. The [Mappings](/docs/mappings/) tab can write those for you: press **+**, choose the database, and pick a table from the list in the window that opens.
A join of two tables, such as the third line, is written in SQL.

## Give the books a look

Every node is drawn in the default style so far. To color the books by genre, name the style in the query:

```sql
SELECT [title] AS [Item], [genre] AS [Style Name] FROM [books]
```

Here it is on the SQL tab, with the database chosen in the **Data file** list and a green check mark on each line that ran:

<img class="shot shot-light" src="/shots/sqlite-sql-light.png" alt="The SQL tab with three lines of SQL, each with a green check mark, and the database chosen in the Data file list">
<img class="shot shot-dark" src="/shots/sqlite-sql-dark.png" alt="The SQL tab in the dark theme">

Make a style named for each genre, `Fantasy`, `Mystery` and so on, in the [Designer](/docs/designer/), and every book of that genre follows it. A style name that has no style is marked on the Data tab.
See [Getting started](/docs/getting-started/#_3-give-them-a-look) and [The Styles tab](/docs/styles/).

<ExampleDiagram image="/examples/sqlite-to-graph/library.svg" alt="Authors with an arrow labeled wrote to each of their books, the books filled with a color for their genre" caption="Authors and their books, the books colored by genre." />

## Get the picture out

In the left pane, under **Publish**, choose where the files go and press **Publish**. The diagram can be an SVG, a PNG or a PDF, and the same graph can be written
as a JSON [Knowledge Graph](/docs/knowledge-graph/). See [Publishing](/docs/publishing/).

## Limits

- A statement returns at most 100,000 rows. A query that would return more stops with a message that says so.
- Graph Modeler reads the tables of an Access or SQLite file. Saved Access queries, linked tables and password-protected databases are not read.
- Queries are SQLite SQL. A query written for another database may need small changes.
- Graph Modeler is free for personal, educational, research and other non-commercial use. For work, see [Pricing](/pricing/).

## Next

- Walk a hierarchy of any depth, such as the reports of a manager, with a recursive query: [Walk a tree](/docs/sql-extensions/tree-query/).
- Draw a box around each group of rows: [Group rows into clusters](/docs/sql-extensions/clusters/).
- Put the values in once and reuse them: [Placeholders](/docs/placeholders/).
- Start from a sheet or a file instead: [Graph from an Excel sheet](/docs/from-spreadsheet/) and [Graph from a CSV file](/docs/from-csv/).
