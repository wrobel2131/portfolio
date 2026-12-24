# Local portfolio preview

Run `node design-concepts/widget-shelves/build.mjs` from the repository root. Serve the root directory locally and open [/design-concepts/widget-shelves/](index.html). The generator uses the real portfolio pages, artwork, translations, theme preferences and motion code from `journey-mockup`. It writes only the ignored preview HTML files beside this README.

## Projects

The home shelf shows the first three projects and Contact. Hover or focus **See all projects** to preview the current bookcase. Click it to move to [#projects](index.html#projects) on the same canvas. Reloading preserves the section. Escape returns from a case study to the section it was opened from.

The bookcase uses the original project widgets, captions and previews. Projects fill the top row from left to right, then continue on the next row. The second row stays available for dragging even when only three projects exist. Drag with a mouse, hold and drag on touch or press Alt and an arrow key on a focused widget. **Reset positions** restores the original arrangement.

### Compare project layouts

Open the [interactive comparison](index.html?compare=1#projects) to try the same three project widgets in each setting. Use the controls or keys 1–4. The homepage preview follows the selected setting. Each layout also has a direct link without comparison controls.

1. [Trail](index.html?projects=map#projects) connects the widgets along a mountain trail. Moving a project reshapes the path.
2. [Orbit](index.html?projects=orbit#projects) places them around a ringed planet.
3. [Exhibit](index.html?projects=exhibit#projects) lights each project on a museum plinth.
4. [Bookcase](index.html?projects=bookcase#projects) keeps the original shelves.

## Contact

The [normal contact page](index.html#contact) uses Route, with the original social links along a paper plane’s flight path. The [layout comparison](index.html?compare=1#contact) adds a switcher only on Contact. Select a layout with the buttons or keys 1–6. Switching layouts resets the social widgets to their original positions.

1. [Clips](index.html?scene=clips#contact) hangs each widget from a line on a colored card.
2. [Desk](index.html?scene=desk#contact) puts the links on a writing desk with labels on its drawers.
3. [Route](index.html?scene=route#contact) places the links along a paper plane’s flight path. Drag a widget, hold and drag on touch or press Alt and an arrow key to reshape the route. The links keep their original sequence.
4. [Studio](index.html?scene=studio#contact) groups the links in pairs on staggered shelves.
5. [Islands](index.html?scene=islands#contact) gives each link a floating platform.
6. [Windows](index.html?scene=windows#contact) frames the links in pixel arches.
