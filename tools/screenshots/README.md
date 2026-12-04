# Sample projects for the screenshots

The projects the pictures in `content/public/shots/` are taken from. How the pictures are taken is in the app repository, `docs/website.md`, under "The screenshots".

| Folder | Used for |
| --- | --- |
| `order-process/` | `full-app`, `data`, `data-graph`, `home-data`, `find`, `styles`, `dot`, `diagram`, `designer`, `properties`, `knowledge-graph` and the other pictures of the Order process rows |
| `order-process-sql/` | the SQL pictures: a copy with four lines against `steps.xlsx` |
| `staff/` | the left pane, Simple mode, Mappings and sharing pictures: `staff.csv`, a `{dept}` placeholder and two mappings |
| `timeline-clusters/` | a chain in clusters: `timeline.xlsx` and one edge mapping, sorted by year and quarter, that makes a cluster for each year with a cluster for each quarter in it, and the events linked in order through them (the project has an empty data folder, like the others, so it reads the file beside it) |

- **This is not the example on the site.** The example (`content/public/examples/order-process-by-hand/`) names its cluster `cluster_Warehouse {` on purpose. Here row 6 is a bare `{` with `Warehouse` in the Label cell, `Warehouse Begin` has no `label`, and `Step` has its description and properties. Pictures taken from a copy of the example show the other form.
- Copy a folder to a public place such as `C:\Users\Public\Documents\Graph Modeler\` and open the copy, so that no private folder shows in a picture. Do not open the files here: saving a project in the app rewrites it with the app's own settings.
- If a picture needs the sample changed, save the project in the app, then copy the saved file back here in the same commit as the pictures.
