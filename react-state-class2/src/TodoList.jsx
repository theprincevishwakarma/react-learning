import { useState } from "react";

export default function TodoList() {
  let [todos, setTodos] = useState(["sample task"]);

  return (
    <div>
      <h4>Todo List</h4>
      <input type="text" placeholder="Enter your task" />
      <button>Add Task</button>
      <br />
      <br />
      <hr />
      <h4>Tasks Todo</h4>
      <ul>
        {todos.map((todo) => (
          <li>{todo}</li>
        ))}
      </ul>
    </div>
  );
}
