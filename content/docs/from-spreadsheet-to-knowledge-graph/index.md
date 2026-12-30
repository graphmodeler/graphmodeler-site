---
title: "Generate a JSON Knowledge Graph from a spreadsheet"
description: "Turn the rows of a spreadsheet into a JSON Knowledge Graph of nodes, edges, styles and properties that programs and AI tools can read. Graph Modeler writes the file."
---

# Generate a JSON Knowledge Graph from a spreadsheet

A diagram shows a graph to a person. A **Knowledge Graph** states the same graph in words and values, in a JSON file that a program, a script or an AI tool can read: the
nodes, the edges, what kind of thing each one is, and facts about them such as the team that owns an application or how critical it is.

Graph Modeler makes that file from the rows of a spreadsheet. You choose columns, and the nodes, the edges and the facts come out of them. This page takes about ten minutes.
It uses a small workbook of applications and what they depend on, which you can <a href="/examples/spreadsheet-to-knowledge-graph/applications.xlsx" download>download</a>.
The applications are made up.

## The workbook

Two sheets. `Applications` has one row for each application:

| Application | Team | Criticality | Kind |
| --- | --- | --- | --- |
| Web app | Frontend | 2 | Service |
| API | Platform | 3 | Service |
| Auth | Platform | 3 | Service |
| Database | Data | 3 | Store |
| Cache | Platform | 1 | Store |
| Worker | Platform | 2 | Service |

`Dependencies` has one row for each connection:

| From | To |
| --- | --- |
| Web app | API |
| API | Auth |
| API | Database |
| API | Cache |
| Auth | Database |
| Worker | Database |

- **Application** names the nodes, and **Kind** says what kind of thing each one is.
- **Team** and **Criticality** are facts. They will travel with each node as its **properties**.
- **From** and **To** are the two ends of each edge.

## Make the rows

1. Open Graph Modeler and press **Save as** in the left pane. Save the project in the folder that holds the workbook, so that the workbook is remembered by its name alone. Go to the **Mappings** tab, choose **Choose a file...**, pick the workbook, choose the `Applications` sheet, and press **OK**.
2. Choose **Node**. Set **Item** to `Application` and **Style name** to `Kind`.
3. Open **More options**, then **Properties**. Add a line with the name `team` and the column `Team`, and another with the name `criticality` and the column `Criticality`.
   A column of numbers is written as a number, and a column of text as text.
4. Press **Save**. If the program lists styles that do not exist yet, `Service` and `Store`, press **Add them and save**.
5. Press **Edge**. Press **Change...** and choose the `Dependencies` sheet. Set **Item** to `From` and **Related item** to `To`. Press **Save**.
6. Press **Run SQL** in the left pane. The rows appear on the **Data** tab, and the diagram is drawn.

<img class="shot shot-light" src="/shots/kg-mappings-light.png" alt="The Mappings tab with the node mapping for the applications open: Item and Label are Application, Style name is Kind, and two properties are set">
<img class="shot shot-dark" src="/shots/kg-mappings-dark.png" alt="The Mappings tab in the dark theme">

See [The Mappings tab](/docs/mappings/) for the fields of a mapping, including [Properties](/docs/mappings/#properties).

## Say what the kinds mean

A Knowledge Graph is worth more when it says what each kind of thing is. A style carries a description.

1. Open the **Styles** tab. Click the **Format** cell of `Service` and press the pencil, which opens the style in the [Designer](/docs/designer/#description-and-properties).
2. Type a **Description**, such as `An application that does work for other applications or for people`, and press **Save to styles**.
3. Do the same for `Store`, such as `A database or a cache that holds data for the applications`.

The description goes into the file with the style, once, and not on every node of that kind. See [Getting started](/docs/getting-started/#_4-say-what-they-mean).

## Read the Knowledge Graph

Open the **Knowledge Graph** tab. The file is made by the program, so Graphviz is not needed. The viewer shows the JSON as text or as a tree you can open and close, and a line at the bottom shows
how many characters, tokens, nodes and edges it holds.

<img class="shot shot-light" src="/shots/kg-viewer-light.png" alt="The Knowledge Graph tab showing the JSON text: the format, the version, the styles, and the first node with its properties">
<img class="shot shot-dark" src="/shots/kg-viewer-dark.png" alt="The Knowledge Graph tab in the dark theme">

Here is the file for this workbook, shortened to the styles, one node and one edge:

```json
{
  "format": "RV-KGF",
  "version": "1.1",
  "directed": true,
  "source_workbook": "applications.json",
  "view": "All Styles",
  "export_datetime": "2026-12-18T15:38:46",
  "styles": {
    "Service": {
      "description": "An application that does work for other applications or for people",
      "type": "node"
    },
    "Store": {
      "description": "A database or a cache that holds data for the applications",
      "type": "node"
    },
    "edge": {
      "type": "edge"
    }
  },
  "nodes": [
    {
      "id": "API",
      "style": "Service",
      "label": {
        "value": "API",
        "type": "text"
      },
      "properties": {
        "team": "Platform",
        "criticality": 3
      }
    }
  ],
  "edges": [
    {
      "id": "Web app->API",
      "source": "Web app",
      "target": "API",
      "style": "edge"
    }
  ]
}
```

- `criticality` is a number, and `team` is text, so a program can add up and compare the numbers.
- The file has a `format` and a `version` at the top. It follows RV-KGF, which is published with its schema at [github.com/jjlong150/rv-kgf](https://github.com/jjlong150/rv-kgf), so a program can rely on a written definition.
- The file also names where it came from, and when it was made.

## Save it

Turn on the second **Write** button in the left pane, the one with the three joined dots, and press **Publish**. The file is a `.json` file beside the others.
Or use **Copy** or **Save as a file** on the Knowledge Graph tab. The **Knowledge Graph layout** setting chooses a compact file or an indented one, and the compact one is the smallest.
To make the file smaller still, the tab's [Include](/docs/knowledge-graph/#leaving-labels-and-tooltips-out) button leaves out labels or tooltips the reader does not need, and shows what each costs in tokens.

## Give it to an AI tool

Paste the file into a chat and ask a question that the picture would only answer by looking: *Which applications depend on the Database?*, *Which Platform team applications have a criticality of 3?* The
file states each fact in words and values, so the answer comes from the data and not from a guess at a picture. The count of tokens at the bottom of the tab tells you whether it will fit in a request.

## Limits

- Properties are facts you choose. Graph Modeler does not guess them, and a column that you do not map is not in the file.
- Graph Modeler is free for personal, educational, research and other non-commercial use. For work, see [Pricing](/pricing/).

## Next

- Read more about every part of the file: [The Knowledge Graph tab](/docs/knowledge-graph/).
- See a larger one in an example: [Application landscape from LeanIX](/examples/application-landscape-from-leanix/).
- Start from a different source: [Graph from a CSV file](/docs/from-csv/), [Graph from an Excel sheet](/docs/from-spreadsheet/) or [Graph from a SQLite database](/docs/from-sqlite/).
