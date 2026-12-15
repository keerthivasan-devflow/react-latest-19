import { useEffect, useRef, useState } from "react";

const Todo = () => {
  const [todoInput, setTodoInput] = useState("");
  const [todolists, setTodolists] = useState([]);
  const [editTodoId, setEditTodoId] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  });

  const todoInputHandler = (e) => {
    setTodoInput(e.target.value);
  };

  const addTodo = (e) => {
    e.preventDefault();

    let trimmedInput = todoInput.trim();
    if (!trimmedInput) return;

    if (editTodoId !== null) {
      setTodolists((prev) =>
        prev.map((el) =>
          el.id === editTodoId ? { ...el, todo: trimmedInput } : el,
        ),
      );

      setEditTodoId(null);
      setTodoInput("");
    } else {
      setTodolists((prev) => [
        ...prev,
        { id: crypto.randomUUID(), todo: trimmedInput },
      ]);
      setTodoInput("");
    }
  };

  const deleteTodo = (todoId) => {
    const filteredTodolists = todolists.filter((el) => el.id !== todoId);
    setTodolists(filteredTodolists);
  };

  const editTodo = (todoId) => {
    const res = todolists.find((todolist) => todolist.id === todoId);
    setTodoInput(res.todo);
    setEditTodoId(res.id);
  };

  console.log(todolists);

  return (
    <div>
      <form action="" onSubmit={addTodo}>
        <input
          type="text"
          name="input-field"
          id="input"
          value={todoInput}
          onChange={todoInputHandler}
          ref={inputRef}
        />
        <button type="submit">Add Todo</button>
      </form>

      {todolists.length > 0 ? (
        <ul>
          {todolists.map((todolist) => (
            <TodoList
              key={todolist.id}
              todolist={todolist}
              deleteTodo={deleteTodo}
              editTodo={editTodo}
            />
          ))}
        </ul>
      ) : (
        <p>No items added yet</p>
      )}
    </div>
  );
};

const TodoList = ({ todolist, deleteTodo, editTodo }) => {
  return (
    <li>
      <span>{todolist.todo}</span>
      <div>
        <button type="button" onClick={() => editTodo(todolist.id)}>
          Edit
        </button>
        <button type="button" onClick={() => deleteTodo(todolist.id)}>
          Delete
        </button>
      </div>
    </li>
  );
};

export default Todo;
