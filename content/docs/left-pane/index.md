---
description: "The left pane holds what belongs to the whole project: opening and saving, the values a script asks for, undo, views, publishing, and the messages about what the app found."
---

# The left pane

The pane on the left stays where it is as you move from tab to tab. It holds what belongs to the whole project: opening and saving it,
the values a script asks for, undo, the choice of view, publishing, and the messages about what the app found.

This page goes through it from the top. [Simple mode](/docs/simple-mode/) shows a smaller version of it.

<img class="shot shot-light" src="/shots/left-pane-light.png" alt="The left pane: project name, buttons, Edit, Style view, and Publish with a list of the files written">
<img class="shot shot-dark" src="/shots/left-pane-dark.png" alt="The left pane in the dark theme">

## Narrowing the pane

On a small screen, or in a window that shares the screen with another, the pane takes room that the tabs need. It can be narrowed to a thin strip.

| Control | Action |
| --- | --- |
| The button at the top right of the pane, with a picture of a panel closing | Narrows the pane to a strip. |
| The same button at the top of the strip, now showing a panel opening | Brings the pane back. |
| **Ctrl+B** (Command+B on a Mac) | Does either. |

The app remembers which way you left the pane, for the next time you start it. The strip is there in Simple mode too, and so is the button.

### What the strip shows

| On the strip | What it means |
| --- | --- |
| New, Open, Save, Save as, Save a copy for sharing, Undo, Redo, Publish and Publish all views | The same buttons as in the pane. [Simple mode](/docs/simple-mode/) has no Undo or Redo. |
| A red dot on **Save** | The project has changes that are not saved. |
| A red number under the buttons | How many problems the data has, or files that could not be opened. Press it to open the whole pane and list them. |
| A number in a gray badge, with the reset icon above it | How many [parameter values](#parameters) differ from the ones in the script, so that a run never depends on a value you cannot see. Press it to open the pane. |

Everything else the pane shows, such as the folder, the file name and the messages, waits for you to open it again.

### The Run button on the strip

The strip has the Run button wherever the pane has one, which is whenever the project has SQL: **Run SQL**, after Undo and Redo, or in
[Simple mode](/docs/simple-mode/) **Run**, after Open.

- It does what the button in the pane does, so a workbook that was revised can be run again with the pane narrow, and the diagram keeps the room.
- Rest the pointer on it and it lists the values it will use, such as `year = 2026`.
- If the run cannot be made, because a data file is not chosen or is not found, or the script cannot run at all, pressing it opens the pane, which shows what is missing.
- In Simple mode the red number also counts the lines of a run that failed.

## The project

The top of the pane has the **Project name**, in a box you can type in. A new project is called Untitled.

::: info The project name is not the file name
The name is kept in the project file, and it is the name of the graph on the first line of the [DOT](/docs/dot/), such as
`digraph "Order fulfillment"`. You can rename the project or the file without the other.
:::

- Press Enter or click away to keep a new name, or press Esc to put the old one back.
- A blank name is not accepted.
- A change of name can be undone like any other change.

A dot beside the words **Project name**, and the red dot on **Save**, mean there are changes that are not saved. Under the box are the file the project was saved in, or
**Not saved yet**, the number of rows that have something in them, and the number of styles.

| Button | What it does | Keys |
| --- | --- | --- |
| **New** | Starts an empty project with the styles every project has. If there are unsaved changes, the app asks before it discards them. | |
| **Open** | Opens a project file. It also opens the exchange files of the [Excel tool](/docs/from-excel/). The arrow beside it lists the projects you opened lately. See [Open Recent](#open-recent). | Ctrl+O |
| **Save** | Writes the project to its file. The first time, and for an exchange file of the Excel tool, it asks for a name. | Ctrl+S |
| **Save as** | Writes the project to a new file. | Ctrl+Shift+S |
| **Save a copy for sharing** | Writes a copy for someone else, and asks what to give away. The project and its file are not changed. See [Save a copy for sharing](/docs/sharing/). | |

On a Mac the keys use Command in place of Ctrl.

::: tip Drop a file to open it
Drag a project file from your file manager and drop it anywhere on the window; the mouse pointer shows that it can be dropped. It opens just as it
would with **Open**, including the question about unsaved changes first.
:::

Only one file at a time can be dropped, and only a file that ends in `.json`. The exchange files of the Excel tool also end in `.json` and open the same way.

### Open Recent

The arrow beside **Open**, in the full pane and in the narrow strip, lists the last ten projects you opened or saved, the newest first. Each shows its file name, with its folder under it, and the whole path when you rest the pointer on it.

<img class="shot shot-light" src="/shots/open-recent-light.png" alt="The list under the arrow beside Open: six projects, each with its folder, one of them struck through with File not found, and Clear Recent at the foot">
<img class="shot shot-dark" src="/shots/open-recent-dark.png" alt="The list of recent projects, in the dark theme">

- Click a project to open it. The program asks the same question about unsaved changes as **Open** does.
- **Clear Recent**, at the foot, empties the list. No project file is touched.
- Each file is looked for when the list opens. A project whose file has been moved or deleted is struck through and softened, says **File not found** in place of its folder, and does not open. It stays until you remove it: right-click it, or press **Delete**, and choose **Remove from list**.
- **File > Open Recent**, the first item of the File menu, shows the same list, with **Clear Recent**. With no projects it says **No recent projects**. Two projects with the same file name show their folders, and one whose file is gone is grayed out, because a menu cannot strike a name through.
- It works in [Simple mode](/docs/simple-mode/) too.

The list is kept on this computer, in the program's data folder, in a file called `recent-projects.json` that holds the paths and nothing else. It is not part of a project and is not shared with it.

### When a file cannot be opened or saved

- The reason is shown under the buttons.
- The project you were working on stays as it is.
- **Save** then asks for a file name, and does not write over the file that could not be read.

A project is a plain JSON file, and **SVG post-processing** starts off each time one is opened.

## Run SQL

Whenever the project has SQL, the pane has the **Run SQL** button, under the project buttons or under the parameters, and says how many rows the run made.
It is the button the [SQL tab](/docs/sql/) has, so a mapping that was just saved can be run from here, without going to another tab.

### When the rows are out of date

A small dot appears on the button, here, on the strip and on the SQL tab. A line above the tab says why, with a **Run SQL** button. That line
is on every tab but Settings and SVG, and not on the About page, so it is there when a mapping is saved.

The rows are out of date when:

- the SQL, or a value typed for it, has changed since the rows were made (adding a style name to a mapping is one); or
- a data file was changed after the run began. It is looked for when you come back to the window, for example from the program that saved the workbook.

Running the script clears it. Changing how things look, such as the format of a style, does not call for a run, so it does not show.

::: info Only runs since the project was opened count
The program only knows about runs made since the project was opened.
:::

## Parameters

When the script of the project has [placeholders](/docs/placeholders/#your-own-placeholders), lines such as `SET PLACEHOLDER year = 2026`, a
**Parameters** section appears with a box for each one. It lets you try a value without leaving the tab you are on.

A project with no placeholders has no such section.

- **The label** of a box is the placeholder's name in braces, such as `{tube line}`, which is what to write in the statements that use it. Hover over it to read the question the placeholder asks, which is its comment in the script.
- **The box** starts with the value the script gives. Type another and press **Enter**, or press the **Run SQL** button under the boxes. It is the button the [SQL tab](/docs/sql/) has, and it does the same thing: it runs the script and replaces the rows as
  one change that **Undo** takes back, and it asks first if the rows it would replace were typed by hand.
- **The tab does not change** when the script runs, so you can watch the Data, Diagram or Knowledge Graph tab while you try different values. The pane says how many rows the run made, unless the SQL tab is open, which says it itself.
- **A typed value** is not written into the script. It is kept on this computer, for this file, and the SQL tab uses it when it runs. It is made safe for quotes, so `O'Connell` works where the script puts the value in quotes.
  A box that holds a value other than the script's has a small button beside it that puts the script's value back.
- **To change the value the script gives**, change the placeholder itself, on the [Mappings tab](/docs/mappings/#placeholders) or in its `SET PLACEHOLDER` line. Saving it there clears the value typed for it.

In [Simple mode](/docs/simple-mode/) the same boxes are labelled with their questions, and the section has the **Run** button of that window.

### A box that has a list

A placeholder that points to a [list](/docs/mappings/#lists) shows its choices in place of a box to type in.

<img class="shot shot-light" src="/shots/list-pick-light.png" alt="The Parameters section with the tube lines placeholder: Central and DLR are ticked in the list of choices, under a search box with Choose all and Clear buttons">
<img class="shot shot-dark" src="/shots/list-pick-dark.png" alt="The Parameters section with the list of tube lines open, in the dark theme">

- **One value.** Type in the box to narrow the choices, or press the arrow to see them. The box shows what the person sees, and the script gets the value behind it.
- **Several values.** A button says what is chosen, such as `Central, DLR` or `3 chosen`, and opens a list of boxes to tick, with a **Search** box, **Choose all** and **Clear**. **(All)**, where the list has it, clears the others.
- **The circular arrow** beside a list read from a data file reads it again, after the file has changed. The list is read when the pane is shown, and again when the file changes on disk or another file is chosen, never as you type.
- **A value that is no longer in the list** stays, marked **(not in the list)**, and can be replaced.
- **When the list cannot be shown,** the box to type in stays, with a line under it that says why: the list is not in the project, its file or sheet is missing or cannot be read, it has no choices, or only its first 5,000 choices are shown. A run is never held up by a list.
- The choice is kept on this computer for this file, as a typed value is.

## Edit

**Undo** and **Redo** step through your changes, one change at a time. A paste, a fill or a run of a SQL script is one change.

| Control | Action | Keys |
| --- | --- | --- |
| **Undo** | Takes back the last change. The pane says what it would take back, such as **Undo: Change setting**. | Ctrl+Z |
| **Redo** | Puts it back. | Ctrl+Y |

## Style view

The list appears when the project has more than one [view](/docs/styles/#views). The view you choose decides which styles are in use, so it
changes the diagram, the DOT, the Knowledge Graph and what **Publish** writes.

The file name can carry the view's name, which is how a set of files from different views is told apart.

## Publish

**Publish** writes the graph to files. It never opens them, and it never changes the project. A first publish is described in
[Getting started](/docs/getting-started/#publish).

| Button | Action |
| --- | --- |
| **Publish** | Writes the files for the view that is chosen. |
| **Publish all views** | Writes a set of files for every view. |

- In the pane, the two buttons come after **Folder**, **File name**, **Write** and **Add to the name**, which are described below.
- In a window less than 800 pixels high, the buttons and the list of the files written stay in view at the bottom of the pane.
- Both buttons are dimmed when nothing is chosen to be written, and the tip on the button says so. They are also dimmed if the only thing chosen is the diagram and Graphviz is not found.

### Where the files go

| Choice | What it does |
| --- | --- |
| **Folder** | Where the files are written. Until you choose one, it is the folder of the project file you have open, and when there is none yet, your Documents folder. |
| **File name** | The start of each file name. A line under the box shows the name the **next** publish will use and the kinds of file it will write, such as `Graph All Styles 002.svg .json .gv`. |
| **Add to the name** | Keeps a publish from overwriting the last one. **Nothing** replaces the files, **Date and time** adds the time of the publish, and **Counter** adds 001, 002 and so on, carrying on from the highest number that is in the folder. |

- The folder is shown on one line, shortened in the middle; point at it to read the whole path. The folder button chooses another.
- The folder you choose is kept until you close the app or open or start another project, and it is not saved in the project.
- The rest of the name, such as where the view and the number go, comes from the **File name template** under [Settings](/docs/settings/). [Publishing](/docs/publishing/) explains the template, the placeholders and the styles.

### What is written

The three **Write** buttons choose the kinds of file. They are lit when on, and any mix is allowed.

| Button | File | Notes |
| --- | --- | --- |
| The picture | The diagram, in the format set under [Settings](/docs/settings/): SVG, PNG, PDF and others | Needs [Graphviz](/download/#install-graphviz). Without it the button is dimmed, and a publish leaves the diagram out and says so. |
| The three joined dots | The [Knowledge Graph](/docs/knowledge-graph/), a `.json` file | Does not need Graphviz. |
| The angle brackets | The [DOT](/docs/dot/) source, a `.gv` file | Does not need Graphviz. |

The files of one publish share a name and differ in the extension.

::: info What Publish will not write over
The app will not write over **the project file you have open**, or over a `.json` file that is not a Knowledge Graph. A name that would land on
one is refused: nothing is written, and the pane says which name to change.
:::

### The files written

After a publish the pane lists the files it wrote. The list is replaced by the next publish, and it goes when you start or open another project or close the app.

- Click a name to open it in the program your computer uses for that kind of file.
- The arrow beside **Wrote 3 files** shows the first of them in the folder.
- An SVG that has script in it, which [post-processing](/docs/svg/) can add, asks first.

### SVG post-processing

A line just above the buttons says whether [SVG post-processing](/docs/svg/) is **enabled** or **disabled**. It is turned on in the SVG tab,
and it is off each time a project is opened. It only changes SVG files.

## Messages

Under **Publish**, the pane lists what the app found. A heading is there only when it has something to say, and some belong to one tab.

A heading with a count has a mark: a green check when there is nothing, red for **Problems**, and amber for **Knowledge Graph messages** and **Graphviz messages**.

| Heading | Shown | What it holds |
| --- | --- | --- |
| **Problems** | Every tab but Knowledge Graph | Rows that could not be used, with the row number and the reason, such as an edge row with nothing in **Related Item**, or a closing brace with no opening one. A count of 0 means none. |
| **Views** | When a change to the views was refused | Why, such as removing the last view, which cannot be done. |
| **Style previews** | When a preview failed | How many pictures could not be drawn, and the first reason. |
| **Graphviz messages** | With the diagram, and on the DOT tab | Warnings from Graphviz. With **Graphviz verbose messages** on, its account of what it is doing. |
| **Knowledge Graph messages** | Knowledge Graph tab | What was left out of the file, such as a row with a style that is not used in the view. |
| **SQL**, **SQL problems**, **Filter columns**, **Data folder** | SQL tab | The result of the last run, each line that failed and why, a filter that could not be applied, and a data folder that could not be read. |
