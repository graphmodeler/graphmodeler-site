---
title: "Visualize relationships from an Excel sheet as a graph"
description: "Turn an Excel sheet of people and their managers, or any rows that point at each other, into a graph diagram. Choose the columns in Graph Modeler; no formulas or code."
---

# Visualize relationships from an Excel sheet as a graph

Many Excel sheets hold relationships without saying so: an employee and their manager, a task and what it depends on, a part and the part it goes into.
Each row points at another row. Graph Modeler turns such a sheet into a graph. You say which columns hold the two ends, and Graphviz draws it.
You write no formulas and no code.

This page takes a few minutes. It uses a small sheet of seven people and their managers, which you can <a href="/examples/excel-to-graph/team.xlsx" download>download</a>.
The people are made up.

## The sheet

One row for each person. The first row holds the column names, and the sheet is named `People`.

| Employee | Manager | Department |
| --- | --- | --- |
| Dana Reyes | | Executive |
| Omar Haddad | Dana Reyes | Engineering |
| Mei Tanaka | Dana Reyes | Finance |
| Lucas Meyer | Omar Haddad | Engineering |
| Ravi Kumar | Omar Haddad | Engineering |
| Tom Walsh | Mei Tanaka | Finance |
| Ana Silva | Lucas Meyer | Engineering |

- Every person is a row, so every person is a node. The **Employee** column names them.
- **Manager** says who each person reports to. It is an edge from the manager to the person.
- Dana Reyes has no manager, so the sheet makes a node for Dana and no edge pointing at it. A row with an empty end is skipped when edges are made, and no setting is needed.
- **Department** will give the people a color.

This is the same shape as an Excel list of parts and the assembly each belongs to, tasks and the task before them, or accounts and their parent accounts.
The sheet only has to say, on each row, who or what the row points at.

## Make the graph

1. Open Graph Modeler and go to the **Mappings** tab. Press **+**.
2. Choose **Choose a file...** and pick the workbook. The window lists its sheets with the number of rows of each, and shows the first five rows of the sheet you pick. Choose `People`, and choose **This mapping only**.
3. Choose **Edge** at the top of the tab. Set **Item** to `Manager` and **Related item** to `Employee`. Press **Save**. An arrow goes from each manager to the person who reports to them.
4. Press **Node**. The fields stay, and the name is cleared. Set **Item** to `Employee`. Set **Style name** to `Department`. Press **Save**.
5. If the program lists styles that do not exist yet, `Engineering`, `Executive` and `Finance`, press **Add them and save**. They are added with an empty format, so the program draws them with its default look until you give them one.
6. Go to the **SQL** tab and press **Run SQL**. The rows appear on the **Data** tab, and the graph is drawn.

<img class="shot shot-light" src="/shots/mappings-light.png" alt="The Mappings tab: a list of mappings on the left, and the editor for an edge mapping on the right">
<img class="shot shot-dark" src="/shots/mappings-dark.png" alt="The Mappings tab in the dark theme">

::: tip Why one node mapping is enough here
Everyone in this sheet has a row of their own, managers included. A sheet in which a manager appears only in the **Manager** column, with no row of their own, needs a second node mapping with **Item** set to `Manager`.
See [Edges and the nodes they join](/docs/mappings/#edges-and-the-nodes-they-join).
:::

::: tip Save does not run the script
**Save** only writes the mapping. The graph appears after **Run SQL** on the SQL tab.
:::

## Give the departments a look

The three department styles exist but look alike. To color them:

1. Open the **Styles** tab and click the **Format** cell of `Engineering`. Press the pencil, which opens the style in the [Designer](/docs/designer/).
2. Choose a fill color and press **Save to styles**. Do the same for `Finance` and `Executive`.
3. Go back to the **Diagram** tab. Every person of a department now follows its style, and changing a style changes them all at once.

See [The Styles tab](/docs/styles/).

## Draw it as a top-down chart

Open the **Diagram** tab. The buttons above the picture change the layout engine and the direction. The `dot` layout drawn top to bottom puts managers above the people
who report to them, which is the usual way to read a reporting line. See [The Diagram tab](/docs/diagram/).

## Get the picture out

In the left pane, under **Publish**, choose where the files go and press **Publish**. The diagram can be an SVG, a PNG or a PDF, and the same graph can be
written as a JSON [Knowledge Graph](/docs/knowledge-graph/). See [Publishing](/docs/publishing/).

## When the sheet changes

The graph is made from the file each time you press **Run SQL**. Change the sheet in Excel, save it, and run again. To use a different workbook with the same
columns, choose **The whole project** when you pick the file, and the script stays the same.

## Limits

- The first row of the sheet is read as the column names. A column with no heading is named by its position, such as `F3`.
- Graph Modeler reads the saved file. Close or save the workbook first, so that it has the latest numbers.
- A spreadsheet of more than about 5 million cells is refused with a message that says what to do. See [A file that is too big](/docs/sql/#a-file-that-is-too-big).
- It reads `.xlsx` and `.ods` files. Save a workbook in the old `.xls` format as `.xlsx` first.
- Graph Modeler is free for personal, educational, research and other non-commercial use. For work, see [Pricing](/pricing/).

## Next

- Draw the people of a department inside a box, with [clusters](/docs/sql-extensions/clusters/) or the **Group into clusters** section of [the Mappings tab](/docs/mappings/#group-into-clusters).
- Choose which rows to draw, or sort or limit them, under **More options** on [the Mappings tab](/docs/mappings/#more-options).
- Start from a CSV file instead: [Graph from a CSV file](/docs/from-csv/).
