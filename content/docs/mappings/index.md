---
description: "The Mappings tab turns the columns of a spreadsheet, CSV file or database into a graph without writing SQL: choose the columns, and Graph Modeler writes the SQL line."
---

# The Mappings tab

If your data is already in a spreadsheet, a CSV file or a database, the Mappings tab lets you say which columns hold the names, the labels and
the styles, and Graph Modeler writes the SQL for you. You do not need to know SQL to use it, and you can read the SQL it writes if you are curious.

The tab makes **mappings**. A mapping is a line of the script on the [SQL](/docs/sql/) tab that was written by a form instead of by hand.

::: info A mapping does not run by itself
The Mappings tab keeps a list of mappings, as the [Styles](/docs/styles/) tab keeps a list of styles. The SQL tab is where the script is run,
so a graph appears on the [Data](/docs/data/) tab only after a run there.
:::

<img class="shot shot-light" src="/shots/mappings-light.png" alt="The Mappings tab: a list of three mappings on the left, and the editor for the edge mapping Reports to on the right, with the SQL it writes under the list">
<img class="shot shot-dark" src="/shots/mappings-dark.png" alt="The Mappings tab in the dark theme">

## The short version

1. Open the **Mappings** tab and press **+**. Choose the file, and the sheet or table if it has several.
2. Choose **Node** or **Edge** at the top of the tab, beside **+**. Pick the column that names each item, and, if you want them, the columns for the label and the style.
3. Press **Save**. The mapping is written to the script.
4. Go to the **SQL** tab and press **Run SQL**. The rows appear on the Data tab, and the diagram can be drawn from them.

::: tip Most graphs need more than one mapping
Usually one for the edges, and one or two for the nodes they join. See [Edges and the nodes they join](#edges-and-the-nodes-they-join).
:::

## The two halves of the tab

The tab is split in two: the list on the left and the editor on the right. The divider can be dragged, the split is remembered with the
project, and a double click on the divider puts it back to where it started.

### The list

The list holds every mapping of the project in the order of the script, nodes and edges mixed, each with a pill that says **Node**, **Edge**, **Graph** or
**Placeholder**. Keeping an edge mapping next to the two node mappings it needs makes a project easier to review.

Click a row to open its mapping in the editor. The row that is shaded is the mapping the editor holds, and no row is shaded while the editor holds a new mapping.
If the editor has changes that are not saved, the program asks **Discard your changes?** first, and **Cancel** leaves everything as it was.

Each row has a handle and three buttons, the same as on the SQL tab:

| Button | Action |
| --- | --- |
| The handle, six dots | Drag it to move the mapping to another place in the script. A line shows where it will go, and **Esc** puts it back. |
| **Move up**, **Move down** | Move it in the script, past the mapping next to it. The SQL tab shows the same order, because it is the same script. |
| **Delete** | Removes the mapping and its line of SQL. **Undo** brings it back. |

- The buttons show on the row under the pointer and on the chosen row, and on the first row while none is chosen.
- Double-click a name to rename it. If it is the mapping the editor holds, the editor follows the new name.
- The arrow keys move a ring from row to row without opening anything. **Enter** opens the row the ring is on, and **Delete** removes it.
- A small link mark after the name of a row means that it clusters together with the mapping above. It is red, with the reason when you rest the pointer on it, when it cannot. See [Cluster together with the mapping above](#cluster-together-with-the-mapping-above).
- Under the list, a row named **The SQL you are editing** opens a read-only area that shows, in color, the SQL of what the editor holds. It is closed the first time you use the tab, and the app remembers whether you left it open. To read the SQL of another mapping, open it, or look at the [SQL](/docs/sql/) tab, which shows every line.

The lists that give a placeholder its choices are not in it. They have a section of their own under it. See [Lists](#lists).

The list does not show the commands or the lines you wrote by hand. They are on the SQL tab, which also decides which lines run, and which are
switched off or left out by a filter.

### The editor

On the right is the editor, where a mapping is made or changed.

- **+** at the top of the tab starts a new mapping of the kind that is shown: an edge while the editor shows an edge, a placeholder while it shows a placeholder. A node is the start when no kind has been chosen.
- **Start over**, before **Save**, puts a blank mapping of the same kind, file and sheet in place of the one shown. It asks **Discard your changes?** only when there are changes. A mapping that is saved is not touched.
- Deleting the mapping that the editor shows starts the editor over, so the values of a mapping that is gone are not saved again by mistake. A draft with changes is kept, and **Save** adds it as a new mapping. **Undo** of the delete shows the mapping in the editor again.

## Choosing the file

The first time, the editor says **Choose a file...**, and so does the **+** button when there is no file yet. The window that opens shows the
file, a list of its sheets or tables with the number of rows of each, and the first five rows, so you can see that it is the right one.

- The first row is read as the column names, and a column with no heading is named by its position, such as `F3`.
- Spreadsheets (`.xlsx` and `.ods`), CSV and TSV files, and Access and SQLite databases can be chosen, the same files the [SQL tab](/docs/sql/#where-the-data-comes-from) reads.

The window also asks what the file is for:

| Choice | What is remembered | Use it when |
| --- | --- | --- |
| **This mapping only** | The mapping remembers the file itself. | A project reads several files. |
| **The whole project** | The file becomes the project's **Data source**, the one the toolbar of the SQL tab shows, and the mapping reads the project's file. | You will choose a different file each month: the script stays the same. |

::: warning A full path is not found on another computer
A file in the project's data folder is remembered by its name only, and a file elsewhere by its full path. A project that has not been saved yet
has no folder to be next to, so save it in the folder that holds the file first.
:::

A note under the choice says what is remembered. The editor then shows the file and sheet, with **Change...** to choose another.

Each new mapping starts with the file and sheet you used last, so making a second mapping from the same sheet needs only the **Node** and **Edge** buttons.

## Making a mapping

Choose **Node** or **Edge** at the top of the tab, beside **+**. A node needs an **Item**, and an edge needs an **Item** and a **Related item**, the two ends of the connection.
A small icon stands beside the name of each field.

| Field | What it is |
| --- | --- |
| **Item** | The column that names each node, or the first end of each edge. |
| **Related item** | For an edge, the column that names the other end. |
| **Label** | The text drawn on the node or edge. A node's label follows the Item column until you change it. An edge has no label unless you give one. |
| **Style name** | The column, or the fixed text, that names the style. |

::: tip Nothing is guessed
If a column is not chosen, **Save** says which one is missing.
:::

- **Name of the mapping**, above the fields, is the name it has in the list, and a made-up one is offered.
- **Sample row** has arrows that step through the first rows of the file.
- **Example**, under each field, shows what the field makes for the sample row, so you can see the result before you save.
- **Use each Item only once** is ticked from the start for a node, so a node that appears on many rows is made once. Rows with no Item are skipped.

### Fields made of several columns

Every text field is a row of boxes: **text before**, a **column**, and **text after**. The plus button adds another part after this one, and the
minus button removes it, so one field can be built from several columns:

| Text before | Column | Text after | Makes |
| --- | --- | --- | --- |
| `personnel_` | `ID` | | `personnel_1047` |
| | `Last name` | `, ` | `Long, ` |
| | `First name` | | `Long, Anna` |

- A part whose column is blank for a row **leaves out its text before and after**. A row with no first name gives `Long`, not `Long, `, and a tooltip line that is only a caption such as `Postcode: ` disappears when there is no postcode.
- Leave the column as **(no column)** to use fixed text. An edge label of `inherits from`, the same on every edge, is a part with text and no column.
- The text is only text. A `COUNT(` typed in a box is written as those characters and is not run as a function. For that, write the SQL by hand.
- A [counter](/docs/placeholders/#in-the-values-of-a-sql-query) such as `{clc}` or `{rsc}` is text too, and is filled in when the script runs.
- Line breaks typed as `\n`, `\l`, `\r` or `<br/>` are passed to Graphviz as they are.

### Wrapping long labels

Under the **Label** row, **Wrap long labels after** takes a whole number of characters. Words are not cut, so a word longer than the number stays whole.

Once a number is entered, a **Line ending** box and a sample of the wrapped label appear. The ending is typed as it is:

| Line ending | Effect |
| --- | --- |
| `\n` | Centers each line. |
| `\l` | Aligns each line left. |
| `\r` | Aligns each line right. |
| `\|` | Suits a record shape. |
| `<br/>` | Suits an HTML-like label. |

- The External label is wrapped in the same way. See [Split long labels](/docs/sql-extensions/split-labels/).
- A label that ends with `\l` or `\r` keeps its last line aligned; put it in the **text after** box of the label.

### A graph mapping

**Graph**, between **Edge** and **Placeholder**, makes a line that sets something for the whole graph: its label, its style, or attributes such as `nodesep`. It writes one row
with the Item `graph`, which is how a graph is told its options in the [Data](/docs/data/) tab and the [SQL](/docs/sql/) tab.

<img class="shot shot-light" src="/shots/mappings-graph-light.png" alt="The Mappings tab with the Graph kind chosen: a Label and a Style name, and More options holding Attributes and Properties">
<img class="shot shot-dark" src="/shots/mappings-graph-dark.png" alt="The Mappings tab with the Graph kind chosen, in the dark theme">

- It reads no file, as a placeholder does, so there is no file, sample row, Item or column to choose. **Label** and **Style name** are typed text, and **Attributes** and **Properties** are under **More options**, with typed values.
- A placeholder works in the label, as it does everywhere in the script: `Staff of {dept}` becomes `Staff of Engineering` when the script runs.
- It needs something to say. A label, a style name, attributes or properties must be given, or **Save** says so.
- Its attributes win over the format of its style, as a node's attributes do. Its properties are the defaults that the [Knowledge Graph](/docs/knowledge-graph/) merges into every node and edge.
- It is added at the end of the script. Drag it to where you want it. Where it sits changes where inheritance begins, and whether the label is at the top or the bottom of the graph.
- A graph mapping inside a cluster labels that cluster.
- You can have several, each with its own name, and switch them on and off with the lines' tags and filters on the SQL tab. A new one is named **Graph options**.
- Pressing **Node** or **Edge** on a graph mapping that has no file asks for one, as a new mapping does.

## More options

The rest is in closed sections under **More options**, in three groups. Each group has a short heading, and a heading is left out when none of its sections is offered for the kind of mapping you are making.

<img class="shot shot-light" src="/shots/mappings-more-light.png" alt="The Mappings tab with More options open: the headings Which rows, More text and facts, and Ranks, chains and numbers, each over its closed sections" loading="lazy">
<img class="shot shot-dark" src="/shots/mappings-more-dark.png" alt="The same, in the dark theme" loading="lazy">

| Group | Its sections |
| --- | --- |
| **Which rows** | **Only use some rows**, **Sort the rows**, **Limit the rows** and **Group into clusters** |
| **More text and facts** | **Other text columns**, **Attributes** and **Properties** |
| **Ranks, chains and numbers** | **Put on one rank**, **Link each row to the one before** and **Make one for each number** |

While More options is closed, a small number beside it says how many sections it holds, and each section that is in use has a pill in the bar, such as **Filter: 2**, so nothing hidden is a surprise. Press a pill to open its section.

### Only use some rows

A list of conditions, each a column, a condition and a value. Choose whether a row is kept when **all** or **any** of the conditions are true.

The conditions are: **is**, **is not**, **contains**, **starts with**, **ends with**, **is one of**, **is greater than**, **is greater than or equal to**, **is less than**, **is less than or equal to**, **is blank** and **is not blank**.

- **is not** keeps the rows where the column is blank. A comparison that drops them without saying so is not what most people expect.
- **is one of** takes a list separated by commas: `DLR, Bakerloo`. An item that has a comma in it goes in double quotes, as in a CSV file: `DLR, "Garvin, Fred"` is two items. A quote inside quotes is written twice. The list can be a placeholder (`{lines}`), and its value is split into items when the script runs. A lone `*`, typed or as the placeholder's value, keeps every row, blank ones too; `"*"` in quotes is the character itself.
- The number conditions need a number.
- A condition with no column or no value is ignored.
- Under the list, the sample rows the filter drops are struck through, and a line says how many of the shown rows it keeps. The whole file is counted when the script runs.

A value can be a [placeholder](#placeholders), such as `{employee_id}`. The sample cannot say which rows it keeps, because the value is not known until the script runs, so it shows a note instead.

### Sort the rows

A list of columns, each **Ascending** or **Descending**, written as an `ORDER BY`. The order matters for layouts that follow the order of the rows, such as `sortv={rsc}` with the osage layout, and for [chaining nodes with edges](/docs/sql-extensions/chaining/).

- Capitals are ignored, and numbers sort by value, so `9` comes before `10`.
- Blanks come first, or last when descending.
- When the mapping has clusters, the rows are sorted inside each cluster.
- The order is for the one statement, so the order between mappings is the order of the lines on the SQL tab.

### Limit the rows

Two boxes, **Rows to skip** and **Most rows to use**. They keep a graph small while you are making it, and with a placeholder they page through a file. The pill reads **Limit: 1** or **Limit: 2**, for how many of the boxes are filled.

- Each box takes a whole number, or a [placeholder](#placeholders) such as `{rows}` as the whole value. The script fills the placeholder in before the statement runs, so a model can move through a file by changing one value in the **Parameters** of the [left pane](/docs/left-pane/). Anything else is a problem, shown under the boxes and beside **Save**.
- The statement ends with `LIMIT` and `OFFSET`, after any sort. A skip alone writes `LIMIT -1 OFFSET`, and a skip of 0 writes nothing.
- The rows are taken after the filter, the skip of rows with no Item, and the sort. Without a sort they come in the order of the file, so sort them to skip the same rows each time.
- A node mapping counts distinct items, and an edge mapping counts edges. Two mappings of one sheet with the same limit do not take the same rows, so the end of an edge may lack a node of its own.
- The limit counts the rows the SQL reads, and not the rows of the Data tab. With clusters on, the cluster lines come on top of the limit.
- The [styles check](#the-styles-check) reads the style names of all the rows the filter keeps, and does not look at the limit.
- It is not offered for a rank line or a range, which have no rows to limit.

### Group into clusters

A card for each level of cluster, with **Cluster**, **Label** and **Style name** as the same rows of boxes as every other field, and a link to **Attributes and tooltip**.
**Add an inner level** adds the next card, up to 25 levels, and an inner level has **Remove level**.

The program writes the numbered columns, `CLUSTER1`, `CLUSTER2` and on. See [Group rows into clusters](/docs/sql-extensions/clusters/).

#### Cluster together with the mapping above

Clusters are made one mapping at a time, so nodes read by different mappings, such as the actors and the applications of one sheet, do not land in the same cluster. The box
**Cluster together with the mapping above**, the first thing in this section, puts them together. A cluster with the same name in both mappings becomes one cluster, and the mapping higher up decides its label and style.

<img class="shot shot-light" src="/shots/mappings-join-light.png" alt="The Group into clusters section of the mapping Managers, with the box Cluster together with the mapping above ticked, and a link mark beside Managers in the list">
<img class="shot shot-dark" src="/shots/mappings-join-dark.png" alt="The same, in the dark theme">

The people of a department and its managers are two mappings of one sheet, **People** and **Managers**, each with the department as its cluster. With the box ticked on **Managers**, the department is one box with both in it:

<img class="shot shot-light" src="/shots/mappings-join-diagram-light.png" alt="The diagram: one cluster named Engineering holding Alex Chen, Sofia Rossi and Priya Nair">
<img class="shot shot-dark" src="/shots/mappings-join-diagram-dark.png" alt="The same diagram, in the dark theme">

- The two mappings must make the same kind of item, nodes with nodes or edges with edges, and read the same data file. The mapping must be right under the other one. Blank lines are not counted.
- **Use each Item only once** works inside each mapping, and not across the two.
- Several mappings in a row can each be ticked, and all of them cluster together with the first.
- The script keeps each mapping's own line, and joins them only when it runs. Each keeps its own sort and limit, and nothing joined is stored, so it cannot go stale.
- When it cannot be done, the box is grayed out and says why, for example **Not possible here, because the line above is not a mapping.** A mapping that is ticked and cannot be joined stays ticked, with the reason in red. It runs on its own, and the SQL tab says **ran on its own, because** and the reason.
- The reasons are that the line above is not a mapping, that it did not run (it is switched off, or a filter leaves it out), that it makes a different kind of item, that it reads another data file, and that a graph, rank, chain or number range mapping cannot be joined.
- A line that was joined says **ran together with line** and a number on the SQL tab.
- Moving a mapping within a set that is linked keeps the set linked.
- It is not offered for a graph, rank, chain or number range mapping.

::: warning Each cluster style needs a Begin and an End style
A cluster is drawn with its **Begin** and **End** styles, so a level whose style name is `Region` needs styles named `Region Begin` and `Region End`.
The words come from the Settings tab: see [Naming clusters](/docs/styles/#naming-clusters). The styles check below looks for both styles.
:::

- A level with an empty **Cluster** row is not written, and neither are the levels inside it.
- A row with a blank cluster value stays in the cluster around it, or outside every cluster when the first level is blank.
- The label, style and attributes of a cluster are taken from the **first row** that opens it. If the rows of a cluster disagree, the first one wins.
- A cluster with no label takes the one around it, as Graphviz does. The Settings tab chooses this.

### Other text columns

For a node, **External label** and **Tooltip**. An edge adds **Tail label** and **Head label**. Each is the same row of boxes as the fields above.

### Attributes

Graphviz attributes for this row alone, such as `color="red"`. They win over the style's.

Each line is a **name**, an equals sign, and a value made from text and a column. The program writes the quotes, separates the pairs, and
**leaves out a pair whose column is blank**, so no name is left hanging.

| The column is | The value is written as |
| --- | --- |
| Text | `kind="Finance"` |
| A number | `id=1047`, so the Knowledge Graph holds a number |
| Text holding a code such as `00501` | Text, because its column is text |

A name with a space, a quote or an equals sign stops the **Save**, and the reason is shown under the row.

### Properties

The same, for the facts of the [Knowledge Graph](/docs/knowledge-graph/), such as `kind="app"`. They belong to the node or edge.

The properties of a style belong to every item of that style: see the [Designer](/docs/designer/#description-and-properties).

### Put on one rank

For a node mapping. When it is **On**, the mapping makes no nodes: it makes one line that tells Graphviz to put the nodes of its rows level
with each other. The pill reads `rank=same`. See [Align nodes on a rank](/docs/sql-extensions/ranks/).

- Choose the rank as Graphviz spells it: `same`, `min`, `max`, `source` or `sink`.
- **One for each value of** a column makes a rank for each of its values, such as one for each year. Left at **(choose a column)**, every row goes on one rank.
- Only **Item** and the filter are used, so the other fields and sections are hidden while it is on. Their values are kept, and come back when it is turned off.
- Put the line after the mappings that make its nodes. Graphviz does not line up nodes that are in different clusters.

### Link each row to the one before

For an edge mapping. When it is **On**, each row becomes an edge from the row before it, so a list becomes a chain. The pill reads
`CREATE EDGES`. See [Chain nodes with edges](/docs/sql-extensions/chaining/).

- The **Item** of each row is linked to the **Item** of the row before it, so it is the column that names the things you want to link, such as the stations of a railway line. While the Item has no column, the section says so, and a press on its line takes you to the Item.
- **Related item** is hidden, because the row before is the other end. **Label**, **Style name** and the rest describe the edge that ends at the row.
- The order of the rows is the order of the chain, so choose it with **Sort the rows**.
- **Start a separate chain for each value of** a column makes a chain for each of its values, such as one for each line of a railway. That column splits the rows into chains; it is not the column that names the items.
- **Group into clusters** stays: each edge is drawn in the clusters named by the row it ends at. A chain for each year, with a cluster for each year and a cluster for each quarter inside it, needs one mapping. See [Chain nodes with edges](/docs/sql-extensions/chaining/).

### Make one for each number

For a node mapping, and for an edge mapping that links each row to the one before. It makes a node, or an edge, for every number of a range,
such as each year from 1965 to 1995, so a timeline has no gaps. The pill shows the two ends. See [Enumerate values](/docs/sql-extensions/enumerate/).

The section is a sentence, with a row for each gap: **From** a number, **to** a number, **by** a step. A line above the rows says what the range makes, such as **Makes 1965, 1966, 1967 … 1995 (31 in all).**

- Each end has a list of its own: **a number** (type it in the box), **the lowest value in** a column, or **the highest value in** a column. The last two take the smallest or the largest number found in the column, such as the earliest year.
- The step is 1 when it is empty. A negative step counts down: from the highest to the lowest by `-1`.
- The fields take text with `{step}` in it, such as `{step}` for the **Item** and `Year {step}` for the **Label**. Turning the section on puts `{step}` in the Item for you, and turning it off gives your column back. A field that uses a column stops the **Save**, and the message names it. The **Example** lines show the first number.
- With two typed numbers no file is read, and the filter is hidden. With a column, the filter decides which rows give the range, and a row whose value is not a number is left out.
- **Use each Item only once**, **Sort the rows**, **Group into clusters** and a chain's **Start a separate chain for each value of** are hidden while it is on.

Two mappings make the backbone of a timeline: a node mapping that makes a node for each year, and an edge mapping that links each row to the
one before and makes an edge for each year, so the years follow in order.

## Saving

::: warning Save does not run the script
**Save** writes the mapping as a line of the script. The editor says **Added mapping "name". Run it on the SQL tab.** (or **Updated**), with a
**Run SQL** button that runs the script now and one that goes to the SQL tab.
:::

The save is one step that **Undo** takes back.

After a save, a red notice across the top of the tab says that **The SQL or its values have changed since the rows were made**, with a **Run SQL** button. It shows after the very first save in a project that has not been run, too, so a first mapping is not left waiting for a run that nobody told you about. It goes when the script is run, and when another project is opened. Ticking **Cluster together with the mapping above** counts as a change to the script, though the statement is the same.

### The name is the key

A line beside the button says what will happen before you press it: **Will add a new mapping**, or **Will update** the one of that name, as for a style in the Designer.

- Names are matched without regard to capitals and repeated spaces.
- To keep the old mapping and make a copy, change the name and save.
- A name that belongs to a mapping of the other kind is refused.
- To turn a node mapping into an edge mapping, change the toggle. The editor then treats it as a new mapping, with its name cleared, and the saved one is left alone.

### The styles check

If the mapping names styles that are not on the [Styles](/docs/styles/) tab, **Save** shows them in a table, with their type and the number of rows that use them.
The names are read from the whole column and only from the rows the filter keeps, and capitals are ignored.

| Button | Action |
| --- | --- |
| **Add them and save** | Adds the styles with an empty format, so Graphviz draws them with its default look until you format them on the Styles tab or in the Designer. |
| **Save without adding** | Saves the mapping. Rows that name a missing style are marked on the Data tab. |
| **Cancel** | Returns to the editor and saves nothing. |

- Removing a mapping later does not remove the styles it added.
- A style name that contains a counter such as `{clc}` is made when the script runs, so it is not checked.

## Edges and the nodes they join

A graph from a table of relationships is usually three mappings from one sheet. Take a sheet of employees with an `employee_id` and a `manager_id`:

1. **Edge:** Item is `employee_id`, Related item is `manager_id`. Save.
2. **Node:** press **Node**. The name is cleared and the fields stay. Save. These are the people.
3. **Node:** change the Item to `manager_id`. Save. These are the managers, and a person with no manager is skipped.

With **Use each Item only once** on, a node that appears in both is made once. The first mapping needs no file window again.

Move the mappings next to each other with the up and down buttons, then run the script on the SQL tab.

## Placeholders

**Placeholder**, the third button at the top, makes a placeholder instead of a mapping: a name, a value and, if you like, a prompt. It writes a
`SET PLACEHOLDER` line, as on the SQL tab, and the pill in the list says **Placeholder**.

The name can then be used in braces, such as `{year}`, in a filter value and in any statement after it.

| Field | What it is |
| --- | --- |
| **Value** | Used when the script runs. |
| **Prompt** | A sentence that says what the value is, such as "Start from employee ID". It is written as a `--` comment above the line, and leaving it empty shows the name. |
| **List** | A list that gives the choices of the placeholder, to pick from in the left pane in place of a box to type in. See [Lists](#lists). |
| **Allow several values** | Lets the person choose more than one choice from the list. The value is then a comma list, such as `Bakerloo,DLR`, which a filter set to "is one of" reads. |

- **Clicking a node in the diagram chooses this** lets a click on a node of the diagram set the value and run the script again. Choose **All nodes**, or **Only nodes of these styles** and tick the styles. Only one placeholder can have it. See [Let a click choose the value](/docs/placeholders/#let-a-click-choose-the-value).
- A new placeholder goes at the **top** of the script, because only the lines after it see the value. Move it with the buttons if you want it elsewhere.
- A placeholder written by hand on the SQL tab is in the list too, and can be edited here.

See [Placeholders](/docs/placeholders/) for how they work.

## Lists

A **list** gives a placeholder its choices. In the [left pane](/docs/left-pane/#a-box-that-has-a-list) and in [Simple mode](/docs/simple-mode/), a placeholder that points to a list shows
its choices to pick from, in place of a box to type in, so nobody has to type an employee ID or an application name exactly. The person sees a name, and the script gets its value: a list
can show `Aaden Barber · Service Manager` and pass `EID-0620`.

<img class="shot shot-light" src="/shots/mappings-list-light.png" alt="The Mappings tab with the list People leaders open in the editor: its choices come from the employees sheet, the value is the employee ID, and the display is the name and the job title. The Lists section is under the mappings">
<img class="shot shot-dark" src="/shots/mappings-list-dark.png" alt="The Mappings tab with the list People leaders open, in the dark theme">

**List**, the last button of the row after **Make:**, makes one. A list has a **Name**, and its choices are either **From data** or **Typed**.

| Choices | Fields | Use it for |
| --- | --- | --- |
| **From data** | The file and sheet, with **Change file...**. **Value** is what the script gets, and **Display** is what the person sees; each is made of columns and text, as the fields of a [mapping](#fields-made-of-several-columns) are, and a blank **Display** shows the value. | The employees, the applications or the tube lines of a spreadsheet. |
| **Typed** | **Entries**, separated by commas, as a validation list in Excel is typed. `TRUE, FALSE` makes two. `1=High, 2=Low` shows **High** and passes `1`. An entry with a comma in it goes in double quotes. | A few fixed choices, such as the levels to go up, or TRUE and FALSE. A typed list needs no data file. |

A list from data has three sections that open, as the editor of a mapping does:

- **Only use some rows** keeps the rows that meet a condition, such as only the people leaders. A list cannot use a placeholder in its filter.
- **Sort the choices** puts them in the order of a column. With none chosen, they are in the order of their display.
- **Add entries** puts typed entries **Before** and **After** the choices from the data. `*=(All)` adds a choice that shows **(All)** and passes `*`, which a filter set to "is one of" reads as every row.
- **The query that reads the choices** shows the SQL, read-only.

Each choice is shown once, however many rows hold it, and a blank one is left out. A very long list shows its first 5,000 choices, and says so.

::: info A list is not part of the script
A list does not appear on the [SQL](/docs/sql/) tab and does not run with the script. It is kept in a section of its own in the project, and read when the left pane needs its choices.
:::

- **The Lists section**, under the mappings, holds every list, with the sheet it reads or the number of its entries. Click a row to open it. It is not in the order of the script.
- **A list has its own file.** With none named, it reads the file the project reads, the one chosen in the **Data source** list, or in Simple mode the one the person chooses. A bare file name is looked for in the data folder, and a full path is read where it says.
- **To rename a list,** change its **Name** and save. The placeholders that point to it follow, in one step that **Undo** takes back. Two lists cannot have the same name.
- **To delete a list,** press the minus on its row. If placeholders use it, the program asks first, and they go back to a box to type in.
- A list is used by a placeholder: choose it in the **List** box of the [placeholder form](#placeholders). See [Choose from a list](/docs/placeholders/#choose-from-a-list).

## Unsaved changes

What you are editing is kept when you go to another tab and come back.

If you click another mapping in the list while the editor holds changes that were not saved, the program asks **Discard your changes?** and does nothing until you answer.

Closing the program while the editor holds changes that were not saved asks first, too: they are not part of the project until you save the mapping.

## Changing the SQL by hand

A mapping is data on its line of the script. The SQL is made from it, and **it is never read back**.

::: warning Editing a mapped line by hand ends the mapping
If you edit the SQL of a mapped line on the SQL tab, the line becomes plain SQL, and the mapping is gone, because the form could no longer say what
the SQL means. A project that is opened with a line that was changed outside the Mappings tab, for example in a text editor, says which lines became plain SQL.
:::

- The **pencil** on a mapped line of the SQL tab opens it in the Mappings tab.
- To change a mapped line freely, press **Convert to plain SQL...** in the editor. The line keeps its SQL and stops being a mapping, so the Mappings tab can no longer open it. **Undo** brings it back.

That is the way out for someone who has outgrown the form.

## A first project

A new project, with nothing on the Data tab, shows a card that says **Starting from a spreadsheet?**, with a button to start.

- Closing it, or saving a first mapping, hides it for good on that computer. It is kept on the computer and is not part of the project.
- The checkbox **Show the invitation on an empty project**, under **On this computer** on the [Settings](/docs/settings/) tab, brings it back.

## What the tab does not do

- It does not run the script, draw a diagram, or show the result. Those are the SQL, Data and Diagram tabs.
- It does not combine repeated rows, such as a count or a total on an edge. Write that in SQL, after the mapping has made the first part. Press **Convert to plain SQL...** to start from the mapping's own statement.
- It does not read a file with no heading row as such. The first row is always the column names.
