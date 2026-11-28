---
description: "Find text in the Data, Styles, SQL, DOT and Knowledge Graph tabs with Ctrl+F, and replace it in the tabs where you edit, with Ctrl+H."
---

# Find and replace

One small bar finds text in the tab you are looking at, and on the tabs where you type data it can also replace it.

It opens over the top right of the window, beside the tabs, and does not move anything on the page.

<img class="shot shot-light" src="/shots/find-light.png" alt="The Data tab with the Find bar open, the cells that hold the text colored, and the current one stronger">
<img class="shot shot-dark" src="/shots/find-dark.png" alt="The Data tab with the Find bar open, in the dark theme">

| Tab | Find (Ctrl+F) | Replace (Ctrl+H) |
| --- | --- | --- |
| [Data](/docs/data/), [Styles](/docs/styles/), [SQL](/docs/sql/) | Yes | Yes |
| [DOT](/docs/dot/), [Knowledge Graph](/docs/knowledge-graph/) | Yes | No: they are for reading |
| Other tabs, such as Settings | The bar is not shown | No |

## Finding

Press **Ctrl+F** on a tab that can be searched, and type. If you had text selected, the bar starts with it.

The bar shows the place among the matches, such as **3 of 17**, and the tab marks every match, with the current one in a stronger color and scrolled into view.

| Key | What it does |
| --- | --- |
| **Ctrl+F** | Opens the bar, or goes back to its box with the text selected, so that typing replaces the term. |
| **Enter** and **Shift+Enter** | The next match and the one before. They go round at the ends. |
| **F3** and **Shift+F3** | The same, from anywhere. |
| **Alt+C** | Matches the case: with it on, `Node` does not find `node`. It is off at first. |
| **Esc** | Closes the bar and puts the cursor on the match you were at, or selects it in the DOT text. |

- The bar belongs to the window and not to a tab. It keeps what you typed when you go to another tab, and looks again in that tab.
- The tab also looks again when its text changes, so the count stays true while you edit.

### What each tab searches

| Tab | What is searched | What counts as a match |
| --- | --- | --- |
| Data, Styles and SQL | The text in the cells, row by row. Rows you commented out are searched like any other. | A **cell**, so a cell that holds the term twice counts once. |
| DOT | The text. | Every place where the term is, painted over the colored text. |
| Knowledge Graph | The raw text by line, and the tree by its keys and values. Switching between **Raw** and **Tree** looks again in the new view. | A line, or a key or value. |

- On the Data, Styles and SQL tabs the column headings are not searched, and neither are the columns you hid with the **Columns** menu.
- Capital and small letters are treated as the same unless you turn on **Match case**.

::: info Accents count
Letters with accents are not treated as the plain letter: `zolw` does not find `żółw`.
:::

## Replacing

On the tabs where you edit, press **Ctrl+H** to show the Replace row under the Find box, or press the arrow at the left of the bar. Type the new text, then:

| Control | Action |
| --- | --- |
| **Replace** (or **Enter** in the Replace box) | Changes the current match and goes on to the next one. |
| **Replace all** (or **Ctrl+Alt+Enter**) | Changes every match in the tab, and says how many cells it will change on the button, such as **Replace all (58)**. |

Replacing is for the cells you can type in: the text columns of the Data, Styles and SQL tabs. It changes them as typing would, so the diagram, the DOT text and the Knowledge Graph follow.

- **It is one step to undo.** A Replace all is a single entry, named **Replace in cells**, and one **Ctrl+Z** puts every cell back. A single replacement is named **Replace in a cell**.
- **It works on the tab you are on.** Replace all never changes another tab.
- **Rows you commented out are changed too**, as the Excel tool did.
- **The new text is taken as you type it.** Nothing in it is a pattern: `$` and `\` are ordinary characters, an empty Replace box deletes the found text, and the new text is not
  searched again, so replacing `a` with `ab` does not run on.

::: warning Some cells cannot take a replacement
A cell where you choose from a list, such as the **Style Name** or **Style Type**, and a column that is only shown cannot be changed by it.
The bar says how many of those cells held the text, so nothing is passed over in silence, and you can change them by hand.
:::

::: tip Look before you replace all
Step through a few matches first, and read the count on the button. If it is more than you expected, turn on **Match case** or make the term longer. A replacement that
goes too far is one Undo away, but it is easier not to need it.
:::

## What it does not do

- It has no patterns (regular expressions) and no whole-word option.
- It does not search across all the tabs at once. A search finds text in one tab, and a replacement changes one tab.
