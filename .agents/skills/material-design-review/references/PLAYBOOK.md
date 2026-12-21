# Reference-led design reviews for web materials and 3D models

Use this when making a new surface, object, shader, or physical interaction. Keep one review record in REVIEW.md per asset. Carry the same reference crops, camera, and test scene through every iteration. Preserve the last accepted render.

## Reusable prompt

> Review [asset] in [project] against [reference photos or Figma nodes]. It should feel like [physical object, scale, finish] at [display size] while [interaction]. Preserve [constraints]. Read this playbook and copy REVIEW.md into the project's review folder. Inspect the references and capture the current result before editing. Identify the three most important visible differences. For each, distinguish observation from suspected cause and propose a test. Fix the highest-impact cause first. Compare before and after under identical conditions. Keep changes only when the comparison supports them. Test the result in the actual product, document uncertainties, and stop before deployment unless requested.

For critique only, replace the editing instruction with “Return the evidence and ranked experiments. Leave the implementation unchanged.”

## 1. Decide what the photographs prove

Before reproducing a physical material or object digitally, gather and study screenshots of real-world photographs of it. Aim for five complementary images per material or object. Include an overall view, a close-up of the surface, an edge or construction detail, an angled view and a view under different lighting. Count suitable user references toward the five. Record what each image teaches you and flag missing evidence.

Choose one primary reference for overall character. Give the others specific jobs. Record the source and crop for each. A reference can inform one property without determining the entire design.

| Photograph | What to inspect |
|---|---|
| Front view at a known scale | Silhouette, proportions, negative space, detail density |
| Three-quarter or edge view | Thickness, edge radius, overlaps, how the object sits on its support |
| Close-up in grazing light | Tool marks, fiber direction, pits, bevels, highlight breakup |
| Same material at a second angle or in motion | Which colors stay fixed and which reflections move |

Use the best available evidence. If a view is missing, label the corresponding judgment provisional. Separate traits of the object from camera blur, white balance, exposure, and reflected surroundings. Record any deliberate departures from the reference.

Write three recognition cues and one failure condition before changing anything. For example, “At phone size the leaf tips must taper, grooves must visibly separate overlapping leaves, and the shell must read as a fan. A continuous white outline around every leaf fails the review.”

## 2. Capture a controlled baseline

- Save the current version, viewport, pixel ratio, asset size, background, camera, exposure, light direction, and animation pose. Lock random seeds and wait for textures to load.
- Put the reference, baseline, and candidate in that order at the same apparent scale. Use a matching crop and angle. Keep an actual-size product view alongside close-ups.
- For a new asset without a baseline, save the first render as v0. Keep the primary photo fixed when comparing later versions.
- For a quick pass, capture the real product view, one edge or detail crop, and a second angle. Add diagnostic passes below only where they answer a question.

## 3. Isolate the cause

Run the applicable tests in order. Skip irrelevant tests with a reason. For a web surface made with CSS, SVG, or Canvas, use layer toggles, isolated masks, and flat fills in place of 3D render passes.

| Pass | Test | Decision |
|---|---|---|
| Shape | Compare solid silhouettes. Overlay outlines at matching scale. | If proportions or negative space differ, adjust the profile first. |
| Form | Use matte gray, a broad light, and no decorative texture. Rotate about 30°. | Fix edge thickness, bevels, joins, or relief that fails in profile. Reserve surface shading for details that need no silhouette change. |
| Surface | Examine color alone, then add roughness and fine relief separately. Compare feature sizes relative to object width. | Remove repeated patterns, oversized grain, and color baked into highlights. |
| Light | Hold the camera still and move the light. Then fix the light and move the camera. | Check which highlights move, which marks remain attached, and where shadows begin. Recheck under a second plausible environment. |
| Motion | Scrub the start, lift, edge-on pose, landing, and rest. Replay at normal speed. | Check for sliding texture, disappearing thickness, detached shadows, clipping, or visible swaps between renderers. |
| Product | Test the smallest supported view and desktop with empty and crowded content. Check supported themes, slow loading, reduced motion, and fallback rendering. | Preserve readable content, usable controls, and stable layout. Compare load time and interaction smoothness against the baseline on the same device. |

For a reusable material, inspect it on a flat sample, a rounded object, and the intended product. For a model, check the silhouette from every angle the user can reach. A surface can pass on a sphere and still fail on a thin card.

## 4. Give feedback that leads to a decision

Use this sentence for every issue.

> In [view and location], the reference shows [visible cue]. The render shows [difference]. This makes it read as [unwanted interpretation]. I suspect [cause]. Change [one variable]. Keep the change if [visible result] while preserving [constraint].

Rank issues by what a viewer notices at intended size, then by how many views they affect. Work on one cause at a time. Compare against the last accepted version and the original photo. Record **keep**, **revert**, or **inconclusive**. If two attempts fail, change the diagnosis or get a better reference.

### Example from carved mother-of-pearl

The example reference board has three useful views. Use the middle image for the scalloped outline, the left for the carved leaves, and the angled stack on the right for thin edges. Keep the center empty by design.

At the upper corners, the reference leaves narrow into pointed tips. The current broad, evenly lit ridges read as molded trim. Test tapered relief on one corner in matte gray. Keep it if individual blades separate at phone size and the tips remain visible under reversed light. If the flat shape still looks inflated, revisit the profile before tuning iridescence.

## 5. Decide when to stop

Mark each applicable row **pass**, **revise**, or **unverified** and attach the strongest evidence. Avoid averaging away a failed interaction or a missing reference.

- **Pass** when all three recognition cues hold at intended size, the failure condition is absent, and required interactions and performance checks pass.
- **Revise** when a visible difference changes material identity, compromises use, or introduces a regression.
- **Unverified** when the evidence is missing. State what was simulated and what still needs a device, reference, or human judgment.

For a final perception check, show the unlabelled product view to a fresh viewer. Ask “What is this made of?” and “What makes you think that?” Record the actual answer. If nobody was asked, report a self-review.

Deliver a comparison sheet, the decisions made, the largest remaining compromise, and a link to the working preview. Keep approved reference crops and test poses as regression checks for future changes.
