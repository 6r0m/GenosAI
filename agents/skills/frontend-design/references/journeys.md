# Navigation and return paths

Start with the user's unfinished task. Decide whether opening the next view continues that task, temporarily inspects something, or deliberately starts a new one. Use the product's existing route, history and state owners.

## Sketch the path

Fill only the relevant lines in the existing plan or test. No separate document is needed.

```text
Start       Actual object, filter or scope, position and focused control
Action      What the user selects and which part of the view changes
Arrival     Object identity, visible result and next available action
Return      Exit, retained context, focus target and fallback if it vanished
Interrupt   New intent while the first action is pending, and its expected result
```

For example, a reader filters a catalog to available books, scrolls to the middle, opens one edition and compares two printings. The comparison identifies both printings. Closing it returns to the edition. Back resumes at the same book in the filtered catalog. A direct link to the edition has no prior list position to restore.

## Choose what persists

| Situation | Design decision | Test that exposes a reset |
|---|---|---|
| Temporary inspection | Retain the underlying view when practical. Return focus to the invoker. Keep local draft decisions consistent across supported exits. | Open from a noninitial row. Close by pointer, repeat by keyboard, then check the next keyboard action. |
| Route or nested detail | Keep shareable scope in the existing routing model. Preserve transient reading position with the history entry or existing view owner. | Go two levels deep. Step back once at a time, then forward. Try a direct entry with no caller. |
| Changed data or layout | Anchor on stable object identity. If it disappears, retain valid filters, explain the change and choose a useful neighboring target. | Reorder or remove the selected object. Cross a breakpoint while detail is open. Check the visible item and focus, allowing for reflow. |
| Deliberate context change | Reset only the dependent state that no longer applies. Respect permission changes and protect unresolved drafts. | Switch collection or account. Old details and actions must disappear when invalid. |

## Keep the reader oriented

Keep the selected subject identifiable as detail opens. A split view might highlight the source row. A narrow replacement view might repeat its name and provide a clear return action. A docked panel should leave the subject visible. Avoid changing the surrounding layout merely to make room for a secondary control.

Prefer one working detail surface across sizes when it serves the task. If the layout changes from side panel to dialog, verify that the active surface contains the actual heading, evidence and exit control. Open an item at each width, then resize while it is open. Check that the selected object remains readable, only visible controls take focus, and every exit does what its label promises.

For spatial navigation, keep a recognizable landmark or parent visible through the move. Check the start, an intermediate frame and the settled destination at actual display size. Inspect for blank intervals, covered labels and targets that move under the pointer. Let new input interrupt movement. With reduced motion, reach the same destination and history state directly.

## Verify the handoff

Before changing an existing journey, open a known item and identify its data loader, visible values and working controls. Preserve those owners and hooks during layout changes. After editing, stop at the loaded destination and verify the same item and values against the source. A rendered panel with a fallback error fails this check. When a preview only shows the last step, inspect the result in one preview and the return in another.

Keep Back and other supported exits usable while read-only detail loads. Closing cancels or invalidates that read. A pending save has different consequences. Keep focus on a stable control when replacing temporary loading text with the result.

Capture the actual starting state before opening detail. Use a non-default filter and a scrolled position. Compare selection, visible anchor, active filters, relevant zoom or pan and keyboard focus after return. Compare exact coordinates only when geometry is stable and the product promises exact restoration.

Delay item A, leave or select B, finish B, then release A. Check that the heading, evidence, selection and focus still belong to B. Repeat after closing the detail. Late success or failure must not reopen it, steal focus or replace current content. Keep old evidence visibly associated with its original subject if it remains on screen while loading.
