# Interaction checks

Follow one real task through the change. In planning, specify the checks. During implementation, run them on the rendered surface.

For a settings dialog, start with this composition and adapt it to the product's own patterns.

```text
Header      Object and task, relevant history once, no other workflow's status
Body        Enable feature
            Options that depend on it
            Long read-only detail, expandable if useful
Footer      Local feedback and shared dismissal and completion controls
```

Keep the footer outside the scrolling body. Before moving an element, classify it. Merge duplicate history into one visible value. Keep that value through loading and errors. Leave another task's activity on its own screen. Reuse the peer's actual control builders and tokens. Copying its classes alone can lose behavior.

Start with the peer's action row. For example, if it calls `ui.button("Cancel")` and `ui.button("Save", primary)`, use both calls and attach the form's handlers to those instances. Creating plain buttons with matching classes bypasses shared behavior. Check the actual construction of each action in the final diff, including actions revealed only when dismissing.

Place a single live feedback region beside the actions, outside the scrolling content. Allow room for wrapped errors without pushing actions off screen. Use the same region for a discard decision when appropriate.

For a single-save dialog, trace these paths separately. If concurrent editing is required, use the version-aware behavior below.

1. **Submit.** Reject duplicate submissions and capture the draft. Before disabling a focused control, move focus to a stable element inside the dialog, such as a persistent status line with `tabindex="-1"`. Lock conflicting fields and actions together.
2. **Pending.** Guard every dismissal path, including Escape. Keep the dialog open until settlement unless the product supports cancellation. On the web, disable individual inputs or their containing `fieldset`. Setting `form.disabled` leaves inputs editable. Hold the request and attempt to type to verify the lock.
3. **Rejected.** Unlock, show the error and restore a usable focus target. If the user moved focus elsewhere, respect that choice.
4. **Saved.** Mark the submitted draft saved, clear pending state and complete the task. A guard that blocks dismissal while pending must allow successful completion. Verify the dialog actually closes and focus returns.

| Transition | What must survive | How to challenge it |
|---|---|---|
| Open or resume | Correct object, saved values, meaningful status and a useful initial focus | Change the saved data, then reopen. Check both the displayed values and the actual selection. |
| Expand or validate | Reading order, visible feedback and reachable completion | Use a short window and narrow screen. Expand the longest group, scroll to the end and trigger an error. Keep one scroll owner for the task body and keep actions clear of focused fields. |
| Submit and wait | The submitted version and any later edits | Hold the response. Prevent duplicate submission. Lock conflicting inputs while pending or preserve newer edits when the response arrives. Never close over an unsaved change. |
| Fail and retry | The draft, a visible reason and an available correction | Scroll to the last item and force a rejection. Without scrolling back, check the entire message and the retry target are visible and unobscured. Correct a value, retry, and check the stored result, expected close or continuation, and focus. |
| Dismiss | The same draft policy on every exit | Route equivalent exits through one decision. Only completion submits. Exercise Cancel, Escape and any close control independently with a dirty form. Verify zero writes. Keep editing must retain the change. After discard, reopen and compare with saved data. |

## Browser check for a locking dialog

Use the project's browser tests to hold a local or mocked save. Pass the actual native dialog and the conflicting native inputs to this page-side check during the hold. After successful settlement, call it again with `pending` set to `false`. A closed dialog can remain visible when a shared display rule overrides the browser. Scope flex or grid layout to the open state.

```js
function checkSave(dialog, fields, pending) {
  const visible = dialog.getClientRects().length > 0
  if (dialog.open !== pending || visible !== pending) {
    throw new Error("Dialog state and rendered visibility must match the save phase")
  }
  if (pending && !dialog.contains(document.activeElement)) {
    throw new Error("Focus escaped during save")
  }
  if (pending && (!fields.length || fields.some(field =>
    !dialog.contains(field) || !field.matches(":disabled")
  ))) {
    throw new Error("Check each input or its containing fieldset")
  }
}
```

Also attempt a real edit and verify the stored value. For editable or custom controls, test the product's actual keyboard and pointer contract instead. Report any transition the available tools could not exercise. After a fix, repeat the failed transition and the previously working exits.

## Worked example

An operator edits notification preferences. Show the subscription choice first, then its frequency. Keep the last successful send visible once. An unrelated campaign queue belongs with campaigns. Use the existing settings dialog and its action row. A long recipient list can expand inside the scrolling body.

The operator saves weekly delivery and switches to daily while waiting. A weekly receipt confirms only weekly delivery. If editing stayed available, daily must remain visibly unsaved. If the user moved focus, a late reply must leave it there. When the task closes, return focus to the opener or a logical successor if the opener disappeared.

Compare the adjacent settings dialog again. Check bounds, actual hit targets and keyboard order. If a redraw can disturb focus or scroll, observe the transition through settlement. A final screenshot can miss a jump or a replaced editor.
