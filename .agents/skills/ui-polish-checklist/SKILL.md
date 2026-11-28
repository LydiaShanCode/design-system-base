---
name: ui-polish-checklist
description: A one-page pass/fail checklist for "why does this UI feel cheap?", synthesised from Emil Kowalski's (ex-Linear) timing, easing and polish rules. Use for a quick final sweep of a component or screen before shipping. For the full philosophy use emil-design-eng; for a strict motion audit use review-animations.
---

# UI polish checklist

Source: Emil Kowalski on why UI feels cheap (summary card shared by @1kartikkabadi1, Nov 2026). The deeper reasoning lives in `emil-design-eng`; this is the short version to run before shipping.

Go through each section. Every "no" is a finding. Report findings as a `| Before | After | Why |` table, the same format `emil-design-eng` uses.

## 1. Animate only what earns it
- [ ] Nothing a user triggers 100+ times a day animates (command menus, list selection, tab switches).
- [ ] Keyboard-triggered actions are instant. Motion makes shortcuts feel delayed.
- [ ] Power-tool surfaces open and close with no animation (Raycast is the reference).
- [ ] Every remaining animation has a job: feedback, spatial context or state change. Pure decoration is cut.

## 2. Easing
- [ ] No `ease-in` anywhere in UI. A slow start reads as lag.
- [ ] Entering and exiting elements use `ease-out`.
- [ ] `ease-in-out` only for things already on screen that move or morph.
- [ ] Default CSS curves are swapped for strong ones, e.g. `cubic-bezier(0.23, 1, 0.32, 1)`.

## 3. Duration (stay under 300ms)
| Element | Duration |
| --- | --- |
| Button press and hover | 100–160ms |
| Tooltip | 125–200ms |
| Dropdown and popover | 150–250ms |
| Anything standard | under 300ms (180ms feels much snappier than 400ms) |

- [ ] The first tooltip has a delay; tooltips opened next to it show with a 0ms delay.
- [ ] Loaders spin quickly. A faster spinner makes the same wait feel shorter.

## 4. Physics
- [ ] Nothing scales from `scale(0)`. Start at `scale(0.95)` with `opacity: 0`.
- [ ] Buttons get `transform: scale(0.97)` on `:active`.
- [ ] Popovers scale from their trigger (`transform-origin`). Modals stay centred.
- [ ] Awkward crossfades get a subtle 2px blur so the two states read as one morph.

## 5. Interruptibility
- [ ] Interactive motion uses CSS transitions or springs, not keyframes. Keyframes restart from zero mid-flight.
- [ ] Springs keep velocity when the user reverses a drag or presses Escape mid-motion.
- [ ] Drawers dismiss on flick velocity (above about 0.11) or distance, with friction past the bounds.
- [ ] Drags capture the pointer and ignore extra touch points.

## 6. Performance
- [ ] Only `transform` and `opacity` animate.
- [ ] No parent CSS variable is updated during a drag. That restyles every child.
- [ ] CSS animations are preferred under load, since they run off the main thread.

## 7. Edge cases
- [ ] Hover effects sit inside `@media (hover: hover) and (pointer: fine)`, so taps never stick.
- [ ] `prefers-reduced-motion` removes movement but keeps clear fades.
- [ ] Timers pause on hidden tabs (the Sonner pattern), and stacked items have no hover gaps.

## 8. Defaults and review
- [ ] The defaults are sharp out of the box. Most people never change config.
- [ ] Setup is one line where possible (mount `<Toaster />` once, call `toast()` anywhere).
- [ ] Watched at 2–5x slow motion in DevTools, then reviewed again the next day with fresh eyes.

## Why it matters
Users rarely name a 160ms curve, but they feel cheap UI. When working software is everywhere, taste is the moat, and taste is trained: use the best apps daily and work out why their details feel right, past "vibes".
