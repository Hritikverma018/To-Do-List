import { useEffect, useRef, useState } from 'react';
import './css/Todo.css';
import TodoItems from './TodoItems';

let count = 0;

export const Todo = () => {
  const [todos, setTodos] = useState([]);
  const inputRef = useRef(null);

  // Add new tasks
  const add = () => {
    const value = inputRef.current.value.trim();
    if (value === "") return;

    const newTodos = [];

    if (!isNaN(value) && Number(value) > 0) {
      const num = Number(value);
      for (let i = 1; i <= num; i++) {
        newTodos.push({
          no: count++,
          text: `${i}`,
          display: false,
        });
      }
    } else {
      newTodos.push({
        no: count++,
        text: value,
        display: false,
      });
    }

    setTodos([...todos, ...newTodos]);
    inputRef.current.value = "";
  };

  // Load from localStorage on first render
  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    const storedCount = localStorage.getItem("todos_count");

    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }

    if (storedCount) {
      count = Number(storedCount);
    }
  }, []);

  // Save todos & count to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
    localStorage.setItem("todos_count", count);
    console.log("Saved to localStorage:", todos);
  }, [todos]);

  return (
    <div className='todo'>
      <div className="todo-header">To-Do List</div>
      <div className="todo-add">
        <input
          ref={inputRef}
          type="text"
          placeholder='Add Your Task'
          className='todo-input'
        />
        <div onClick={add} className="todo-add-btn">ADD</div>
      </div>
      <div className="todo-list">
        {todos.map((item, index) => (
          <TodoItems
            key={item.no}
            no={item.no}
            display={item.display}
            text={item.text}
            setTodos={setTodos}
          />
        ))}
      </div>
    </div>
  );
};