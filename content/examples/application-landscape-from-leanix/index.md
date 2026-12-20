---
# A DRAFT: it is left out of the finished site until this line says false (or is removed). Look at it with `npm run dev`.
draft: false
title: "Application landscape from a LeanIX-style export"
tagline: "Recursive queries walk the interfaces; boxes show the capabilities."
description: "An application landscape centered on one application, drawn from a LeanIX-style spreadsheet with a recursive WITH query: the applications upstream and downstream, the data objects on their interfaces, and boxes for the business capabilities, with its Knowledge Graph."
thumbnail: /examples/application-landscape-from-leanix/thumbnail.webp
order: 6
facts:
  - "10 applications, 10 data objects, 20 edges"
  - "16 boxes in two levels"
  - "dot layout, left to right"
  - "made-up data"
---

# Application landscape from a LeanIX-style export

<ExampleFacts />

<!--
NOTE FOR THE AUTHOR: the numbers were checked in the Knowledge Graph of the download (Okta Identity Cloud, 2 levels up and 2 down, data objects shown): 36 nodes (10 applications, 10 data objects and 16 boxes: 6 capability groups and 10 capabilities), 20 edges,
14,837 characters compact (about 4,000 tokens), 6 data objects in style "Data Object Restricted". It needs Graph Modeler 1.10.0 or later.
-->

This is an application landscape centered on one application: the applications that send data to it, the applications that receive data from it, and, for each interface, the data object it carries. Each application sits in a box for the business capability it supports, inside a box for the group of that capability. It is drawn from a spreadsheet laid out like a LeanIX export, with a sheet each for the interfaces, applications, data objects and business capabilities, and any application in the spreadsheet could be the center. The data is made up.

<ExampleDiagram image="/examples/application-landscape-from-leanix/diagram.svg" interactive="/examples/application-landscape-from-leanix/diagram-interactive.svg" alt="An application landscape for Okta Identity Cloud: upstream and downstream applications joined through data objects, each application in a box for its business capability inside a box for the capability group" />

## Key aspects

- **Recursive queries.** One `WITH RECURSIVE` statement starts from the chosen application and follows the provider and consumer columns of the interface sheet, up and down, to levels that are set. An interface that runs both ways counts in both directions, and a loop between applications does not make it run on. See [Walk a tree](/docs/sql-extensions/tree-query/).
- **Placeholders choose the center, from lists.** The application, the levels up and down, and whether the data objects are drawn are four placeholders at the top of the SQL tab. In the [left pane](/docs/left-pane/) each one is a list to pick from: the applications are read from the Application sheet of the workbook, and the levels and TRUE or FALSE are typed lists. Choose, press **Run SQL**, and the picture is another application's. The lists are in the Lists section of the Mappings tab. See [Placeholders](/docs/placeholders/) and [The Mappings tab](/docs/mappings/).
- **Click to move around.** On the Diagram tab, click an application and the landscape is drawn again from it, with **Back** and **Forward** to retrace your steps. The application placeholder is marked with a `-- @click` line for the styles of the applications, so a click on a data object does nothing. See [Clicking a node](/docs/diagram/#clicking-a-node).
- **The SQL names the style; it does not draw it.** Each row's Style Name is built from its columns, such as `Upstream Application Phase Out` or `Data Object Restricted`, and the colors, borders and shapes belong to those styles in the Styles tab and the Designer. Changing the look never means changing the SQL. See [The Styles tab](/docs/styles/) and [The Designer tab](/docs/designer/).
- **Boxes from columns.** Two cluster columns put each application in the box of its capability, inside the box of its capability group, with no extra rows to write. See [Group rows into clusters](/docs/sql-extensions/clusters/).
- **A title from a mapping.** The title above the diagram is a graph mapping that uses the same placeholders. See [The Mappings tab](/docs/mappings/).

```sql
SELECT a.[Name] AS [Item],
       apps.role & ' ' & a.[LifecyclePhase] AS [Style Name],
       c.[ParentCapabilityL1] AS [Cluster1],
       c.[Name] AS [Cluster2]
FROM apps
JOIN [Application$] a ON a.[Name] = apps.app
LEFT JOIN [BusinessCapability$] c ON c.[Name] = a.[BusinessCapability]
```

*The part of the statement that makes the applications, shortened to four columns. `apps` is the list of applications the walk reached, each with its role: selected, upstream, downstream, or both. The statement in the download makes the interfaces, the data objects and the labels too.*

## Knowledge Graph

The landscape as a Knowledge Graph: 36 nodes (10 applications, 10 data objects and 16 boxes) and 20 edges, about 14,800 characters written compactly, or an estimated 4,000 tokens, small enough to read in full. The style names travel with it, so a program can ask a question the picture only shows by color: six of the ten data objects are `Data Object Restricted`.

<ExampleKnowledgeViewer light="/examples/application-landscape-from-leanix/knowledge-graph-viewer-light.html" dark="/examples/application-landscape-from-leanix/knowledge-graph-viewer-dark.html" title="The Knowledge Graph of the application landscape, in the viewer of Graph Modeler" :height="560" />

See [The Knowledge Graph tab](/docs/knowledge-graph/).

## Download

<ExampleDownload file="/examples/application-landscape-from-leanix/leanix-example.zip" size="51 KB">
The project, the spreadsheet, the diagram and the Knowledge Graph.
</ExampleDownload>

The project needs Graph Modeler 1.10.0 or later, because its placeholders pick from lists.

All of the data is synthetic and AI-generated, not copied from any customer system or sample file, and free to use, change and share. Its columns follow the publicly documented SAP LeanIX meta model. The product and vendor names in it, such as SAP, LeanIX, Salesforce and Snowflake, are trademarks of their owners and appear only as illustrative values.

If you use Graph Modeler for client work, a [commercial license](/pricing/) is needed; for learning and your own projects it is free.
