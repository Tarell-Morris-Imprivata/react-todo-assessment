import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

// Run with: npm test
// These tests describe the expected behavior. They fail on the starter code.
// Tier 1 tests assume todos are held in local state (no API).
// If you wire up the API in Tier 2, update these tests as needed.

describe("Tier 1: fundamentals", () => {
  it("adds a todo", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/new todo/i), "Buy milk");
    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(await screen.findByText("Buy milk")).toBeInTheDocument();
  });

  it("clears the input after adding", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByLabelText(/new todo/i);
    await user.type(input, "Buy milk");
    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(input).toHaveValue("");
  });

  it("does not add empty or whitespace-only todos", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/new todo/i), "   ");
    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  it("toggles a todo complete", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/new todo/i), "Walk dog");
    await user.click(screen.getByRole("button", { name: /add/i }));

    const checkbox = await screen.findByRole("checkbox");
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
  });

  it("deletes a todo", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/new todo/i), "Walk dog");
    await user.click(screen.getByRole("button", { name: /add/i }));
    await user.click(await screen.findByRole("button", { name: /delete/i }));

    expect(screen.queryByText("Walk dog")).not.toBeInTheDocument();
  });

  it("shows the remaining count", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByLabelText(/new todo/i);
    await user.type(input, "One");
    await user.click(screen.getByRole("button", { name: /add/i }));
    await user.type(input, "Two");
    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(await screen.findByText(/2 items? left/i)).toBeInTheDocument();
    await user.click(screen.getAllByRole("checkbox")[0]);
    expect(screen.getByText(/1 items? left/i)).toBeInTheDocument();
  });
});

describe("Tier 2: data and filtering", () => {
  it.todo("shows a loading state while fetching todos");
  it.todo("shows an error message if loading fails");
  it.todo("filters by All / Active / Completed");
  it.todo("edits a todo inline");
});

describe("Tier 3: advanced", () => {
  it.todo("optimistically adds a todo and rolls back if the API fails");
  it.todo("persists the selected filter across reloads");
});
