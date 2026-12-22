
## Design system controls

- Never use native HTML `<select>` elements, including in examples, prototypes, or brand-specific UI. Use the shared `Dropdown` built on `Menu` for single selection and `Menu` for actions.
- If a control is missing, add and document it in design-system-base for all brands before using it. Keep Imprint's copy in sync.

## Text editing

Use inline WYSIWYG rich text editing for authored content. Edit directly on the rendered surface, keep common formatting in a compact contextual toolbar, and put advanced settings behind a disclosure. Do not use a separate large properties panel for writing. Use the shared RichText component across brands.

## Sound UI

- Use `@web-kits/audio` (https://audio.raphaelsalaja.com/) for every UI sound. Do not use `<audio>` elements, other sound libraries, or raw Web Audio code.
- Play sounds through `useUISound('<name>')` inside `SoundProvider`, both from design-system-base. Do not use `@web-kits/audio/react`: its provider needs React 19. If a sound is missing, add it to `src/sounds.ts` and document it on the Sound UI page for all brands before using it. Only use published Raphael Salaja presets from https://audio.raphaelsalaja.com/library. Never generate or compose custom UI sounds. Preserve original definitions and adjust playback volume only. If no preset fits, stay silent.
- Sound is opt-in. Ship a visible setting to turn it on and off, keep it off until the user turns it on, and keep the provider's reduced-motion behaviour.
- Sound only confirms a deliberate action: toggles, opening and closing, sending, completing, errors and notifications. Never play sound on hover, focus, scroll, typing or page load.
- Sound is never the only feedback. Every sound pairs with a visible change.
- Keep sounds short and quiet: gain at or below 0.3 and about 250 ms or less.

## AI iconography

Never use sparkle icons or sparkle glyphs to represent AI, assistants, or AI-powered actions. Choose an icon for the specific task, such as a speech bubble for chat, or use a clear text label alone.

## List dividers

Keep row dividers straight and independent of rounded interactive surfaces. Use a separate element or pseudo-element between rows, aligned with the content. Never apply a divider border directly to a rounded button. Omit adjacent dividers when a selection surface already separates the row.

## List hierarchy and surface states

- Start with typography for summary metrics. Raise a group when it needs emphasis.
- Keep resting rows flat, hover faint, press briefly recessed and selection persistent. Give keyboard focus a distinct outline.
- Start with 2–4px between rounded interactive rows so adjacent states stay separate.
- Check badges on recessed surfaces. Adjust the local fill to preserve contrast while retaining the default badge elsewhere.
- Give primary labels more weight than secondary details such as SKUs.
- Match meter and badge status cues. Keep the meaning readable without color.
- Pair each documented list rule with labeled Avoid and Prefer screenshots in Foundations → Surface elevation.
