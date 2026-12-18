---
title: "Draw a graph from a CSV file, without coding"
description: "Turn a CSV file of connections into a graph diagram without writing code: choose the columns in Graph Modeler, and publish it as SVG, PNG or PDF."
---

# Draw a graph from a CSV file, without coding

A CSV file that lists connections, one per row, is already a graph. Graph Modeler reads it, lets you say which columns are the two ends of each
connection, and draws the graph with Graphviz. You choose columns in a form. You write no code, no DOT and no SQL, and you can read the SQL the form
writes if you are curious.

This page takes a few minutes. It uses a small file of services that call each other, which you can [download](/examples/csv-to-graph/service-calls.csv).

## The file

Each row is one connection. The first row holds the names of the columns.

```csv
From,To,Relationship
Web app,API,calls
API,Auth,calls
API,Database,reads and writes
API,Cache,reads
API,Queue,publishes to
Auth,Database,reads
Worker,Queue,consumes
Worker,Database,writes
```

- **From** and **To** are the two ends of a connection. They become the nodes, and the connection becomes an edge from the first to the second.
- **Relationship** is optional. It becomes the text drawn on the edge.
- Tab-separated (TSV) files work the same way.

If your data is in Excel or LibreOffice, the steps are the same: the Mappings tab reads `.xlsx` and `.ods` files, and Access and SQLite databases, as it reads CSV. See [The Mappings tab](/docs/mappings/#choosing-the-file).

## Make the graph

1. Open Graph Modeler and press **Save as** in the left pane. Save the project in the folder that holds the CSV file. A file next to the project file is remembered by its name alone, so the project keeps working if you move the folder.
2. Go to the **Mappings** tab, choose **Choose a file...** and pick the CSV file. The window shows the file and its first five rows, so you can see that it is the right one. Press **OK**.
3. Choose **Edge** at the top of the tab. Set **Item** to `From` and **Related item** to `To`. Set **Label** to `Relationship`, so the edges carry their text. Press **Save**.
4. Press **Node**. The fields stay as they were, so set **Label** to `(no column)`, or the nodes would be named after the relationship. Keep **Item** as `From`, and press **Save**. These are the nodes that start a connection.
5. Press **+**, which starts another node mapping. Set **Item** to `To`, and press **Save**. These are the nodes that end a connection. A node that appears in both is made once, because **Use each Item only once** is on for nodes.
6. Press **Run SQL** in the left pane. The rows appear on the **Data** tab, and the graph is drawn.

<img class="shot shot-light" src="/shots/csv-mappings-light.png" alt="The Mappings tab with three mappings listed on the left, an edge and two nodes, and the editor for one of them on the right">
<img class="shot shot-dark" src="/shots/csv-mappings-dark.png" alt="The Mappings tab in the dark theme">

Three mappings, one for the edges and one for each end, are how most graphs from a table are made. The Mappings page explains it in
[Edges and the nodes they join](/docs/mappings/#edges-and-the-nodes-they-join).

::: tip Save does not run the script
**Save** only writes the mapping. The graph appears after **Run SQL**.
:::

This is the graph that comes out, from the Diagram tab, published as an SVG:

<ExampleDiagram image="/examples/csv-to-graph/service-calls.svg" alt="Seven services and stores joined by arrows, each arrow labeled with what the call does, such as calls, reads or publishes to" caption="The service calls, drawn from the CSV file." />

## See it and change it

- Open the **Diagram** tab. The buttons above the picture change the layout engine, the direction and the edge routing, so try a few. Left to right is easier to read for a chain of calls. See [The Diagram tab](/docs/diagram/).
- To give some nodes a different look, add a column to the file, such as `Kind` with the values `service` and `store`, and use it as the **Style name** of a node mapping. Make the styles in the [Designer](/docs/designer/). Every node of that style follows it.

## Get the picture out

In the left pane, under **Publish**, choose where the files go and what to write, and press **Publish**.

- The diagram can be an SVG, a PNG, a PDF and more. The Graphviz that comes with the program writes SVG; PNG and PDF need [an installed Graphviz](/download/#install-graphviz).
- The same graph can be written as a JSON [Knowledge Graph](/docs/knowledge-graph/), for AI and analytics tools, and as DOT source.

See [Publishing](/docs/publishing/).

## Limits

- The first row of the file is always read as the column names. A file with no heading row needs one added.
- A CSV or TSV file of more than about 5 million cells is refused with a message that says what to do. See [A file that is too big](/docs/sql/#a-file-that-is-too-big).
- Graph Modeler is free for personal, educational, research and other non-commercial use. For work, see [Pricing](/pricing/).

## Next

- Draw a new month's graph: replace the CSV file with the new one under the same name, and press **Run SQL**. The mappings stay the same.
- Choose which rows to draw, or sort or limit them, under **More options** on [the Mappings tab](/docs/mappings/#more-options).
- Group rows into boxes with [clusters](/docs/sql-extensions/clusters/).
