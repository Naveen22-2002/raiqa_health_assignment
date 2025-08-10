import React, { useState } from "react";
import Counter from "./components/Counter";
import ListView from "./components/ListView";
import "./App.css";

function App() {
  const [list, setList] = useState([]);

  const handleAdd = (value) => {
    if (!list.includes(value)) {
      setList([...list, value]);
    }
  };

  const handleDelete = (value) => {
    setList(list.filter((num) => num !== value));
  };

  const handleReset = () => {
    setList([]);
  };

  return (
    <div className="app">
      <h1>Counter & List App</h1>
      <Counter onAdd={handleAdd} />
      <ListView list={list} onDelete={handleDelete} onReset={handleReset} />
    </div>
  );
}

export default App;
