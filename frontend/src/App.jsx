import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    const getTodos = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (!response.ok) {
          console.log(data);
          return;
        }

        setTodos(data);
      } catch (error) {
        console.log(error);
      }
    };

    getTodos();
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
        }),
      });

      const newTodo = await response.json();

      if (!response.ok) {
        console.log(newTodo);
        return;
      }

      setTodos((prevTodos) => [newTodo, ...prevTodos]);
      setTitle("");
    } catch (error) {
      console.log(error);
    }
  };

  const toggleTodo = async (todo) => {
    try {
      const response = await fetch(`${API_URL}/${todo.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: todo.title,
          completed: !todo.completed,
        }),
      });

      if (!response.ok) {
        return;
      }

      setTodos((prevTodos) =>
        prevTodos.map((item) =>
          item.id === todo.id
            ? {
                ...item,
                completed: !item.completed,
              }
            : item
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        return;
      }

      setTodos((prevTodos) =>
        prevTodos.filter((todo) => todo.id !== id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Todo App</h1>

      <form onSubmit={addTodo}>
        <input
          type="text"
          placeholder="Enter todo"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button type="submit">Add</button>
      </form>

      <h2>Todos</h2>

      {todos.length === 0 ? (
        <p>No todos found</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <input
                type="checkbox"
                checked={Boolean(todo.completed)}
                onChange={() => toggleTodo(todo)}
              />

              {todo.title}

              <button onClick={() => deleteTodo(todo.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;