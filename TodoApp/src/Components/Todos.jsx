import React, { useState } from "react";
import TodoContext from "../TodoContext";
import AddTodo from "../Components/AddTodo";
import TodoList from "../Components/TodoList";

const Todos = () => {
  const [todos, setTodos] = useState([]);

  const addTodo = (title) => {
    const newTodo = { id: Date.now(), title };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <TodoContext.Provider value={{ todos, addTodo, deleteTodo }}>
      <h1>Todo Application</h1>
      <AddTodo />
      <TodoList />
    </TodoContext.Provider>
  );
};

export default Todos;