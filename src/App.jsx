import { useState } from "react";

// STARTER CODE
// The UI below renders but does nothing yet.
// Work through the tiers in README.md. You may restructure freely:
// split components, add hooks, add files, etc.

export default function App() {
  const [text, setText] = useState("");

  return (
    <main className="app">
      <h1>Todos</h1>

      <form
        className="add-form"
        onSubmit={(e) => {
          e.preventDefault();
          // TODO (Tier 1): add the todo
        }}
      >
        <input
          type="text"
          placeholder="What needs to be done?"
          aria-label="New todo"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul className="todo-list">{/* TODO: render todos here */}</ul>

      <p className="count">{/* TODO: remaining count */}</p>
    </main>
  );
}
