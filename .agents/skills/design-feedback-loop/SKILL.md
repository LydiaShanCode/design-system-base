---
name: design-feedback-loop
description: Use only for design or product experience work, including user flows, UI, prototypes, materials, interactions and design critiques. Skip unrelated engineering, operations, documentation and administrative tasks.
---
# Design feedback loop

## When to use this skill

Trigger this loop only when the requested outcome is to design, build, change or critique something a user sees, understands or does in the product. A new repository, file or implementation alone does not trigger a review.

- **Use it** for a checkout flow, product copy, a focus state, a new material, a user-facing error or a critique of a proposed feature.
- **Skip it** for backend-only changes, storage migrations, refactoring with unchanged behavior, tests, CI, deployment, research, general writing, routine documentation, repository templates and agent configuration. Run the relevant technical checks instead.
- **Mixed tasks** get a review only for their product or design portion. For example, review an expiry notice and its recovery action. Test the database cleanup separately.
- **Critiques and plans** stay within the requested scope. For a proposed flow, review the steps and states. Only require rendered comparisons when there is a visual implementation to inspect.

## Before designing

At the start of each new project, choose a design system that suits the intended mood, audience and references. Respect explicit user choices. If the direction is unclear, use the Base brand in the shared design system. Preserve the established design system in existing projects unless asked to change it.

Use material-design-review only when creating a new material. For edits, reuse, critiques, new objects using existing materials, or routine UI and 3D work, skip the skill, its playbook and the five-image search. In mixed tasks, apply it only to the new material.

Identify what should catch the eye first, what the user should do next and what must stay unchanged. Inspect the current design, references and shared components. Pick observable success criteria for the intended screen sizes. For an existing design, capture the starting view.

## Mandatory layout audit

For screenshots and implemented designs, inspect layout before praise, styling suggestions or animation ideas. Check each element against its neighbors and the whole composition.

- **Alignment.** Trace shared edges, baselines and centers. Check optical alignment of text, icons and controls.
- **Spacing.** Compare adjacent gaps, internal padding and vertical rhythm. Flag inconsistent intervals.
- **Grouping.** Check that related elements read as a unit and unrelated elements have enough separation.
- **Balance.** Account for every unusually large empty space. Look for floating elements, uneven visual weight and unintended asymmetry.
- **Containment.** Check for clipping, overflow, collisions and elements too close to boundaries.
- **Grid consistency.** Compare neighboring cards, dimensions, gutters and the positions of equivalent content.

For implementations, measure actual rendered positions, dimensions and gaps at desktop and mobile widths. Recheck affected layouts after fixes. For screenshots, use visible landmarks and identify anything the crop leaves uncertain.

Report defects first. Do not assume an inconsistency is intentional. Withhold layout approval until each discrepancy is corrected or explained by a deliberate design decision. For critique only, identify the issue and recommend a correction without editing the design.

Then check missing elements and incorrect text, verify that actions match their outcomes, review hierarchy and consider visual polish last.

## Review the result

- **Hierarchy.** At a glance, can you identify the focal point and the next action? Give competing actions different visual weight. Check whether removing a redundant label, icon or container improves clarity.
- **Spacing.** Measure the rendered gaps, internal padding and touch targets. Keep related controls closer to each other than to the object above them. Check optical alignment, including icons and shadows.
- **Copy.** Read the buttons in isolation. Use the shortest wording that predicts the outcome. Give helper text one job. Check the result after activation, including success and failure states.
- **Consistency.** Verify actual component variants, type, contrast, focus, texture and shadows against the project's design system. For physical objects, check shape and motion at real viewing size using available references.
- **Interaction.** Try the primary path with appropriate pointer, touch and keyboard input. Check narrow screens, long labels and populated states. Make sure secondary controls remain reachable without hover.

## Close the loop

Inspect the rendered work on desktop and mobile where applicable. Identify the biggest visible issue, explain its cause and propose a concrete change. For implementation tasks, apply the change and compare the same view before and after. Check adjacent states for regressions. Repeat while a meaningful issue remains. If the same approach fails twice, reassess the diagnosis. For critique-only requests, stop at recommendations. Report the result and any unverified states. This review does not authorize publishing.

## Example — sealed card

Keep the envelope as the focal point. Center the controls beneath it. In the chosen system, use a prominent **Copy link** button and a quieter ghost **+ New card** button. Use a plus icon once. Place **Keep this link somewhere safe.** below in lighter, readable 12px text.

Start with 24px from the envelope to the actions, 12px between buttons, 44px button height, 16px horizontal padding and 12px from the actions to the helper text. Check the actual layout at phone width and with the copied confirmation. These measurements are a reference for similar layouts. Adapt them to the design system and preserve explicit user choices.
