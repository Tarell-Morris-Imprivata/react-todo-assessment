# React Todo Assessment

Thanks for taking the time to do this. We care about *how you think* more than
how much you finish. Talk through your decisions as you go.

**Time box:** about 60-90 minutes. You are **not** expected to finish every tier.
A clean, well-reasoned Tier 2 beats a rushed Tier 3.

## Ground rules

- Use any docs or resources you normally would. If you use AI tools, be ready
  to explain every line you keep.
- You may restructure freely: split components, add hooks, add files.
- Do not edit `src/api.js`. Treat it as a real backend.
- Run tests with `npm test` (if your environment supports it). They describe
  the expected behavior and fail on the starter code.

## The mock API (`src/api.js`)

`fetchTodos()`, `addTodo(text)`, `updateTodo(id, changes)`, `deleteTodo(id)`.
All return promises and take 300-800ms. Any text containing the word `fail`
makes the call reject, so you can test error handling. Add `?failFirst=1` to the
preview URL to make the first `fetchTodos()` call fail.

A todo looks like: `{ id: string, text: string, completed: boolean }`.

## Tier 1: Fundamentals

Keep todos in local component state (no API yet).

1. Add a todo with the form. Ignore empty or whitespace-only input.
2. Clear the input after adding.
3. Toggle a todo complete or incomplete (checkbox).
4. Delete a todo (button labelled "Delete").
5. Show a count like `2 items left` (only incomplete todos).

## Tier 2: Data and filtering

Now switch to the mock API as the source of truth.

1. Load todos on mount. Show a loading state and an error state (with a retry).
2. Add, toggle, and delete through the API. Handle failures visibly.
3. Add filters: All / Active / Completed.
4. Edit a todo's text inline (double-click or an Edit button).

## Tier 3: Advanced (stretch)

Pick what interests you most.

- Optimistic updates: update the UI immediately, roll back if the API fails.
- Extract the data logic into a custom hook, e.g. `useTodos`.
- Persist the selected filter (URL query param or storage).
- Add a debounced search box.
- Prevent race conditions (e.g. rapid toggles, unmount during fetch).

## Wrap-up discussion

Be ready to talk about:

- What you would do next with more time.
- How you would test this app.
- How it would behave with 10,000 todos.
- Accessibility: keyboard use, labels, focus handling.
