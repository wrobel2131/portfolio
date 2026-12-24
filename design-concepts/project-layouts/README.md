# Homepage project layouts

Run `node design-concepts/project-layouts/build.mjs` from the repository root, then open the generated [index.html](index.html) in a browser. The file loads the local portfolio assets, so keep it in this directory.

The build adds the comparison tools to a copy of the homepage. It leaves `journey-mockup/` and the deployment unchanged. Rebuild after changing the homepage HTML or the switcher markup.

| Key | Layout |
| --- | --- |
| 0 | Current homepage |
| 1 | Shelf |
| 2 | Row |
| 3 | Folder |
| 4 | Trail |
| 5 | Split |
| H | Hide or show controls |

Use the information button for design notes. Selecting a layout again resets the widgets after dragging. The portfolio language switch also translates the comparison tools.

When serving the repository root locally, open `/design-concepts/project-layouts/?layout=trail` to start with a particular layout. The other layout names work in lowercase. The portfolio keeps its usual links to individual projects.
