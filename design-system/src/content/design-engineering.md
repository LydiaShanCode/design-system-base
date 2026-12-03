# Design engineering

Tips and code snippets that make product design feel better in the browser. One section per tip, newest at the bottom, each with its source.

## Don't read and write layout in the same loop

Every `offsetHeight` you read after changing a style makes the browser redo the whole layout. In a masonry grid that's one layout per item, and 160ms per frame.

Read all heights first, then set all styles. One layout, 4ms.

```ts
// 1. Read every height first (one layout)
const hs = items.map((el) => el.offsetHeight)

// 2. Then write every style (no forced re-layout in between)
items.forEach((el, i) => {
  el.style.gridRowEnd = span(hs[i])
})
```

- Applies to any layout read: `offsetHeight`, `offsetWidth`, `getBoundingClientRect()`, `scrollTop`, `getComputedStyle()`.
- `span()` is your own helper that turns a height into a grid row span.

Source: [Gabriel (@gabriell_lab), 2026-11-23](https://x.com/gabriell_lab/status/2124867210258563232)

## Hunt layout shift on a slow, cold load

Content that jumps when fonts, images or data arrive is invisible on your own machine: warm cache, fast connection, local fonts. Load every page on Slow 4G with the cache disabled, at 390px and 1440px, and watch it assemble. Then click through the main flows, since the shifts that make people tap the wrong thing happen after load.

Fix the cause, never the symptom. Hiding, fading or delaying content just makes a slower jump.

```css
/* Reserve space before media arrives */
img, video { aspect-ratio: 16 / 9; width: 100%; height: auto; }

/* Numbers that update shouldn't change width */
.count, .price, .timer { font-variant-numeric: tabular-nums; }

/* Keep the page still when a dialog hides the scrollbar */
html { scrollbar-gutter: stable; }
```

- Skeletons should be the same size as the content they stand in for.
- Watch for after-input shifts: error text pushing a button down, "Copied!" resizing its button, bold-on-hover.
- Movement the user asked for right then (opening an accordion) isn't a shift.
- The full workflow is the `/fix-layout-shift` skill: `npx skills@latest add emilkowalski/skills --skill fix-layout-shift`. It records each shift and a before and after video of every fix.

Source: [Emil Kowalski (@emilkowalski), 2026-12-02](https://x.com/emilkowalski/status/2128144147479708045), expanding his [prompt from 2026-12-01](https://x.com/emilkowalski/status/2127799873571336547)
