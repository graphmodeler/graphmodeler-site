---
description: "Save a copy of a project for someone else, and choose what to give away: everything, the model without its results, or only the graph."
---

# Save a copy for sharing

**Save** keeps everything and asks nothing, because it is for your own work. **Save a copy for sharing** is for the other case: you want to
give a project to someone, and you want to choose what goes with it.

::: info Your project is not changed
It makes a separate file, and it never changes the project you have open or the file that project is saved in.
:::

| Where | The command |
| --- | --- |
| The [left pane](/docs/left-pane/) | The button beside **Save as**. |
| The **File** menu | **Save a copy for sharing**. |
| [Simple mode](/docs/simple-mode/) | Not there: it has nothing of its own to share. |

<img class="shot shot-light" src="/shots/sharing-light.png" alt="The window that saves a copy for sharing, with its three choices and a list of what the copy holds">
<img class="shot shot-dark" src="/shots/sharing-dark.png" alt="The window that saves a copy for sharing, in the dark theme">

## What a project file holds

A project file does not hold your spreadsheet. It holds the **rows of the graph**, the **styles**, the **settings**, and the **SQL** of the
script with the **data source** setting, which is the name of the file and its folder. It also holds the [lists](/docs/mappings/#lists) that give a placeholder its choices.

So a project that has been run already carries its graph without the spreadsheet.

::: info A project with a list is opened by the newer program only
A project that has a list is written in a newer form of the file, and an older Graph Modeler refuses to open it, so that it cannot lose the list. A project with no lists opens in every version.
:::

::: warning What can still give something away
What the graph says, in its labels, tooltips and properties, and what the SQL says: the names of sheets and columns, your filters, and the
name and path of the data file.
:::

## The three choices

| Choice | What the copy holds | What the person can do |
| --- | --- | --- |
| **Everything** | The model and the results of the last run. | See the graph, and run the model if they have the data file. |
| **The model only** | The model, without the results. | Choose their own data file and press Run. |
| **The graph only** | The graph, without the SQL, the filters or the data source. | See the graph, but not how it was made. |

- Leaving out both the results and the SQL would make an empty file, so it is not offered.
- A project with no SQL has nothing to leave out, so the window does not ask: the copy is the same as the project.

### The list of what the copy holds

A list under the choices shows what the copy will hold, and changes as you choose: the graph, with its number of rows; the styles; the
settings; the SQL, with its number of lines; and the data source. Anything that is left out is struck through.

::: tip Read the two notes before you send the file
They say what travels: the graph shows what its labels, tooltips and properties say, and the SQL names the data file, its columns and your filters.
:::

## Open in Simple mode

For **Everything** and **The model only**, a box asks whether the copy **opens in Simple mode**. That is for people who only run the model;
Full mode is one click away in the [title bar](/docs/title-bar/).

- The box starts as the project already asks.
- A copy of **The graph only** always opens in Simple mode, because a graph with no SQL is only to be looked at.
- The request is kept in the file, in its settings. Pressing the switch in the window never changes it.

## The check before sharing

When the SQL travels in a copy that asks for Simple mode, the program looks through the script before it asks where to save. In Simple mode
a person chooses their own data file and presses Run, so some lines would not behave as they expect.

It lists them, each with its row on the SQL tab:

| Line | Why it is listed |
| --- | --- |
| A file with a folder, such as `data\sales.csv` | The folder a person chooses does not apply to it. |
| A full path, such as `C:\data\sales.csv` | It is found only on your computer. |
| A `SET DATA FILE` line | The lines after it read its file, whatever file the person chooses. |
| A [list](/docs/mappings/#lists) that reads a file with a folder or a full path | A person who chooses a file does not change it. These are listed under their own heading, with the lists' names. |

<img class="shot shot-light" src="/shots/sharing-check-light.png" alt="The check before sharing, listing a line with a folder and a line with a full path">
<img class="shot shot-dark" src="/shots/sharing-check-dark.png" alt="The check before sharing, in the dark theme">

The window asks **Are you sure this is what you want?**

| Button | Action |
| --- | --- |
| **Go back** | Returns to the choices and saves nothing. |
| **Save the copy anyway** | Goes on. |

- A model with nothing to list is not checked.
- Names with no folder, such as `sales.csv`, are never listed: they follow the folder the person chooses.

## Saving

**Save a copy...** asks for a file name, and suggests the name of the project with an ending that tells the copies apart:

| Choice | Ending |
| --- | --- |
| **The model only** | **- model only** |
| **The graph only** | **- graph only** |
| **Everything** | **- copy** |

When it is saved, the pane says so under the buttons. Your project is as it was.

## What the person who opens it sees

| The copy | Opens with |
| --- | --- |
| **Everything**, asking for Simple mode | Its graph drawn and the Run section ready. |
| **The model only** | An empty diagram. They choose their data file and press Run. |
| **The graph only** | Its graph, with no Run section, because there is nothing to run. |

A copy that does not ask for Simple mode opens in Full mode, as any project does.

::: tip For someone without Graph Modeler
To share a picture with someone who does not have Graph Modeler, use [Publish](/docs/publishing/).
:::

## A project from someone else

A project can name files on a network server, written `\\server\share\...`: as its data folder, as a data file, or as a picture that a style
shows. On Windows, connecting to a server can send it your Windows sign-in, so before it connects Graph Modeler asks **This project reads
from the server**, with the server's name. Allow it only if you know that server.

| Button | What happens |
| --- | --- |
| **Allow** | The app connects, and does not ask about that server again on this computer. |
| **Cancel** | The app does not connect. The data and pictures there are not read, a diagram that needs one of them is not drawn, and a message says **Not allowed to read from the server**. The app asks again after a project is next opened. |

There is no question for:

- the server your project file is on,
- a file or folder that you chose yourself with one of the app's buttons,
- a mapped drive, such as `Z:`.

To be asked again about a server you allowed, close the app and delete `network-servers.json` in the app's data folder. The **Data folder**
line of the support information on the [About](/docs/about/) page shows where that is.
