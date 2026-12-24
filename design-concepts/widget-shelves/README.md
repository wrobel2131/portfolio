# Local portfolio preview

Run `node design-concepts/widget-shelves/build.mjs` from the repository root. Serve the root directory locally and open [/design-concepts/widget-shelves/](index.html). The generator uses the real portfolio pages, artwork, translations, theme preferences and motion code from `journey-mockup`. It writes only the ignored preview HTML files beside this README.

## Projects

The home shelf shows the first three projects and Contact. Hover or focus **See all projects** to preview the current project layout. Click it to move to [#projects](index.html#projects) on the same canvas. Reloading preserves the section. Escape returns from a case study to the section it was opened from.

Museum is the default project view. It uses the homepage’s original project icons, labels and previews. The optional bookcase fills from the top left. Drag with a mouse, hold and drag on touch or press Alt and an arrow key on a focused widget. **Reset positions** restores the original arrangement.

### Compare project layouts

Open [Museum with six projects](index.html?compare=1&projects=museum&count=6#projects). Select 3–9 projects and switch layouts with the buttons or keys 1–5. The comparison remembers both selections in the link. Dragging also works for the clearly labeled examples. Clicking one explains that it is a demo.

The homepage always shows the three real projects. Hovering over **See all projects** shows a miniature of the selected arrangement. The examples are available only in comparison mode. Each direct link below uses real projects only.

1. [Trail](index.html?projects=map#projects) connects the widgets along a mountain trail. Moving a project reshapes the path.
2. [Exhibit](index.html?projects=exhibit#projects) places spotlights above individual plinths.
3. [Museum](index.html?projects=museum#projects) fills the space below the navigation bar. The title sits above the exhibits. The lamps cast warm light in the light theme. The dark theme switches them off and reveals a night sky.
4. [Orbit](index.html?projects=orbit#projects) places the widgets around a ringed planet.
5. [Bookcase](index.html?projects=bookcase#projects) keeps the original shelves.

Throughout the preview, text and artwork share one 140 ms crossfade when switching themes. With reduced motion or without browser support for view transitions, both switch immediately.

## Contact

The [normal contact page](index.html#contact) uses Route, with the original social links along a paper plane’s flight path. The [layout comparison](index.html?compare=1#contact) shows a separate switcher on Contact. Select a layout with the buttons or keys 1–6. Switching layouts resets the social widgets to their original positions.

1. [Clips](index.html?scene=clips#contact) hangs each widget from a line on a colored card.
2. [Desk](index.html?scene=desk#contact) puts the links on a writing desk with labels on its drawers.
3. [Route](index.html?scene=route#contact) places the links along a paper plane’s flight path. Drag a widget, hold and drag on touch or press Alt and an arrow key to reshape the route. The links keep their original sequence.
4. [Studio](index.html?scene=studio#contact) groups the links in pairs on staggered shelves.
5. [Islands](index.html?scene=islands#contact) gives each link a floating platform.
6. [Windows](index.html?scene=windows#contact) frames the links in pixel arches.
