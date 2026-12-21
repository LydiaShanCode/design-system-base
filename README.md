# design-system-base

Base is a calm, keyboard-first design system in the style of Linear: warm-neutral grays, Inter Variable, black as the primary (near-white in dark), light and dark themes.

- `src/` holds the tokens (`tokens.css`) and the React primitives, exported from `src/index.ts`.
- `design-system/` is the docs site, which renders those components directly.

```bash
npm install
npm run dev     # docs at http://localhost:5190
npm run build   # typecheck and build the docs
```

```tsx
import { Button } from 'design-system-base'

<Button variant="primary">Create issue</Button>
```

## Brands

Choose [Aero](http://localhost:5190/#/aero) or set `data-brand="aero"` for translucent window frames and glossy controls. Use `var(--aero-sky)` as the backdrop and `.aero-glass` for the frame. Keep long text on `var(--bg-surface)`.

Base remains the default. Use `data-brand="quiet-luxury"` on the document root for the tonal palette, softer elevations and inset controls. Use `data-theme="dark"` independently. The selector writes only the brand preference to local storage.

```tsx
import { BrandSwitcher, useBrand } from 'design-system-base'

function Preferences() {
  const choice = useBrand('studio-brand', 'quiet-luxury')
  return <BrandSwitcher {...choice} />
}
```

See [Quiet Luxury](http://localhost:5190/#/quiet-luxury) for live comparisons, colors and material classes. Use `.ql-deboss` and `.ql-emboss` for decorative marks, `.ql-editorial` for display typography, and `.ql-recess`, `.ql-elevate` and `.ql-grain` for surfaces. Keep functional labels in the semantic text colors.
