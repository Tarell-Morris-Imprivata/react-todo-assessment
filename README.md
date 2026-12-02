# React Todo Assessment

This is a live, proctored session. An interviewer is watching your screen and
will join you in the work: ask questions, think out loud, and tell us what you
are weighing as you go. How you approach the problem matters as much as the
result.

**Time:** 60 minutes of building, then 10-15 minutes of discussion.
You are **not** expected to finish every tier. A clean, well-reasoned Tier 2 is
a strong outcome.

## Ground rules

- Keep your screen shared for the whole session.
- Use the React docs, MDN, and other reference documentation as you normally would.
- Do not use AI assistants or paste in code written by someone else.
  (Your interviewer will tell you if this differs for your session.)
- Asking the interviewer clarifying questions is encouraged. Treat them like a teammate.
- You may restructure freely: split components, add hooks, add files.
- Do not edit `src/api.js`. Treat it as a real backend.

## Getting started

1. Open the project and wait for the preview to load.
2. Open the terminal and run `npm test` to see the tests. They describe the
   expected behavior and fail on the starter code.
3. Read the tiers below, then tell the interviewer your plan before you start.

## The mock API (`src/api.js`)

`fetchTodos()`, `addTodo(text)`, `updateTodo(id, changes)`, `deleteTodo(id)`.
All return promises and take 300-800ms. Any text containing the word `fail`
makes the call reject, so you can test error handling.

A todo looks like: `{ id: string, text: string, completed: boolean }`.

## Tier 1: Fundamentals (about 15 min)

Keep todos in local component state (no API yet).

1. Add a todo with the form. Ignore empty or whitespace-only input.
2. Clear the input after adding.
3. Toggle a todo complete or incomplete (checkbox).
4. Delete a todo (button labelled "Delete").
5. Show a count like `2 items left` (only incomplete todos).

## Tier 2: Data and filtering (about 25 min)

Now switch to the mock API as the source of truth.

1. Load todos on mount. Show a loading state and an error state (with a retry).
2. Add, toggle, and delete through the API. Handle failures visibly.
3. Add filters: All / Active / Completed.
4. Edit a todo's text inline (double-click or an Edit button).

## Tier 3: Advanced (about 20 min, only if time allows)

Your interviewer may pick one, or you can choose.

- Optimistic updates: update the UI immediately, roll back if the API fails.
- Extract the data logic into a custom hook, e.g. `useTodos`.
- Persist the selected filter (URL query param or storage).
- Add a debounced search box.
- Prevent race conditions (e.g. rapid toggles, unmount during fetch).

## Discussion (10-15 min)

Be ready to talk about:

- What you would do next with more time.
- How you would test this app.
- How it would behave with 10,000 todos.
- Accessibility: keyboard use, labels, focus handling.
