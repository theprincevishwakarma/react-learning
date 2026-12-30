import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function TodoList() {
  let [todos, setTodos] = useState([
    { task: "sample-task", id: uuidv4(), isDone: false },
  ]);
  let [newTodo, setNewTodo] = useState("");

  let addNewTask = () => {
    setTodos((prevTodos) => [
      ...prevTodos,
      { task: newTodo, id: uuidv4(), isDone: false },
    ]);
    setNewTodo("");
  };

  let deleteTask = (id) => {
    setTodos((prevTodos) => prevTodos.filter((prevTodo) => prevTodo.id != id));
  };

  // let uppercaseAll = () => {
  //   setTodos((prevTodos) =>
  //     prevTodos.map((todo) => {
  //       return {
  //         ...todo,
  //         task: todo.task.toUpperCase(),
  //       };
  //     }),
  //   );
  // };

  // let uppercaseOne = (id) => {
  //   setTodos((prevTodos) =>
  //     prevTodos.map((todo) => {
  //       if (todo.id === id) {
  //         return {
  //           ...todo,
  //           task: todo.task.toUpperCase(),
  //         };
  //       } else {
  //         return todo;
  //       }
  //     }),
  //   );
  // };

  let markAllDone = () => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => {
        return {
          ...todo,
          isDone: true,
        };
      }),
    );
  };

  let markAsDone = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            isDone: true,
          };
        } else {
          return todo;
        }
      }),
    );
  };

  return (
    <div>
      <h4>Todo List</h4>
      <input
        type="text"
        placeholder="Enter your task"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
      />
      <button onClick={addNewTask}>Add Task</button>
      <br />
      <br />
      <hr />
      <h4>Tasks Todo</h4>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span style={todo.isDone ? { textDecoration: "line-through" } : {}}>
              {todo.task}
            </span>
            &nbsp; &nbsp;
            {/* <button onClick={() => uppercaseOne(todo.id)}>UPPERCASE</button> */}
            <button onClick={() => markAsDone(todo.id)}>Mark as Done</button>
            &nbsp; &nbsp;
            <button onClick={() => deleteTask(todo.id)}>delete</button>
          </li>
        ))}
      </ul>
      {/* <button onClick={uppercaseAll}>UPPERCASE ALL</button> */}
      <button onClick={markAllDone}>Mark as Done all</button>
    </div>
  );
}
