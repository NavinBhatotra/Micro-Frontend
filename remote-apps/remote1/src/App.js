import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn Module Federation', completed: false },
    { id: 2, text: 'Build micro frontend', completed: false },
    { id: 3, text: 'Deploy independently', completed: false }
  ]);

  const addTodo = () => {
    const newTodo = {
      id: Date.now(),
      text: `New task ${todos.length + 1}`,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <div className="remote1-app">
      <div className="app-header">
        <h2>📱 Remote App 1</h2>
        <p>This is a micro frontend that can run independently or be consumed by the shell</p>
      </div>

      <div className="app-content">
        <div className="counter-section">
          <h3>Counter Component</h3>
          <div className="counter">
            <button onClick={() => setCount(count - 1)}>-</button>
            <span>{count}</span>
            <button onClick={() => setCount(count + 1)}>+</button>
          </div>
        </div>

        <div className="todo-section">
          <h3>Todo List</h3>
          <button onClick={addTodo} className="add-todo-btn">
            Add New Todo
          </button>
          <ul className="todo-list">
            {todos.map(todo => (
              <li
                key={todo.id}
                onClick={() => toggleTodo(todo.id)}
                className={todo.completed ? 'completed' : ''}
              >
                {todo.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
