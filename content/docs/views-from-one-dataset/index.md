---
title: "Publish multiple graph views from one dataset"
description: "Draw an overview, a detail diagram and a single-topic diagram from the same rows. Define views in Graph Modeler, then publish every view as SVG, PNG or PDF with one click."
---

# Publish multiple graph views from one dataset

One set of data often needs several diagrams: an overview for a manager, a detailed one for the team that builds it, and a diagram for each part of the system. Drawing each by hand
means keeping them all in step when the data changes. In Graph Modeler you keep one set of rows and define **views** of it. Each view shows some of the rows, and one click publishes every view as its own file.

The London Underground example is built this way: one dataset of stations and connections, with a diagram for each line, for several lines together, and for the whole map.
Two of its views are below. Both come from the same rows.

<ExampleDiagram image="/examples/london-underground-views/jubilee.svg" interactive="/examples/london-underground-views/jubilee-interactive.svg" alt="The Jubilee line from Stanmore to Stratford, drawn alone" caption="The Jubilee view: one line, from the same rows as every other view. It opens in a new tab, where it can be zoomed and hovered." />

<ExampleDiagram image="/examples/london-underground-views/central-and-dlr.svg" interactive="/examples/london-underground-views/central-and-dlr-interactive.svg" alt="The Central line and the Docklands Light Railway drawn together" caption="The Central line and the DLR, together, in a view of their own." />

## How a view works

A **view** is a named set of styles that are switched on. A style that is off in a view is not used when that view is drawn, and a row that names it is left out. So a view is a choice made
by style, and the styles decide which rows belong:

- Give each group of rows its own **Style name**, such as one style for each line, each department, or each kind of component.
- Make a view for each diagram you want, and switch on the styles that belong in it.

A view that leaves out the styles for the details gives an overview, and one that turns every style on gives the whole picture. You do not copy or edit the data for any of them.

## Make the views

1. Make sure each group of rows names a style: in the **Style Name** column of the Data tab, or from a column of your file when you build the rows with [Mappings](/docs/mappings/) or [SQL](/docs/sql/). Add the styles on the [Styles](/docs/styles/) tab or in the [Designer](/docs/designer/).
2. Open the **Styles** tab. Each style is a row, and each view is a column of yes and no. A new project has one view.
3. In the **Views** buttons on the toolbar, add a view. Type a name in the **Name** box, such as `Overview`, `Detail` or `Jubilee`.
4. In the column of the new view, switch on the styles that belong in it. The thumbs-up button turns every style on, and the thumbs-down button turns every style off.
5. Repeat for each view you want.

<img class="shot shot-light" src="/shots/styles-views-light.png" alt="The Styles tab: a row for each tube line, and a column for each view with a tick where the view uses that line">
<img class="shot shot-dark" src="/shots/styles-views-dark.png" alt="The Styles tab in the dark theme: a row for each tube line, and a column for each view with a tick where the view uses that line">

See [Views on the Styles tab](/docs/styles/#views) for every button.

## Look at one view

When a project has more than one view, a list in the left pane lets you choose which one to see. The view you choose decides which styles are in use, so it changes the diagram, the DOT source, the Knowledge Graph and what **Publish** writes.
See [Style view](/docs/left-pane/#style-view).

## Publish every view

In the left pane, under **Publish**, choose the folder, the file name and what to write: the diagram, the Knowledge Graph, the DOT source, or any mix. Then press **Publish all views**. A set of files is written for every view.

- To publish only one view, choose it in the list and press **Publish**.
- The file name carries the name of the view, so the files tell themselves apart, such as `Graph Jubilee.svg` and `Graph Overview.svg`. The `{view}` part of the **File name template** under [Settings](/docs/settings/) does this. See [Publishing](/docs/publishing/).
- A diagram can show the name of its view as a title, with the `{view}` placeholder. See [Placeholders](/docs/placeholders/#the-view-and-the-project).
- With the Knowledge Graph switched on, each view is written as its own [Knowledge Graph](/docs/knowledge-graph/), so a person and a program can read the same overview.

::: warning Two views, one name
If two views of one publish would get the same file name, nothing is written, and the pane says to put `{view}` or a number in the template.
:::

## Limits

- A view chooses styles, not rows. To split rows that share a style, give them different styles, or use a filter in the query.
- Graph Modeler is free for personal, educational, research and other non-commercial use. For work, see [Pricing](/pricing/).

## Next

- Open the full example: [London Underground: a diagram for every line](/examples/london-underground-views/), with its project and spreadsheet to download.
- Read about the Styles tab: [The Styles tab](/docs/styles/).
- Start from your data: [Graph from a CSV file](/docs/from-csv/), [Graph from an Excel sheet](/docs/from-spreadsheet/) or [Graph from a SQLite database](/docs/from-sqlite/).
