# Interactive portfolio studies

Run `node design-concepts/widget-shelves/build.mjs` from the repository root. Open the generated [homepage](index.html) locally, or serve the repository root and visit `/design-concepts/widget-shelves/`. The study reuses the portfolio’s artwork, original pages, widget motion, theme and language settings. The build leaves the deployment directory untouched.

## Homepage and Contact

About me starts centered on screens up to 650px wide and retains its desktop position on wider screens. The greeting and drag behavior are unchanged. The pinned note marks the recent projects. A wider gap separates them from Contact on the right. Open Contact to try **Studio**, **Islands** and **Windows** using the toolbar or keys 1–3. Choosing a scene restores the social widgets to their original positions. Use H to hide or restore the toolbar.

Choose a total of 3–9 projects. The first three entries open their existing case studies. The remaining six use labeled examples so you can test larger collections.

Use **Edit shelf** to try either arrangement.

- **Featured three** keeps three projects on the homepage. Deselect a numbered item, select a replacement and apply. The numbers show the display order.
- **Paged shelf** balances projects across rows of up to four items on wider displays or three on smaller ones. Use the arrows, swipe or choose a page directly. Holding an icon still starts a drag.

## Project index

Hover or focus **See all projects** to preview the current collection. Activate it to move down the same canvas to [#projects](index.html#projects). Reloading keeps you in that section. Escape returns from a case to the section you used to open it.

Try **Bookcase**, **Gallery** or **List** with the toolbar or keys 1–3. The bookcase uses the homepage’s hover previews and draggable widgets. Switch themes to compare pale oak on light paper with walnut on the dark background. Nameplates keep the current text color when moved. Drag with a mouse, hold and drag on touch, or use Alt and an arrow key on a focused widget. **Reset positions** restores the arrangement. Moving widgets only affects this session. Stars in Gallery and List identify the featured selection.

When served locally, the URL records the scene, count, shelf mode, picks and layout. Try [three featured projects](index.html?count=9&mode=featured&picks=1,2,3) or [nine projects on the bookcase](index.html?count=9#projects). The old `projects.html` link redirects to this canvas.
