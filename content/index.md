---
layout: home
pageClass: gm-home
markdownStyles: false
title: Graph Modeler™ – model graphs in a grid, draw them with Graphviz
titleTemplate: false
description: "Desktop software for Windows, macOS and Linux that turns a spreadsheet, CSV file or database into Graphviz diagrams and JSON knowledge graphs. Free for personal use; US$99 once for commercial use."

# The words of the home page. The sections are the Home… components of the theme.
home:
  hero:
    eyebrow: "Graph Modeler™ · desktop software"
    first: "Rows in."
    second: "Graphs out."
    lead: "Turn a spreadsheet, CSV file or SQL query into a Graphviz diagram and a portable JSON knowledge graph, on your own computer."
    download:
      text: "Download"
      link: "/download/"
    start:
      text: "Get started"
      link: "/docs/getting-started/"
    free:
      title: "Free"
      text: "Personal, study, research and other non-commercial use"
    paid:
      title: "US$99, once"
      text: "Commercial use, per person."
      linkText: "Pricing"
      link: "/pricing/"
    open: "No account or subscription. All features included."
    version: "Version"
    news:
      text: "What's new"
      link: "/docs/changelog/"
    columns:
      item: "Item"
      label: "Label"
      related: "Related Item"
      style: "Style Name"
    drawn: "drawn by Graphviz"
    published: "and published as data"
    alt: "The diagram of those rows: an order is received, checked, picked, packed and shipped"
  facts:
    - title: "Local first"
      text: "No telemetry. Your projects are not uploaded."
    - title: "Graphviz included"
      text: "SVG out of the box. Add an installed Graphviz for PNG and PDF."
    - title: "Signed installers"
      text: "Windows signed, Mac notarized, checksums signed with GPG."
    - title: "Plain files"
      text: "Readable JSON projects you can version and compare."
  steps:
    heading: "From the data you have to a graph you can share"
    intro: "Build your model in three steps."
    columns:
      - title: "Bring in data"
        items:
          - title: "Type or paste"
            text: "A grid with Excel paste, fill down and undo."
            link: "/docs/data/"
          - title: "Map columns"
            text: "Excel, LibreOffice, CSV, Access or SQLite. The SQL is written for you."
            link: "/docs/mappings/"
          - title: "Or write SQL"
            text: "Chain queries that build and publish every view in one run."
            link: "/docs/sql/"
      - title: "Shape your graph"
        items:
          - title: "Style Designer"
            text: "Node, edge and cluster styles with a live preview."
            link: "/docs/designer/"
          - title: "Styles carry meaning"
            text: "Descriptions and properties travel into the knowledge graph."
            link: "/docs/styles/"
          - title: "Every layout engine"
            text: "Switch layouts at the push of a button."
            link: "/docs/diagram/"
      - title: "Share your work"
        items:
          - title: "Diagrams"
            text: "SVG, PNG, PDF and more; one view or many."
            link: "/docs/publishing/"
          - title: "Knowledge graphs"
            text: "JSON for scripts, analytics and AI tools."
            link: "/docs/knowledge-graph/"
          - title: "DOT"
            text: "The Graphviz source, to use anywhere."
            link: "/docs/dot/"
  ask:
    heading: "Ask your graph a question"
    intro: "A diagram shows what connects to what. The Knowledge Graph also records what it means, so an AI tool you choose can answer from it."
    cards:
      - title: "What if?"
        about: "London Underground, 377 stations"
        question: "If Camden Town closed and no trains could pass through it, which stations would be cut off?"
        answer: "20 stations would be cut off, not counting Camden Town itself. They are all on the Northern line, and they would split into two separate groups."
        basis: "Used: source, target, style, direction"
      - title: "Best route"
        about: "London Underground, 377 stations"
        question: "What is the best route from Brixton to Canary Wharf with only one change, and the fastest with any number?"
        answer: "Best route with one change: 16.5 minutes. Change at Green Park. … Fastest route with any number of changes: 14.5 minutes, with two changes."
        basis: "Running time only. Used: runTimeMin, direction, style"
      - title: "What is missing"
        about: "Jubilee line, 27 stations"
        question: "Which stations have step-free access, and how much is a ticket from Stanmore to Waterloo?"
        answer: "The file can’t answer either question. … No property covers step-free access, lifts or accessibility. … The file has no prices."
        basis: "Not in the file: step-free access, ticket prices"
    note: "Shortened replies from Claude, an AI tool, tested on December 26, 2026. Graph Modeler creates the Knowledge Graph file. You give it to an AI tool of your choice, along with your prompt."
    example:
      text: "The example, with all 15 prompts and replies"
      link: "/examples/london-underground-views/"
    about:
      text: "About the Knowledge Graph"
      link: "/docs/knowledge-graph/"
  examples:
    heading: "Built with it"
    intro: "Each example is a downloadable project you can open and modify."
    all:
      text: "All examples"
      link: "/examples/"
    show:
      - "london-underground-views"
      - "application-landscape-from-leanix"
      - "org-chart-from-a-spreadsheet"
  pricing:
    heading: "Try everything for free. Buy a license for work."
    intro: "Every feature is in the free download, and nothing is ever locked."
    free:
      title: "Personal and research"
      price: "Free"
      text: "Personal projects, study, research, open source, learning and other non-commercial use. No time limit."
      button: "Download"
      link: "/download/"
    paid:
      title: "Commercial"
      price: "US$99"
      per: "one-time, per person"
      text: "For a business or organization, a consultant or contractor, customer projects, or anything that earns money. No subscription, all of your own computers, 30-day refund."
      button: "Buy a commercial license"
      link: "https://buy.polar.sh/polar_cl_0yQbtG7kreOjTmOFLZ2mTd666yliOO4XQ9mvX3wJsD0"
  end:
    heading: "Your next graph is already in a spreadsheet."
    text: "Download Graph Modeler and see where the connections lead."
    button: "Download for Windows, macOS or Linux"
    link: "/download/"
---

<HomeHero />

<HomeFacts />

<HomeSteps />

<div class="gm-tint">

<Explainer
  name="excel-to-diagram"
  heading="From a spreadsheet to the London Tube map"
  intro="Choose columns, run SQL, pick shapes and colors, and add the facts that go into a Knowledge Graph. Three and a half minutes, no sound."
  title="Animated explainer: how the London Tube map is modeled in Graph Modeler"
>

Explore the project, workbook, and diagrams in the [London Underground example](/examples/london-underground-views/).

</Explainer>

</div>

<HomeAsk />

<AppShowcase
  heading="The application"
  intro="Real screens of the program. Click a picture to enlarge it."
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

<HomeExamples />

<HomePricing />

<HomeDownload />
