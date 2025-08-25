import React, { useState } from "react";

function TodoList() {
  const [todos] = useState([
    { id: 1, text: "Learn HTML", completed: true },
    { id: 2, text: "Learn CSS", completed: false },
    { id: 3, text: "Learn ReactJs", completed: true },
    { id: 4, text: "Learn Angular", completed: false },
    { id: 5, text: "Learn NodeJs", completed: true },
  ]);

  const [showCompleted, setShowCompleted] = useState(true);

  const filteredTodos = showCompleted
    ? todos
    : todos.filter((todo) => !todo.completed);

  return (
    <div>
      <button onClick={() => setShowCompleted(!showCompleted)}>
        {showCompleted ? "Hide Completed" : "Show Completed"}
      </button>

      <ul>
        {filteredTodos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            {todo.completed && <span style={{ color: "green" }}>(Done)</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
