---
name: ui-polish-checklist
description: A one-page pass/fail checklist for "why does this UI feel cheap?", synthesised from Emil Kowalski's (ex-Linear) timing, easing and polish rules. Use for a quick final sweep of a component or screen before shipping. For the full philosophy use emil-design-eng; for a strict motion audit use review-animations; for a full layout-shift hunt use fix-layout-shift.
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

## 9. Layout shift
- [ ] Checked on Slow 4G with the cache off, at 390px and 1440px. A fast warm load proves nothing.
- [ ] Images, video, embeds and avatars have set dimensions or `aspect-ratio`, so space is reserved before they arrive.
- [ ] Web-font fallbacks are metric-matched, so the swap doesn't reflow text.
- [ ] Counters, prices, timers and timestamps use `tabular-nums`, so the text around them stays put as they update.
- [ ] Skeletons are the same size as the content they stand in for.
- [ ] Nothing shifts after interaction: error text doesn't push the submit button, "Copied!" doesn't resize its button, hover doesn't bold or add a border, dialogs don't jump the page when the scrollbar hides.
- [ ] Each shift is fixed at its cause. Never hide, fade or delay content to mask a jump.
- [ ] Expected movement (opening an accordion, adding an item) is not a finding.

For a full hunt across every route and flow, with before and after videos, run `fix-layout-shift` (Emil Kowalski, [Dec 2, 2026](https://x.com/emilkowalski/status/2128144147479708045)).

## Why it matters
Users rarely name a 160ms curve, but they feel cheap UI. When working software is everywhere, taste is the moat, and taste is trained: use the best apps daily and work out why their details feel right, past "vibes".
