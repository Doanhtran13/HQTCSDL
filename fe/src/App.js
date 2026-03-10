import React, { useState } from 'react';
import axios from 'axios';
import './App.css'; // Import file CSS vào đây

function App() {
  const [query, setQuery] = useState("SELECT * FROM ");
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  const runQuery = () => {
    setError("");
    axios.post('http://localhost:5000/api/query', { sqlQuery: query })
      .then(res => setData(res.data))
      .catch(err => {
        const msg = err.response ? err.response.data : "Lỗi kết nối Server";
        setError(msg);
      });
  };

  return (
    <div className="container">
      <header className="header">
        <h1 className="title">SQL Terminal</h1>
      </header>

      <main>
        <div className="editor-wrapper">
          <div className="section-header">Query Editor (SQL)</div>
          <textarea 
            className="sql-textarea"
            value={query} 
            onChange={(e) => setQuery(e.target.value)}
            spellCheck="false"
          />
          <button onClick={runQuery} className="run-button">
            EXECUTE QUERY
          </button>
        </div>

        {error && (
          <div className="error-box">
            <strong>[System Error]:</strong> {error}
          </div>
        )}

        <div className="result-wrapper">
          <div className="section-header">Result Grid</div>
          <div className="table-container">
            {data.length > 0 ? (
              <table className="data-table">
                <thead>
                  <tr>
                    {Object.keys(data[0]).map(key => <th key={key}>{key}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {data.map((row, i) => (
                    <tr key={i}>
                      {Object.values(row).map((val, j) => <td key={j}>{val}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-state">No data to display. Please run a query.</div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;