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
    - title: "Private by design"
      text: "No telemetry. Your projects are never uploaded."
    - title: "Graphviz included"
      text: "SVG out of the box. Install full Graphviz for PNG, PDF, and other output formats."
    - title: "Signed installers"
      text: "Windows signed, Mac notarized, checksums signed with GPG."
    - title: "Plain files"
      text: "Models saved as readable JSON projects you can version and compare."
  steps:
    heading: "From the data you have to a graph you can share"
    intro: "Build your model in three steps."
    columns:
      - title: "Bring in data"
        items:
          - title: "Type or paste"
            text: "Enter data directly into the grid or paste it from a spreadsheet."
            link: "/docs/data/"
          - title: "Or map columns"
            text: "Excel, LibreOffice, CSV, Access or SQLite. Graph Modeler writes the SQL for you."
            link: "/docs/mappings/"
          - title: "Or write SQL"
            text: "Chain queries that build and publish every view in one run."
            link: "/docs/sql/"
      - title: "Shape your graph"
        items:
          - title: "Style Designer"
            text: "Design node, edge and cluster styles with a live preview."
            link: "/docs/designer/"
          - title: "Styles carry meaning"
            text: "Descriptions and properties travel into the knowledge graph."
            link: "/docs/styles/"
          - title: "Choose your layout"
            text: "Switch Graphviz layouts at the push of a button."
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
            text: "Graphviz source you can use elsewhere."
            link: "/docs/dot/"
  ask:
    heading: "Ask your graph a question"
    intro: "A diagram shows what connects to what. The Knowledge Graph adds what those connections mean, giving an AI tool the facts it needs to answer questions."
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
        answer: "The file can't answer either question. It has no information about step-free access, lifts, accessibility or ticket prices."
        basis: "Not in the file: step-free access, ticket prices"
    note: "Shortened replies from Claude. Graph Modeler creates the Knowledge Graph file; you give it to an AI tool of your choice, along with your prompt."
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
    intro: "Every feature is included. No time-limited trial or locked features."
    free:
      title: "Personal and non-commercial use"
      price: "Free"
      text: "Personal projects, education, research, and other non-commercial use. No time limit."
      button: "Download"
      link: "/download/"
    paid:
      title: "Commercial use"
      price: "US$99"
      per: "one-time, per person"
      text: "For businesses, organizations, consultants, contractors, client projects and other commercial use. No subscription. Use it on your own computers. 30-day refund."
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
  intro="Choose columns, run SQL, pick shapes and colors, and add the facts for the Knowledge Graph. Three and a half minutes, no sound."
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
