---
description: "Build the rows of your graph from SQL queries over Excel and LibreOffice workbooks, CSV files, and Access or SQLite databases."
---

# The SQL tab

The SQL tab builds the rows of the Data tab from queries, so a graph can come from data you already keep in a spreadsheet, a CSV file or
a database file. **Run SQL**, in [the left pane](/docs/left-pane/#run-sql), runs the lines in order and replaces the rows of the Data tab, as one step that **Undo** puts back. While this tab is open, **Ctrl+Enter** does the same.

<img class="shot shot-light" src="/shots/sql-light.png" alt="The SQL tab after a run, with a mark beside each line">
<img class="shot shot-dark" src="/shots/sql-dark.png" alt="The SQL tab in the dark theme">

Each line of the script is a command or a query: a `SELECT`, or a `WITH` that leads to one.

The buttons at the end of a line move it up or down, add a line below it, or delete it. Drag the six dots in front of them to move a line
further in one go; a line shows where it will go, and **Esc** puts it back.

::: tip You do not have to write the lines
The [Mappings](/docs/mappings/) tab makes a line from the columns you choose, and the pencil on such a line opens it there. This tab is where the script is run.
:::

## Where the data comes from

| Format | Extension | How Graph Modeler reads it | Key caveats |
| --- | --- | --- | --- |
| Excel and LibreOffice workbooks | `.xlsx`, `.ods` | Each worksheet is a table named after it, and its first row gives the column names: `FROM [Steps$]` or `FROM [Steps]`. | A workbook that ONLYOFFICE or LibreOffice saved as `.xlsx` is read like any other. |
| CSV and TSV files | `.csv`, `.tsv` | The file is one table, named after the file, and its first row gives the column names: `FROM [orders]` for `orders.csv`. | A statement cannot join two CSV files (see below). |
| Access databases | `.mdb`, `.accdb` | Each table is a table, with its own column names: `FROM [timeline]`. | Only the tables are read: no saved queries, linked tables or password-protected databases. |
| SQLite databases | `.sqlite`, `.sqlite3` | Each table is a table, as the file has it. | None. |
| Apple Numbers | `.numbers` | Not read. | Export the file to Excel or CSV first. |

::: info Apple Numbers files
In Numbers, choose **File**, **Export To** and **Excel** (or **CSV**), and give the exported file to Graph Modeler. Each table of the Numbers
document becomes a sheet of the workbook.
:::

For every format:

- **No Excel needed.** On Linux a LibreOffice spreadsheet, a workbook saved as `.xlsx` or a CSV file all work.
- **Your files are safe.** Queries run on SQLite and cannot change the file or any other file.
- **Short file names are found.** A file name that is not complete is taken from the folder the project is saved in.

### How a CSV file is read

CSV is text with one record on each line, which is what Salesforce, ServiceNow and most reporting tools export. It can come from any
program on any system, so Graph Modeler works out how it was written:

| Part of the file | How Graph Modeler reads it |
| --- | --- |
| The characters | UTF-8, with or without a byte order mark; UTF-16, which is what Excel's "Unicode text" saves; or, when a file is not valid UTF-8, the Windows code page that older programs write. |
| The delimiter | A comma, a semicolon (used where the decimal mark is a comma), a tab or a bar, found from the first lines of the file. A `.tsv` file is always cut at tabs. |
| Number columns | A column in which every cell is a number holds numbers, so they can be added and compared. |
| Text columns | Any other column is text, so a code such as `00501` keeps its leading zeros, and so does a number written with a decimal comma, such as `10,5`. |
| Empty cells and dates | An empty cell is empty, and a date is text, as written in the file. |

::: warning A statement cannot join two CSV files
A CSV file is one table, and a statement runs against one file. To join tables, keep them as sheets of one workbook or as tables in one database.
:::

A script can still use several CSV files, one on each line. The rows the lines produce are put together on the Data tab.

### A file that is too big

A spreadsheet, CSV or TSV file with more than about 5 million cells, the rows times the columns, is not read. Graph Modeler says so, in place of running out of memory, with a message
such as **This workbook has about 6,000,000 cells, which is more than Graph Modeler can read at once. Try a smaller export, or save only the rows you need to a new file.** A CSV file is
named by its rows and columns instead. Access and SQLite files have no such limit.

### Which file a line uses

The first of these that applies:

1. The **Data File** on the line itself.
2. The file named on the last `SET DATA FILE` line above it.
3. The file chosen in the **Data source list** on the toolbar, in the folder chosen beside it.
4. No file. The statement then has no tables, which is enough for `SELECT 'node' AS [Item]`.

Naming the file on each line is how one script puts several files together. Run the same query against `Jan.xlsx` and then `Feb.xlsx`, or
take some columns from one file and some from another.

A file or folder on a network server (`\\server\share`) that the project names is [asked about](/docs/sharing/#a-project-from-someone-else)
before the app connects to it.

## Writing a query

Name the columns of the result after the columns of the Data tab, in any case and with or without spaces. A column with any other name is
ignored, unless it is one of the special columns under [Extensions](#extensions).

The columns are `Item`, `Label`, `External Label`, `Tail Label`, `Head Label`, `Tooltip`, `Related Item`, `Style Name`, `Attributes` and `Properties`.

```sql
SELECT [Step] AS [Item], [Kind] AS [Style Name] FROM [Steps$]
```

```sql
SELECT [From] AS [Item], [To] AS [Related Item], [Label], [Kind] AS [Style Name] FROM [Flows$]
```

These two lines, run against a workbook with a `Steps` sheet and a `Flows` sheet, make the graph in the screenshot. The first line
makes the nodes and the second makes the edges, and the rows come out in the order the lines are written.

### What a query can hold

- **`WITH`.** From version 1.1.0 a query can begin with `WITH`, which names a result for the rest of the query, or lets a result call itself to walk a hierarchy. See [Walk a tree](/docs/sql-extensions/tree-query/).
- **Comments.** Comments in front of a query, `-- ...` or `/* ... */`, are fine.
- **A row limit.** A statement returns at most 100,000 rows, and a query that would return more stops with a message that says so.

### Queries from the Excel tool

Queries written for the [Excel tool](/docs/from-excel/) this app grew out of mostly run unchanged.

| | |
| --- | --- |
| **Works** | `&` joins text, and double quotes can hold a string. The Jet functions `Len`, `Mid`, `UCase`, `LCase`, `Nz`, `CLng`, `CInt`, `CDbl`, `CStr`, `IsNumeric`, `Left`, `Right` and `Switch` are there. |
| **Does not work** | Some things Jet does and SQLite does not, such as `Format` and `DateDiff`. The message of the line says so. |

## Extensions

A `SELECT` can do more than fill the columns of the Data tab. Columns with special names, the **extensions**, make a query cluster its
rows, wrap its labels, count through a range, run a second query for each value of a first, or walk down a hierarchy.

They come from the [Excel tool](/docs/from-excel/), and a script that uses them runs here. `FOR EACH` is Graph Modeler's own. [SQL extensions](/docs/sql-extensions/) has a page for each.

| To do this | Use | Key columns |
| --- | --- | --- |
| Put rows in boxes inside boxes | [Group rows into clusters](/docs/sql-extensions/clusters/) | `CLUSTER`, `CLUSTER LABEL`, `SUBCLUSTER` |
| Wrap a long label | [Split long labels](/docs/sql-extensions/split-labels/) | `SPLIT LENGTH`, `LINE ENDING` |
| Keep an order, or give each cluster a style | [Number rows and clusters](/docs/sql-extensions/counters/) | `{rsc}`, `{clc}`, `{scc}` |
| Chain an ordered list | [Chain nodes with edges](/docs/sql-extensions/chaining/) | `CREATE EDGES`, `FOR EACH` |
| Draw an org chart or a route map | [Walk a tree](/docs/sql-extensions/tree-query/) | `TREE QUERY`, `WHERE VALUE`, `WHERE COLUMN` |
| Make a node for every year of a timeline | [Enumerate values](/docs/sql-extensions/enumerate/) | `ENUMERATE`, `START AT`, `STOP AT` |
| Put nodes level with each other | [Align nodes on a rank](/docs/sql-extensions/ranks/) | `CREATE RANK`, `RANK`, `FOR EACH` |
| Draw a group of rows for each year, team or customer | [Iterate query results](/docs/sql-extensions/iterate/) | `ITERATE`, `SQL FOR ID`, `SQL FOR DATA` |
| Join many rows into one label | [Concatenate values](/docs/sql-extensions/concatenate/) | `CONCATENATE`, `FIELD`, `ASSIGN TO` |

### An example of each

Each tab holds an example from the extension's own page, which explains it.

::: code-group

```sql [Clusters]
SELECT [Name] AS [Item], [Region] AS [Cluster], 'Region: ' & [Region] AS [Cluster Label],
       'Region' AS [Cluster Style Name], [Area] AS [Subcluster]
FROM [people]
```

```sql [Split labels]
SELECT [Task] AS [Item], [Description] AS [Label], 14 AS [SPLIT LENGTH]
FROM [tasks$]
```

```sql [Counters]
SELECT [Name] AS [Item], 'sortv={rsc}' AS [Attributes],
       [Region] AS [Cluster], [Region] AS [Cluster Label], 'sortv={clc}' AS [Cluster Attributes],
       [Area] AS [Subcluster], 'sortv={scc}' AS [Subcluster Attributes]
FROM [people]
ORDER BY [Region], [Area], [Name]
```

```sql [CREATE EDGES]
SELECT [Step] AS [Item], TRUE AS [CREATE EDGES]
FROM [steps]
ORDER BY [Position]
```

```sql [TREE QUERY]
SELECT
  'SELECT [To Node], [From Node] AS [Item], [To Node] AS [Related Item]
     FROM [Routes$] WHERE [From Node] = ''{WHERE VALUE}''' AS [TREE QUERY],
  'A0'       AS [WHERE VALUE],
  'To Node'  AS [WHERE COLUMN],
  3          AS [MAX DEPTH]
```

```sql [ENUMERATE]
SELECT TRUE AS [ENUMERATE], 1 AS [START AT], 5 AS [STOP AT], 2 AS [STEP BY],
       '{step}' AS [Item], 'Year {step}' AS [Label], 'Year' AS [Style Name]
```

```sql [CREATE RANK]
SELECT [Name] AS [Item], TRUE AS [CREATE RANK], 'same' AS [RANK]
FROM [people]
WHERE [Region] = 'North'
```

```sql [ITERATE]
SELECT
  'SELECT DISTINCT [Year] AS [ID] FROM [shells$] WHERE [Year] IS NOT NULL AND IsNumeric([Year])' AS [SQL FOR ID],
  'SELECT [Shell] AS [ITEM], TRUE AS [CREATE RANK], ''same'' AS [RANK]
     FROM [shells$] WHERE [Year] = ''{id}''' AS [SQL FOR DATA],
  TRUE AS [ITERATE]
```

```sql [CONCATENATE]
SELECT
  TRUE AS [ITERATE],
  'SELECT DISTINCT [ContinentCode] AS [ID], [Continent] AS [Item], [Continent] AS [External Label],
          [Continent] AS [Label], ''Rectangle'' AS [Style Name]
     FROM [countries$]' AS [SQL FOR ID],
  'SELECT [Country] AS [Label] FROM [countries$] WHERE [ContinentCode] = ''{id}''' AS [SQL FOR DATA],
  TRUE    AS [CONCATENATE],
  'Label' AS [FIELD],
  'Label' AS [ASSIGN TO],
  '\n'    AS [SEPARATOR]
```

:::

## Writing a long statement

The grid shows each statement on one line, in color, and cuts it short. To see the whole statement, open it in its own box:

| Control | Action |
| --- | --- |
| Pencil in the **SQL Statement** cell, or a double click on the cell | Opens the box, with line numbers and the SQL in color, where a statement can run over several lines. |
| **Wrap text** | Wraps long lines so they can be read without scrolling. |
| **Save** | Keeps the statement. |
| **Cancel** | Leaves it as it was. |

<img class="shot shot-light" src="/shots/sql-edit-light.png" alt="The box for editing a statement, with a query written over several lines">
<img class="shot shot-dark" src="/shots/sql-edit-dark.png" alt="The box for editing a statement, with a query written over several lines in the dark theme">

## Commands

A **command** is a whole line of the script, such as `RESET` or `PUBLISH`. The special columns a `SELECT` can return are [extensions](#extensions).

| Line | What it does |
| --- | --- |
| `RESET` | Throws away the rows produced so far. |
| `SET DATA FILE` | The line's Data File is used for the lines after it. |
| `SET PLACEHOLDER name = value` | Puts `value` where `{name}` is written in the lines after it. |
| `SET CLUSTER LEVEL LIMIT = n` | Limits how many levels of clusters a query makes. |
| `PUBLISH` | Writes the files, as the Publish button does, with the rows produced so far. |
| `PREVIEW` | After the script, draws the diagram and shows the Diagram tab. |
| `PREVIEW AS KNOWLEDGE GRAPH` | After the script, shows the Knowledge Graph tab. |

### PUBLISH

```
PUBLISH                                  the chosen view, as the Write buttons say
PUBLISH ALL VIEWS                        every view, as the Write buttons say
PUBLISH AS KNOWLEDGE GRAPH               the chosen view, the Knowledge Graph only
PUBLISH ALL VIEWS AS KNOWLEDGE GRAPH     every view, the Knowledge Graph only
PUBLISH AS UNDIRECTED GRAPH              the chosen view, drawn undirected for this publish
PUBLISH ALL VIEWS AS DIRECTED GRAPH Q3   every view, drawn directed, with the file name prefix Q3
```

- **A file name prefix.** A word or words at the end are the prefix of the file name, for this publish only.
- **Several publishes.** A script can publish, `RESET`, make other rows, and publish again. If a file name has a counter, each publish takes the next number, so no line overwrites another.

## How each line went

A mark beside the **#** shows how a line ran, and fills in as the script goes.

| Mark | What it means |
| --- | --- |
| **Green box with a check** | The line ran. |
| **Amber box with an exclamation mark** | The line ran but has something to say. Hover over the mark to read it; it is also listed in the left pane, with its row number. |
| **Red box with a cross** | The line failed. Hover over it to read why; every failure is also listed in the left pane, with its row number. |
| No mark | The line is commented out, or left out by the filter. |

::: tip The usual amber mark
A `{name}` that no `SET PLACEHOLDER` line replaced. The query ran with the braces as written, and found nothing. `{view}` and `{project}` are not
marked, because they are filled in when the graph is drawn.
:::

<img class="shot shot-light" src="/shots/sql-warning-light.png" alt="The SQL tab with an amber mark beside the third line, which still has a {kind} in it that nothing replaced">
<img class="shot shot-dark" src="/shots/sql-warning-dark.png" alt="The same in the dark theme">

- A mark goes away when you edit its line, because nothing yet says whether the change put it right.
- The broom button takes every mark away.
- A line that is neither a query nor a command fails, and its message lists the commands.

## Filters

Each line can carry a tag in a **filter column**, and a script can have several filter columns. Choose a filter column and a tag, and only
the lines with that tag run; the others are skipped.

::: tip One script for several tasks
A project can have a column for each task it does, such as "weekly" and "audit", and one script holds them all.
:::

The controls are folded away behind the **Filters** button of the toolbar, to leave it quiet for the many scripts that have no filter.

| Control | Action |
| --- | --- |
| **Filters** button | Shows the filter controls, and folds them away again. The program remembers which way you left it. |
| The two lists beside it | The filter column and the tag. The button and its lists are one group, under the caption **Filters**. |
| Dot on the **Filters** button | A filter is on, because a filter limits what a run does. The button's tooltip says which tag. |

The buttons for the filter columns are under **Filter columns**.
