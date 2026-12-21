---
name: design-feedback-loop
description: Run a visual design feedback loop whenever building or designing something new, including products, features, screens, components, prototypes, materials and interactions. Use for design critiques and refinements too.
---
# Design feedback loop

## Before designing

Identify what should catch the eye first, what the user should do next and what must stay unchanged. Inspect the current design, references and shared components. Pick observable success criteria for the intended screen sizes. For an existing design, capture the starting view.

## Review the result

- **Hierarchy.** At a glance, can you identify the focal point and the next action? Give competing actions different visual weight. Check whether removing a redundant label, icon or container improves clarity.
- **Spacing.** Measure the rendered gaps, internal padding and touch targets. Keep related controls closer to each other than to the object above them. Check optical alignment, including icons and shadows.
- **Copy.** Read the buttons in isolation. Use the shortest wording that predicts the outcome. Give helper text one job. Check the result after activation, including success and failure states.
- **Consistency.** Verify actual component variants, type, contrast, focus, texture and shadows against the project's design system. For physical objects, compare silhouettes, material response and motion against references at real viewing size.
- **Interaction.** Try the primary path with appropriate pointer, touch and keyboard input. Check narrow screens, long labels and populated states. Make sure secondary controls remain reachable without hover.

## Close the loop

Inspect the rendered work on desktop and mobile where applicable. Identify the biggest visible issue, explain its cause and propose a concrete change. For implementation tasks, apply the change and compare the same view before and after. Check adjacent states for regressions. Repeat while a meaningful issue remains. If the same approach fails twice, reassess the diagnosis. For critique-only requests, stop at recommendations. Report the result and any unverified states. This review does not authorize publishing.

## Example — sealed card

Keep the envelope as the focal point. Center the controls beneath it. In Quiet Luxury, use a raised secondary **Copy link** button and a quieter ghost **+ New card** button. Use a plus icon once. Place **Keep this link somewhere safe.** below in lighter, readable 12px text.

Start with 24px from the envelope to the actions, 12px between buttons, 44px button height, 16px horizontal padding and 12px from the actions to the helper text. Check the actual layout at phone width and with the copied confirmation. These measurements are a reference for similar layouts. Adapt them to the design system and preserve explicit user choices.
