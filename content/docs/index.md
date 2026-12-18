---
title: "Documentation and user guide"
description: "Documentation for Graph Modeler: how rows, styles and views become Graphviz diagrams and Knowledge Graphs, with a page for every tab of the app."
---

# Documentation

Graph Modeler™ turns rows of data into a graph. Three things do the work, and the tabs of the app are laid out around them.

| Part | What it is | Where |
| --- | --- | --- |
| **The rows** | Each row is an item, or a relationship between two items, or a marker that opens or closes a cluster. A row can name a style. | The [Data](/docs/data/) tab |
| **The styles** | How things look, and what they are. A style has a name and a format, a set of Graphviz attributes such as `shape`, `color` and `fontname`. It also has a description and properties, which do not change the drawing but go into the Knowledge Graph. | The Styles tab lists them, and the [Designer](/docs/designer/) builds one from menus |
| **The output** | The rows and the styles together, written as DOT, the text Graphviz reads, and drawn with Graphviz. The same rows can also be published as a Knowledge Graph, a JSON file that states what each node and edge is, for programs and AI tools. | The Diagram, [Knowledge Graph](/docs/knowledge-graph/) and DOT tabs |

One model gives you the picture and the data behind it.

::: info What you need
Graph Modeler runs on its own. To draw pictures it uses Graphviz, which is free: the copy [included with the program](/docs/builtin-graphviz/),
or [one you install](https://graphviz.org/download/). Without one, the tabs that draw say so and offer to look again, and everything else works,
including the Knowledge Graph.
:::

## Start here

- [Getting started](/docs/getting-started/): a first graph, from a blank project to a published file.

## Navigating the app

The window has three parts, and each has its own pages.

| Part | What it holds |
| --- | --- |
| **[The title bar](/docs/title-bar/)** | The strip across the top. Its switches turn on the dark theme and [Simple mode](/docs/simple-mode/), a smaller window for people who only run a finished model. Its **About** button opens [the About page](/docs/about/): the version, the license and the credits. |
| **[The left pane](/docs/left-pane/)** | On every tab: the project buttons, the values a script asks for, undo and redo, the choice of view, Publish, and the messages about what the app found. [Save a copy for sharing](/docs/sharing/) makes a copy of a project for someone else. |
| **The tabs** | In four gray pills, in the order they are in the app. Each pill has a small icon in the color of its group, and the open tab is circled. **Settings** and **SVG** are in the last pill. |

### Data: bringing data in and writing the graph

- [Data](/docs/data/): the rows, what each kind of row means, and how to edit them.
- [Mappings](/docs/mappings/): choosing the columns of a spreadsheet, CSV file or database, and letting Graph Modeler write the SQL.
- [SQL](/docs/sql/): building the rows from spreadsheets, CSV files and databases with queries, and running the script.

### Look: how it looks

- [Designer](/docs/designer/): building a style from menus, and how pictures inside nodes behave.
- [Styles](/docs/styles/): the styles, their previews, and views.

### Output: what comes out

- [Diagram](/docs/diagram/): drawing the graph, and the buttons that change the layout.
- [Knowledge Graph](/docs/knowledge-graph/): the JSON file for programs and AI tools, and its viewer.
- [DOT](/docs/dot/): the text Graphviz is given.

### Configuration: how the project is set up

- [Settings](/docs/settings/): the choices that apply to the whole project.
- [SVG](/docs/svg/): post-processing, and why it is a security matter.

## Topics

### Guides: how to do one thing

- [Graph from a CSV file](/docs/from-csv/): draw a graph from a file of connections without writing code, and publish it.
- [Graph from an Excel sheet](/docs/from-spreadsheet/): turn a sheet of people and their managers, or any rows that point at each other, into a graph.
- [Graph from a SQLite database](/docs/from-sqlite/): join the tables of a database, or run any SQL query, and draw the result as a graph.
- [Diagram from an Access database](/docs/from-access/): join the tables of an Access file with SQL and draw the result, with no Microsoft software installed.
- [Knowledge Graph from a spreadsheet](/docs/from-spreadsheet-to-knowledge-graph/): turn the rows of a workbook into a JSON Knowledge Graph with styles and properties.
- [Style nodes and edges](/docs/style-nodes-and-edges/): choose shapes, colors, fonts and arrowheads from menus with a live preview, and apply the look by style name.
- [Several views from one dataset](/docs/views-from-one-dataset/): an overview, a detail diagram and a diagram for each part, from the same rows, published with one click.

### Scripting: going further with SQL

- [Placeholders](/docs/placeholders/): the words in braces, such as `{label}` and `{rsc}`, that are replaced in labels and in SQL, and how to make your own.
- [SQL extensions](/docs/sql-extensions/): the special columns a `SELECT` can return, for clusters, long labels split into lines, counters, chains of edges, trees, loops and joined values.

### Output and appearance

- [Publishing](/docs/publishing/): how a file name is built from the prefix, the template, the counter and the style, and what Publish will not write over.
- [Units and packing](/docs/units-and-packing/): inches or millimeters for the lengths you type, and how the separate parts of a graph are packed together.
- [Fonts](/docs/fonts/): how the app finds the fonts on your computer, what to do after installing one, and what happens to it in a shared picture.
- [The included Graphviz](/docs/builtin-graphviz/): the copy of Graphviz that comes with the program, so pictures can be drawn with nothing else installed, and what it does not do.

### Using the app

- [Find and replace](/docs/find-and-replace/): one search bar for the Data, Styles, SQL, DOT and Knowledge Graph tabs, and Replace in the tabs where you type.
- [Languages](/docs/languages/): choosing the language of the program, and using a language file of your own.

### Background

- [Coming from the Excel tool](/docs/from-excel/): for people who know Relationship Visualizer, also called Excel to Graphviz.
- [What's new](/docs/changelog/): what each version changed.
