---
name: spacing
description: Load before building or editing any UI with Base. Picks every gap, margin and padding from Base's semantic spacing tokens, so spacing stays consistent across the product.
---

# Spacing in Base

A scale is not a rule. Never pick a spacing value by feel, and never use an in-between value (12px, 20px, 6px) for a gap. Name the space by its job, and the size follows.

## Gaps between elements

For each gap, read the markup and ask these questions in order. Stop at the first yes.

1. Are they two parts of the same fact, like a title and its subline? Use `--space-fact` (2px).
2. Does one label the other, like an icon and its label or a label and its field? Use `--space-label` (4px).
3. Are they siblings in one group, like list items or buttons in a row? Use `--space-sibling` (8px).
4. Are they different groups? Use `--space-group` (16px).
5. Are they different sections? Use `--space-section` (24px).
6. Are they different regions of the page, like the sidebar, header and main content? Use `--space-region` (40px).

## Container padding

- Cards: `--pad-card` (16px)
- Modals and dialogs: `--pad-modal` (24px)
- Large modals: `--pad-modal-lg` (32px)

The gap between blocks inside a container matches its padding.

## Rules

- Use the tokens (`var(--space-group)`), not raw pixel values.
- Optimize for the whole product, not just the screen in front of you. The same pattern gets the same spacing everywhere.
- New work uses these tokens. Update older screens to them whenever you edit them.

Adapted from Michael Barsky's "How we wrote our spacing system for agents" (Rogo, Dec 2026).
