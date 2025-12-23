import React from "react";
import Todos from "./Components/Todos";
import "./App.css";   // single global stylesheet

const App = () => {
  return (
    <div className="todo-app">
      <Todos />
    </div>
  );
};

export default App;