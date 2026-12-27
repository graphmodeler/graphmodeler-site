---
layout: home
title: Graph Modeler™ – model graphs in a grid, draw them with Graphviz
titleTemplate: false
description: Graph Modeler turns a spreadsheet, CSV file or database into Graphviz diagrams and Knowledge Graphs. A desktop app for Windows, macOS and Linux; free for personal use.

hero:
  name: Graph Modeler™
  text: Rows in. Graphs out.
  tagline: Turn a spreadsheet, CSV file or database into a Graphviz diagram and an open Knowledge Graph. Choose the columns, style what you see, publish.
  image:
    light: /hero-light.svg
    dark: /hero-dark.svg
    alt: Rows of data in a grid become a graph of nodes and edges, and a Knowledge Graph in JSON
  actions:
    - theme: brand
      text: Get started
      link: /docs/getting-started/
    - theme: alt
      text: Download
      link: /download/

features:
  - icon:
      dark: /data-table-dark.svg
      light: /data-table-light.svg
    title: Rows, not boxes
    details: Forget manually drawing boxes and connecting lines.<br/><br/>Build your graph in a spreadsheet-style grid, with Excel paste, fill down, undo, and clear visual cues for nodes, edges, and clusters.
    link: /docs/data/
    linkText: Data
  - icon:
      dark: /palette-dark.svg
      light: /palette-light.svg
    title: Styles you can see
    details: Live-preview node, edge, and cluster styles in the Style Designer. Assign styles to rows and update entire diagrams instantly.<br/><br/>Add descriptions and properties that travel with your knowledge graph.
    link: /docs/designer/
    linkText: Designer
  - icon:
      dark: /share-dark.svg
      light: /share-light.svg
    title: Drawn by Graphviz
    details: Explore your model through every Graphviz layout engine at the push of a button.<br/><br/>Export diagrams as SVG, PNG, PDF, and more. Generate one view or many from the same model.
    link: /docs/diagram/
    linkText: Diagram
  - icon:
      dark: /knowledge-graph-dark.svg
      light: /knowledge-graph-light.svg
    title: Knowledge Graph Output
    details: Publish a JSON Knowledge Graph from the same model, including styles, descriptions, and properties.<br/><br/>View it locally, copy it, or save it for AI and analytics.
    link: /docs/knowledge-graph/
    linkText: Knowledge Graph
  - icon:
      dark: /database-search-dark.svg
      light: /database-search-light.svg
    title: From your own data
    details: Choose the columns of an Excel or LibreOffice workbook, a CSV file, or an Access or SQLite database, and Graph Modeler writes the SQL for you.<br/><br/>Prefer to write it yourself? Chain queries into a pipeline that generates and publishes every view in a single run.
    link: /docs/mappings/
    linkText: Mappings
  - icon:
      dark: /file-dark.svg
      light: /file-light.svg
    title: Plain Files. Any Desktop.
    details: Projects are stored as readable JSON that you can version, compare, and generate.<br/><br/>Runs on <b>Windows</b>, <b>macOS</b>, and <b>Linux</b>, with light and dark themes.<br/><br/>Explore the examples to get started.
    link: /examples/
    linkText: Examples
---

<Explainer
  name="excel-to-diagram"
  heading="From a spreadsheet to a finished graph"
  intro="Watch a plain spreadsheet become the London Tube map, step by step. Choose columns, run SQL, pick shapes and colors, and add the facts that go into a Knowledge Graph. Three and a half minutes, no sound."
  title="Animated explainer: how the London Tube map is modeled in Graph Modeler"
>

Explore the project, workbook, and diagrams in the [London Underground example](/examples/london-underground-views/). 

</Explainer>

<AppShowcase
  heading="What Graph Modeler looks like"
  :tabs="[
    {
      id: 'workspace',
      label: 'Workspace',
      caption: 'This is the complete application window, showing the title bar, left pane, graph data, and diagram workspace.',
      lightSrc: '/shots/full-app-light.png',
      darkSrc: '/shots/full-app-dark.png',
      alt: 'The full application window: Title bar, left pane, and tabs'
    },
    {
      id: 'data',
      label: 'Data',
      caption: 'The Data tab contains rows that define the graph and the styles applied to each item. Data is entered manually or imported via file mappings or SQL.',
      lightSrc: '/shots/home-data-light.png',
      darkSrc: '/shots/home-data-dark.png',
      alt: 'The Data tab: rows of items and the style each uses'
    },
    {
      id: 'diagram',
      label: 'Diagram',
      caption: 'The Diagram tab shows those same rows drawn as a graph, laid out with configurable Graphviz layout, edge routing, and direction options.',
      lightSrc: '/shots/diagram-light.png',
      darkSrc: '/shots/diagram-dark.png',
      alt: 'The Diagram tab: the graph drawn, with buttons for layout, edge routing and direction'
    },
    {
      id: 'kg',
      label: 'Knowledge Graph',
      caption: 'The Knowledge Graph tab shows the graph published as portable RV-KGF JSON with live character, token, line, node, and edge counts.',
      lightSrc: '/shots/knowledge-graph-home-light.png',
      darkSrc: '/shots/knowledge-graph-home-dark.png',
      alt: 'The Knowledge Graph tab: the graph as JSON'
    }
  ]"
/>
