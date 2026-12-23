---
description: "Simple mode is a smaller window for running a finished model: choose a data file, type the values it asks for, press Run, and look at the graph."
---

# Simple mode

Someone builds a model. Someone else only needs to use it: choose this month's file, type the department they care about, and look at the graph.

**Simple mode** is a window for that second person. It shows what is needed to run a model and none of the tools that edit it, so there is little to get wrong.

::: info Where the switch is
The switch is in the [title bar](/docs/title-bar/). The window is in Full mode every time the program starts, and a project can ask to open in
Simple mode (see [Save a copy for sharing](/docs/sharing/)).
:::

<img class="shot shot-light" src="/shots/simple-mode-light.png" alt="The Simple mode window: the left pane with a data file, a parameter and a Run button, and a diagram of three people">
<img class="shot shot-dark" src="/shots/simple-mode-dark.png" alt="The Simple mode window in the dark theme">

## What the window has

| Part | What it holds |
| --- | --- |
| **Three tabs** | [Diagram](/docs/diagram/), [Knowledge Graph](/docs/knowledge-graph/) and [DOT](/docs/dot/), in a pill of their own. The tabs that make a model, such as Data, Styles and SQL, are not there. |
| **A left pane** | **New**, **Open**, **Save**, **Save as** and **Save a copy for sharing**, the name of the project (which cannot be changed here), the **Data file** or **Data folder**, the **Parameters**, the **Run** button, and the **Publish** section, which works as it does in Full mode: see [the left pane](/docs/left-pane/#publish). |
| **The About button** | In the [title bar](/docs/title-bar/), as in Full mode, so a license key can be entered here too. |

Under the buttons the pane keeps the choice of **Style view** when the project has several, and the messages about the graph.

::: info No Undo and no Redo
Simple mode does not edit the model, so there is nothing to undo, and the keys do nothing. **Save** and its keys work as they do in [Full mode](/docs/left-pane/#the-project).
:::

### On a small screen

Narrow the pane once the model has been run, so that the diagram has the room: the button at the top of the pane, or **Ctrl+B**.

The narrow strip keeps **New**, **Open**, **Save**, **Save as**, **Save a copy for sharing**, **Run** and **Publish**, so a model can be run again, for example when its workbook was revised,
without opening the pane. See [Narrowing the pane](/docs/left-pane/#narrowing-the-pane).

## Running a model

1. If the model reads a file you choose, the pane has a **Data file** with a folder button beside it. Choose your own copy of the file. The choice is kept on this computer.
2. Under **Parameters**, each value the model asks for has a box, with the question it asks. Type a value, or leave the one the model gives.
3. Press the **Run** button, the same one the SQL tab has. The pane says how many rows were made, and the graph appears on the **Diagram** tab.

- A model whose script ends with `PREVIEW AS KNOWLEDGE GRAPH` shows the **Knowledge Graph** tab instead.
- Press **Enter** in a parameter box to run it from the keyboard.
- If the author made it possible, click a node of the diagram to see the model from that node, and use **Back** and **Forward** above the diagram to return. See [Clicking a node](/docs/diagram/#clicking-a-node).

::: info A run can leave something to save
A run replaces the rows of the graph. If the new rows differ from the ones in the file, the project is marked as changed: **Save** keeps them, and closing the program asks first. A run that gives the file's rows again marks nothing.
:::

Until you save, the new rows are held in memory, and **Publish** writes them. The next run replaces them. If you close without saving, the file keeps what it held.

## Parameters

Each parameter is a [placeholder](/docs/placeholders/#your-own-placeholders) of the model's script. The author gives it a value, which is what
the box shows until you type another, and a question, which is the box's label.

Without a question, the box is labelled with the placeholder's name, with spaces in place of underscores.

- A parameter whose author gave it a [list](/docs/mappings/#lists) shows the choices to pick from, as [the left pane](/docs/left-pane/#a-box-that-has-a-list) does, in place of a box to type in.
- A value you type is used in place of the author's, for every line of the script that sets that placeholder.
- A value can hold an apostrophe or an ampersand, such as `O'Connell` or `Asia & Europe`, and the model still runs. Where the script puts the value inside quotes, the program makes it safe.
- A box that holds a value other than the model's has a small button beside it, which puts the model's value back.
- The values are kept on this computer, for this file, and are not part of the project. A file that has never been saved cannot keep them, so they last until it is closed.

## The files a model reads

What the pane asks for depends on how the author wrote the script.

| The pane shows | When | What to do |
| --- | --- | --- |
| **Data file** | A line of the script reads the file chosen on the [SQL tab](/docs/sql/#which-file-a-line-uses). | Choose your own copy with the folder button. |
| **Data folder**, and a list of file names | The script names its files, such as `sales.csv` and `orders.csv`, with no folder. | Choose the folder that holds them. Each name is listed, and a name that is not in the folder is red. |
| **Fixed files** | A line names a file with a folder or a full path, such as `C:\data\sales.csv`. | Nothing: they are read where they say. A name that is not found is red, and its hover text shows the path. |

A list that reads a data file counts as a line that reads one. With no file named, it reads the **Data file** you choose, and a bare name is looked for in the **Data folder**, so the pane asks for them before the choices can be shown.

::: warning Run waits until every file is found
A name in red says which one is missing. The program does not say more, because the person who can fix it is the one who made the model.
:::

If a line of the script fails for another reason, the pane says how many lines had a problem, and that the author of the model can look at them
in Full mode. The rows that the other lines made are still drawn.

## Back to Full mode

Press the switch in the title bar again. Nothing is lost.

If you ran the model, the rows it made are on the Data tab, and the project is marked as changed when they differ from the ones in the file.

## Making a model that runs well in Simple mode

If you are the author:

- Put the values that change in [placeholders](/docs/placeholders/#your-own-placeholders), with a comment above each as its question. The [Mappings tab](/docs/mappings/#placeholders) can write them for you, and the left pane has a box for each one while you work, so you can try a value and press the Run SQL button.
- Name your data files without a folder, and keep them together. Then whoever runs the model chooses a folder, which is the easy thing to change each month.
- Finish with a `PREVIEW` line if you want the graph shown after each run.
- Try it: press the Simple mode switch and run it as your reader will.
- When it works, [save a copy for sharing](/docs/sharing/), and choose whether the copy carries its results.
