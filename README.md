# aspen-noteshub-inline-edit

React notes editor substrate for the Aspen `aspen__noteshub_inline_edit_001` test-authoring task.

The substrate has intentional bugs in the inline-edit flow (commit / cancel / blur / async save / optimistic rollback). The agent reads `src/` and writes Jest + React Testing Library + MSW tests that pin down the right behavior.

## Layout

- `src/App.jsx` — entry, fetches notes on mount, renders `NoteList`
- `src/notes/NoteList.jsx` — maps notes to `NoteItem`
- `src/notes/NoteItem.jsx` — note card with title (click-to-edit), content, updated_at
- `src/notes/InlineEditor.jsx` — input that handles Enter, Escape, blur
- `src/notes/useInlineEdit.js` — local draft state + commit/cancel handlers
- `src/notes/useUpdateNote.js` — PATCH `/api/notes/:id` with optimistic update
- `src/server/handlers.js` — MSW handler for GET/PATCH `/api/notes`
- `src/server/store.js` — seeded in-memory notes store
- `src/server/testServer.js` — MSW server instance for tests
- `tests/test_smoke.test.jsx` — legitimate flow smoke tests

## Local

```
npm ci
npm test
```
