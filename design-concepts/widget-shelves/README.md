# Interactive portfolio studies

Run `node design-concepts/widget-shelves/build.mjs` from the repository root. Open the generated [homepage](index.html) and [project index](projects.html) locally, or serve the repository root and visit `/design-concepts/widget-shelves/`. Both entry points reuse the portfolio’s artwork, original pages, theme and language settings. The build leaves the deployment directory untouched.

## Homepage and contact page

Switch between **Studio**, **Islands** and **Windows** using the toolbar or keys 1–3. Press H to hide or restore the toolbar. Open Contact to see the same setting applied to the four existing social links. Clicking a scene again restores the personal and social widgets to their original positions.

Choose a total of 3–9 projects. The first three entries open their existing case studies. The remaining six use labeled examples so you can test larger collections.

Use **Edit shelf** to try either arrangement.

- **Featured three** keeps three projects on the homepage. Deselect a numbered item, select a replacement and apply. The numbers show the display order.
- **Paged shelf** balances projects across rows of up to four items on wider displays or three on smaller ones. Use the arrows, swipe or choose a page directly. Holding an icon still starts a drag.

## Project index

**See all projects** opens a new tab. Try **Library**, **Gallery** or **List** with the toolbar or keys 1–3. Stars identify the featured selection. The original cases return to the same index and layout.

When served locally, the URL records the scene, count, shelf mode and numbered picks. The index also records its view. Example links are [three featured projects](index.html?scene=studio&count=9&mode=featured&picks=1,2,3) and [gallery](projects.html?count=6&view=gallery). These are preview settings. No changes are saved to the published portfolio.
