import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi } from "vitest";
import Todo from "./Todo";

describe("<Todo />", () => {
  test("renders a todo that is not done", () => {
    const todo = { _id: "1", text: "Learn Docker", done: false };

    render(
      <Todo
        todo={todo}
        onClickDelete={() => () => {}}
        onClickComplete={() => () => {}}
      />,
    );

    expect(screen.getByText("Learn Docker")).toBeInTheDocument();
    expect(screen.getByText("This todo is not done")).toBeInTheDocument();
    expect(screen.getByText("Set as done")).toBeInTheDocument();
  });

  test('renders a todo that is done, without the "Set as done" button', () => {
    const todo = { _id: "2", text: "Write tests", done: true };

    render(
      <Todo
        todo={todo}
        onClickDelete={() => () => {}}
        onClickComplete={() => () => {}}
      />,
    );

    expect(screen.getByText("This todo is done")).toBeInTheDocument();
    expect(screen.queryByText("Set as done")).not.toBeInTheDocument();
  });

  test("clicking the buttons calls the handlers with the todo", async () => {
    const todo = { _id: "3", text: "Click me", done: false };
    const deleteTodo = vi.fn();
    const completeTodo = vi.fn();
    const user = userEvent.setup();

    render(
      <Todo
        todo={todo}
        onClickDelete={(t) => () => deleteTodo(t)}
        onClickComplete={(t) => () => completeTodo(t)}
      />,
    );

    await user.click(screen.getByText("Delete"));
    await user.click(screen.getByText("Set as done"));

    expect(deleteTodo).toHaveBeenCalledWith(todo);
    expect(completeTodo).toHaveBeenCalledWith(todo);
  });
});
