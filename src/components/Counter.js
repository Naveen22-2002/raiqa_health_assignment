import React, { useState } from "react";

function Counter({ onAdd }) {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count > 0 ? count - 1 : 0);

  const addValue = () => {
    if (count > 0) {
      onAdd(count);
      setCount(0);
    }
  };

  return (
    <div className="card">
      <h3>Counter</h3>
      <div className="counter-display">
        <button className="circle-btn" onClick={decrement}>-</button>
        <span className="count">{count}</span>
        <button className="circle-btn" onClick={increment}>+</button>
      </div>
      <button className="add-btn" onClick={addValue}>Add to List</button>
    </div>
  );
}

export default Counter;
