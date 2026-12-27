---
# A DRAFT: it is left out of the finished site until this line says false (or is removed). Look at it with `npm run dev`.
draft: false
title: "London Underground: a diagram for every line"
tagline: "One dataset, a diagram for each subway line."
description: "A model of the London Underground drawn as a diagram for each line, or for several lines together, from one workbook, with its Knowledge Graph."
thumbnail: /examples/london-underground-views/thumbnail.webp
order: 2
facts:
  - "17 views"
  - "377 stations"
  - "503 connections"
  - "dot layout, left to right"
---

# London Underground: a diagram for every line

<ExampleFacts />

This is a model of the **London Underground**, with the DLR, the Elizabeth line and London Trams: 377 stations and 503 connections on 14 lines. The stations are grouped by postcode area, local authority and ward. Every line has its own color, and every station has a shape for its role. The same workbook draws a single line, several lines together, or the whole map.

<ExampleDiagram image="/examples/london-underground-views/jubilee.svg" interactive="/examples/london-underground-views/jubilee-interactive.svg" alt="The Jubilee line from Stanmore to Stratford: circles for interchanges, rounded boxes for the other stations, inside boxes for the postcode area, the local authority and the ward" caption="The Jubilee view. It opens in a new tab, where it can be zoomed and hovered." />

<ExampleDiagram image="/examples/london-underground-views/central-and-dlr.svg" interactive="/examples/london-underground-views/central-and-dlr-interactive.svg" alt="The Central line in red and the Docklands Light Railway in teal, drawn together, with the interchanges between them" caption="The Central line and the DLR together, in a view of their own." />

<ExampleDiagram image="/examples/london-underground-views/london-underground-all.svg" interactive="/examples/london-underground-views/london-underground-all-interactive.svg" alt="All 14 lines drawn together, with every station inside boxes for its postcode area, local authority and ward" caption="The whole map, with every station and line." />

## What the shapes mean

| Shape | Station role |
| --- | --- |
| Double circle | **Major Interchange**: connects four or more rail services |
| Circle | **Interchange**: connects different lines or rail services |
| Orange diamond | **Junction**: one line splits into branches |
| Dark box | **Terminus**: the end of a line or branch |
| Blue box | **Shared Line Station**: several lines on the same route |
| White box | **Intermediate Station**: an ordinary stop on one line |

Each station has one role, the first that applies in this order. An arrow on a connection means that trains run one way only.

## Three ways to build it

The download holds three projects that read the same workbook and make the same stations, connections, tooltips and properties, so the approaches can be compared.

| Project | How a line is chosen | How it is built | Needs |
| --- | --- | --- | --- |
| `london-underground-using-views.json` | From the views in the left pane | SQL written by hand | 1.1.0 or later |
| `london-underground-using-query-parameters.json` | From a list in the left pane: one line, several lines or (All) | [Mappings](/docs/mappings/) | 1.10.0 or later |
| `london-underground-using-clicks.json` | By clicking a line in a legend on the diagram | [Mappings](/docs/mappings/) | 1.10.0 or later |

## Where the data comes from

The original lists were compiled by hand from publicly available information on 25 November 2024. On 24 December 2026 they were checked and extended with data from Transport for London, the Office for National Statistics and the other sources below. The data may no longer be current, so check the sources for the most up-to-date information. The sites are not affiliated with this example and do not endorse it.

| Source | Topic |
| --- | --- |
| Transport for London (TfL) | [Stations, stops &amp; piers](https://tfl.gov.uk/travel-information/stations-stops-and-piers/) |
| Transport for London (TfL) | [Tube map](https://content.tfl.gov.uk/standard-tube-map.pdf) |
| Transport for London (TfL) | [Routes, station names, coordinates, fare zones and timetables](https://api.tfl.gov.uk/) |
| Transport for London (TfL) | [Official line colors](https://content.tfl.gov.uk/tfl-colour-standard.pdf) |
| Transport for London (TfL) | [Walking links between stations](https://foi.tfl.gov.uk/FOI-2034-2223/Appendices.pdf) |
| Office for National Statistics | [Ward and local authority boundaries](https://geoportal.statistics.gov.uk/) |
| postcodes.io | [Postcode checks](https://postcodes.io/) |
| Mapping London | [The Tube Map](https://mappinglondon.co.uk/2015/the-tube-map/) |
| dannycox.me.uk | [Stations by line](https://tubephotos.dannycox.me.uk/stationsbyline.html) |
| dannycox.me.uk | [Station List](https://tubephotos.dannycox.me.uk/alphabeticalStationList.html) |
| doogal.co.uk | [London Stations](https://www.doogal.co.uk/london_stations/) |
| doogal.co.uk | [UK Postcodes](https://www.doogal.co.uk/UKPostcodes/) |
| Wikipedia | [List of London Underground stations](https://en.wikipedia.org/wiki/List_of_London_Underground_stations) |
| Wikipedia | [London Underground](https://en.wikipedia.org/wiki/London_Underground) |
| Wikipedia | [Elizabeth line](https://en.wikipedia.org/wiki/Elizabeth_line) |
| Wikipedia | [Docklands Light Railway](https://en.wikipedia.org/wiki/Docklands_Light_Railway) |
| Wikipedia | [List of Docklands Light Railway stations](https://en.wikipedia.org/wiki/List_of_Docklands_Light_Railway_stations) |
| Wikipedia | [Tramlink](https://en.wikipedia.org/wiki/Tramlink) |

Powered by TfL Open Data. Source: Office for National Statistics licensed under the [Open Government Licence v.3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Contains OS data © Crown copyright and database right 2026. Contains Royal Mail data © Royal Mail copyright and database right 2026. Some facts are from Wikipedia, available under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Key aspects

- **Views.** A view is a named set of styles that are switched on. Every line has a style, so the Jubilee view switches on the Jubilee line's style and leaves out the rest, and Central and DLR switches on two. See [Styles](/docs/styles/).

  <img class="shot shot-light" src="/shots/styles-views-light.png" alt="The Styles tab: a row for each tube line, with a picture of its colored line, and a column for each view with a tick where the view uses that line">
  <img class="shot shot-dark" src="/shots/styles-views-dark.png" alt="The Styles tab in the dark theme: a row for each tube line, with a picture of its colored line, and a column for each view with a tick where the view uses that line">

  *The Styles tab: each style is a row and each view is a column. The ticks form a diagonal, because each line's view uses that line.*
- **Choose the lines from a list.** In the query parameters project, the `{tubelines}` placeholder points to a list of the tube lines read from the workbook, and the [left pane](/docs/left-pane/#a-box-that-has-a-list) shows it as a list where one line, several lines or (All) can be ticked. The choice is written as a comma list such as `DLR,Bakerloo`, which the edge mappings read with "is one of". See [Choose from a list](/docs/placeholders/#choose-from-a-list).
- **Click a line in the legend.** In the clicks project, the diagram has a legend with a node for each line. Clicking one runs the script again and draws that line, and the chosen line gets a double border. See [Let a click choose the value](/docs/placeholders/#let-a-click-choose-the-value).
- **A title for every view.** In the views project, the `{view}` placeholder puts the name of the view being drawn on each diagram. See [Placeholders](/docs/placeholders/#the-view-and-the-project).
- **Clusters.** The stations are grouped by postcode area, local authority and ward, in boxes inside boxes. See [Group rows into clusters](/docs/sql-extensions/clusters/).
- **Built up in steps.** Three SQL queries make the full model of the views project: one for the connections, one for the stations and one for the title. The script also holds simpler versions of them, tagged Filter 1 to Filter 7, which build the model up from bare connections to the finished diagram. See [The SQL tab](/docs/sql/).
- **One-way track.** The mapping projects use one edge mapping for two-way track and one for one-way track, which adds the arrow.
- **Tooltips.** Informative tooltips make a graph easier to explore. The tooltip of Hounslow Central reads:

  ```text
  Hounslow Central Intermediate Station

  Hounslow Central
  Hounslow
  Twickenham
  TW3 1JG

  Latitude: 51.471295
  Longitude: -0.366578
  ```

  - **Stations** show their name and role, then the ward, local authority, postcode area, postcode, latitude and longitude.
  - **Connections** show the line, the two stations, the distance and the run time, such as `Jubilee: Canary Wharf to North Greenwich, 1.6 (km), 2 (min)`.
  - **Clusters** show the name of the area.

  Rest the pointer on a station, connection or area on the **Diagram** tab to read its tooltip. They are in the published file too: choose `svg` as the **Format** under [Settings](/docs/settings/#publishing) before pressing **Publish** in the left pane, and open the file in a browser.

  > [!NOTE] Why tooltips matter
  > Large network diagrams can be visually dense, especially when many lines and stations overlap. Tooltips provide a lightweight way to surface key details without cluttering the map. They let you explore stations, connections and areas directly in the SVG, giving you context on demand while keeping the diagram clean and readable.

## Knowledge Graph

The Jubilee view as a Knowledge Graph: 27 stations, 40 clusters (the postcode areas, local authorities and wards) and 26 connections, about 21,500 characters written compactly, or an estimated 5,800 tokens. The file lists every style with its meaning, each station with its
facts, such as its lines, fare zone and yearly passengers, and each connection with its distance and run time. So a program can answer what the picture only shows, such as which stations on the line are interchanges (15, four of them major).

<ExampleKnowledgeViewer light="/examples/london-underground-views/jubilee-knowledge-graph-viewer-light.html" dark="/examples/london-underground-views/jubilee-knowledge-graph-viewer-dark.html" title="The Knowledge Graph of the Jubilee view, in the viewer of Graph Modeler" :height="560" />

The download has a Knowledge Graph for every view, a guide with 15 prompts to try with an AI tool, and the full replies Claude gave when the prompts were tested. See [The Knowledge Graph tab](/docs/knowledge-graph/).

## Download

<ExampleDownload file="/examples/london-underground-views/london-underground-example.zip" size="420 KB">
Three projects (a view for each line, lines chosen from a list, and lines chosen by a click), the workbook, a Knowledge Graph for each of the 17 views, and a guide to AI prompts with test answers.
</ExampleDownload>

If you use Graph Modeler for client work, a [commercial license](/pricing/) is needed; for learning and your own projects it is free.
