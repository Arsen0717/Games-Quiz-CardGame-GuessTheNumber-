import  { useState } from 'react';
import './MultiplicationTable.css';

const MultiplicationTable = ({ searchTerm }) => {
     const isVisible = 'multiplication բազմապատկում աղյուսակ'.includes(searchTerm.toLowerCase());
  if (!isVisible) return null;

  const [rows, setRows] = useState('');
  const [cols, setCols] = useState('');
  const [grid, setGrid] = useState([]);

  const generateGrid = () => {
    const rowCount = parseInt(rows);
    const colCount = parseInt(cols);
    if (isNaN(rowCount) || isNaN(colCount) || rowCount <= 0 || colCount <= 0) return;

    const newGrid = Array.from({ length: rowCount }, (_, i) =>
      Array.from({ length: colCount }, (_, j) => `${i + 1},${j + 1}`)
    );
    setGrid(newGrid);
  };

  return (
    <div className="gridgame-container">
      <h2>🧩 Ցանցի Խաղ</h2>
      <div className="inputs">
        <input
          type="number"
          placeholder="Տողերի քանակ"
          value={rows}
          onChange={(e) => setRows(e.target.value)}
        />
        <input
          type="number"
          placeholder="Սյուների քանակ"
          value={cols}
          onChange={(e) => setCols(e.target.value)}
        />
        <button onClick={generateGrid}>Ստեղծել</button>
      </div>

      <div className="grid">
        {grid.map((row, rowIndex) => (
          <div className="grid-row" key={rowIndex}>
            {row.map((cell, colIndex) => (
              <div className="grid-cell" key={colIndex}>{cell}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};



export default MultiplicationTable;
