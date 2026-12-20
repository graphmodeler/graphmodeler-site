---
description: "The SVG tab adds a toolbar, zoom and pan, filters and highlighting to a published SVG with find-and-replace rules. It is off until you turn it on."
---

# The SVG tab

SVG is the picture format that opens in a browser, and a plain one is just a drawing. The SVG tab can add behavior to it: a toolbar,
zooming and panning, filters, and highlighting of what you click.

::: warning The rules add script
The tab rewrites the SVG text with a list of **rules**, and **the rules add script**. That is why this tab is off until you turn it on. See
[Why it is a security matter](#why-it-is-a-security-matter).
:::

<img class="shot shot-light" src="/shots/svg-light.png" alt="The SVG tab, with its switch and its list of find and replace rules">
<img class="shot shot-dark" src="/shots/svg-dark.png" alt="The SVG tab in the dark theme">

## Turning it on

The **Postprocess SVG output** box is off whenever a project is opened, and stays off until you turn it on.

| The box | The diagram and the SVG files you publish |
| --- | --- |
| Off | Exactly what Graphviz drew. |
| On | The rules are run on the diagram shown and on every SVG written. |

::: warning Turn it on only for rules you trust
A project file carries its own rules, and a project that someone else gave you could have rules that do something you did not expect.
That is why the box starts off every time a project is opened.
:::

Turning it on also changes how the Diagram tab shows the picture. Without it the picture is part of the program's page, cleaned of scripts, and
tooltips and clicks work. With it the diagram is shown as the page the rules made, in a frame of its own, so that the scripts they add can run. See
[How the picture is shown](/docs/diagram/#how-the-picture-is-shown).

## The rules

A rule has a **Find** and a **Replace**, and is plain text replacement, with no special codes to learn. The rules run from the top, and each
one replaces every match of its **Find** in the text of the SVG.

| Control | Action |
| --- | --- |
| **Add** (the plus button at the top) | Adds a rule. |
| The buttons at the end of a row | Move the rule up or down, add one below it, or delete it. |
| The six dots in front of them | Drag to move the rule further in one go. A line shows where it will go, and **Esc** puts it back. |
| The pencil beside a cell | Opens a box with the whole text, for the long script a rule can hold. |
| The **#** cell | Comments a rule out. A commented-out rule is skipped and doubles as a note. |
| **Standard rules** | Replaces all the rules with the ones that come with the app. |

- The buttons at the end of a row show on the row under the pointer, the chosen row and the row you are typing in, and on the first row while none is chosen.
- A cell shows a long text as its start, with the number of characters beside it.

### The box for a long text

<img class="shot shot-light" src="/shots/svg-edit-light.png" alt="The box for editing the replacement text of a rule, holding script">
<img class="shot shot-dark" src="/shots/svg-edit-dark.png" alt="The box for editing the replacement text of a rule, holding script in the dark theme">

| Control | Action |
| --- | --- |
| **Wrap text** | Wraps long lines. |
| **Save** | Keeps your changes. |
| **Cancel** | Throws them away. |

### The standard rules

The rules above are the standard ones. The first few are notes, and the rest put the toolbar, the zoom and the highlighting into the SVG, one
piece to a rule.

The standard rules are based on the work of Bart Brood, in
[dynamic-SVG-from-Graphviz](https://github.com/BartBrood/dynamic-SVG-from-Graphviz). They add the toolbar, the zoom and pan, the filters
and the click highlighting, and changes to them are shown in the count at the top of the tab.

## Why it is a security matter

An SVG file can hold script, and a browser runs the script when the file is opened directly. With post-processing on, the SVG you publish
has script in it that you or the person who wrote the rules put there.

| Where the SVG is shown | Can its script run? |
| --- | --- |
| **On screen**, in the app | Only in a frame with no access to the app or to anything on your computer. |
| **A published file**, opened in a browser as its own page | Yes, so it is only as safe as its rules. Open only SVG files whose rules you trust. |
| As a picture in another page, such as an `<img>` tag | No. |

::: tip The app asks before opening a file with script
When you open a published SVG that has script from the list in the left pane, the app asks first, and the safe answer is the one it starts on.
An SVG that has no script, which is what you get with post-processing off, can be opened without a question.
:::

## Fonts and images

- **Bold and italic.** They only show in a browser when the font's style is where the page looks for it, so the app adds that to every SVG it writes, with or without post-processing.
- **Fonts on another computer.** Which fonts are used, and what happens to them on another computer, is on the [Fonts](/docs/fonts/) page.

::: info Pictures in nodes are links
A picture inside a node is a link in an SVG file, so it shows only if the file can be found from where the SVG is, such as an `images` folder beside it.
:::
