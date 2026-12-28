---
name: frontend-design
description: Read before planning, fixing, building or critiquing UI. Covers layout, navigation and return paths, dashboards, data displays, forms, dialogs, interaction states and visual direction.
---

# Frontend design

Work within the task's authority. Establish what the user needs to understand or do and the existing product conventions that govern the surface.

## Set the direction

Before building, identify the first thing the eye should land on, the next meaningful action, and one specific design move that serves this subject. Use a small layout sketch when order or placement is uncertain.

Use the product's established identity for maintenance. For material composition, type, color, motion or visual refinement, apply the relevant parts of the [pinned visual direction reference](references/vendor/anthropic/frontend-design.md) within the brief and applicable conventions.

For persuasive or editorial UI, compose the first viewport around one strong image, object or typographic idea drawn from the subject. Make the identity, offer and next action legible as a group. Choose the image crop, headline breaks, type scale and alignments together. Set an intentional foreground and background rhythm as the page moves from promise to concrete details to action. Use relevant content and earned contrast to create character. Avoid filler such as invented testimonials, decorative badges, repeated cards and empty calls to action.

## Operational UI

Before deciding the layout or behavior, read the rows that apply. Combine them when the task crosses boundaries. For example, a filtered list opening a comparison needs both the return path and the meaning of the displayed totals.

| When the task involves | Read | Decide |
|---|---|---|
| Navigation, read-only detail dialogs, switching objects, panels, spatial exploration or Back | [Journeys](references/journeys.md) | Where users start, what changes, what survives and where they resume |
| Lists with totals, dashboards, reports, comparisons, diagrams or findings | [Information design](references/information-design.md) | Which question the view answers, what each value covers and what proves it |
| Forms, confirmation dialogs, submissions or editable drafts | [Interaction checks](references/interactions.md) | What stays editable, how to recover and where focus goes |

Sketch the affected decision in the requested plan or normal progress update when the format allows it. For a form use `first choice → dependent controls → supporting detail → completion`. For exploration use `starting context → action → visible evidence → return`. Keep small fixes local.

1. **Choose the owning view.** Account for existing facts and actions. Give each fact one visible home. Put enabling choices before dependent fields and long supporting lists. Emphasize the next action and its blockers. Remove unrelated controls here and verify their own route still works.
2. **Trace controls to their implementation.** Open relevant project examples and the closest peer. Name and call its actual component or builder for equivalent controls. Preserve link semantics, tokens, state and permissions. Scope layout styles to the owning view. Treat peers and destinations as read-only unless the request or a demonstrated defect requires changes there. A shared fix needs evidence of a shared problem and checks across affected consumers.
3. **Challenge the result.** Follow the link to the intended object and back where supported. During asynchronous work, try another selection or edit before the first result arrives. Check what is visible, what was stored and who owns focus after settlement.

## Inspect and refine

Run the normal browser or native surface. Walk the primary interaction with keyboard and pointer where applicable. Inspect actual screenshots at representative sizes, including the narrowest relevant size, in applicable themes. Exercise applicable empty, loading, permission, validation, error, success and long-content states. Check the visual reading order at a glance, then inspect crop, type breaks, alignment, density and contrast at full size. Compare established UI beside a nearby screen.

Make the largest correction the evidence warrants and recapture that view. Verify measurable behavior such as overflow, visible actions, focus and state persistence in the runtime. Compare the diff with the intended scope and check the rendered peer against its original appearance and behavior. Record observed results and label unavailable visual acceptance as unverified.
