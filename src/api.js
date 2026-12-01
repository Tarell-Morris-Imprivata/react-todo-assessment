// Mock API. Do not modify this file (treat it as a real backend).
//
// - Every call returns a Promise and takes 300-800ms.
// - Calls REJECT if the todo text contains the word "fail" (case-insensitive).
//   This gives you a deterministic way to test error handling.
// - fetchTodos() rejects the first time it is called if
//   window.location.search contains ?failFirst=1 (to test retry / error UI).
//
// Todo shape: { id: string, text: string, completed: boolean }

let db = [
  { id: "1", text: "Read the README", completed: true },
  { id: "2", text: "Build the todo list", completed: false },
  { id: "3", text: "Explain your decisions out loud", completed: false },
];

let nextId = 4;
let hasFailedOnce = false;

const delay = (min = 300, max = 800) =>
  new Promise((resolve) =>
    setTimeout(resolve, min + Math.random() * (max - min))
  );

const shouldFail = (text = "") => /fail/i.test(text);

const clone = (x) => JSON.parse(JSON.stringify(x));

export async function fetchTodos() {
  await delay();
  const params =
    typeof window !== "undefined" ? window.location.search : "";
  if (params.includes("failFirst=1") && !hasFailedOnce) {
    hasFailedOnce = true;
    throw new Error("Network error: could not load todos");
  }
  return clone(db);
}

export async function addTodo(text) {
  await delay();
  if (shouldFail(text)) throw new Error("Server rejected this todo");
  const todo = { id: String(nextId++), text, completed: false };
  db.push(todo);
  return clone(todo);
}

export async function updateTodo(id, changes) {
  await delay();
  if (changes.text && shouldFail(changes.text)) {
    throw new Error("Server rejected this update");
  }
  const idx = db.findIndex((t) => t.id === id);
  if (idx === -1) throw new Error("Todo not found");
  db[idx] = { ...db[idx], ...changes };
  return clone(db[idx]);
}

export async function deleteTodo(id) {
  await delay();
  const before = db.length;
  db = db.filter((t) => t.id !== id);
  if (db.length === before) throw new Error("Todo not found");
  return { id };
}

// Test helper only. Resets the in-memory DB.
export function __resetDb(todos = []) {
  db = clone(todos);
  nextId = todos.length + 1;
  hasFailedOnce = false;
}
