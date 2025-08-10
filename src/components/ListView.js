import React, { useState } from "react";

function ListView({ list, onDelete, onReset }) {
  const [ascending, setAscending] = useState(true);

  const sortedList = [...list].sort((a, b) =>
    ascending ? a - b : b - a
  );

  return (
    <div className="card">
      <div className="list-header">
        <h3>Numbers List</h3>
        <div>
          <button className="reset-btn" onClick={onReset}>Reset</button>
          <button className="sort-btn" onClick={() => setAscending(!ascending)}>
            Sort {ascending ? "↑" : "↓"}
          </button>
        </div>
      </div>

      <ul className="list-items">
        {sortedList.map((item, index) => (
          <li key={index}>
            {item} <span className="rank">#{index + 1}</span>
            <button className="delete-btn" onClick={() => onDelete(item)}>×</button>
          </li>
        ))}
      </ul>
      <p className="total-count">Total numbers: {list.length}</p>
    </div>
  );
}

export default ListView;
