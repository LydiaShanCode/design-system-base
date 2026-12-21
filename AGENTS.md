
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
