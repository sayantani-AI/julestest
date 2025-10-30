import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [flows, setFlows] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      axios.get('http://localhost:5000/api/flows')
        .then(response => {
          setFlows(response.data.flows);
        })
        .catch(error => {
          console.error('There was an error fetching the data!', error);
        });
    }, 1000); // Fetch data every second
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Network Flow Monitor</h1>
      </header>
      <div className="flow-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Source IP</th>
              <th>Destination IP</th>
              <th>Protocol</th>
              <th>Port</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {flows.map(flow => (
              <tr key={flow.id}>
                <td>{flow.id}</td>
                <td>{flow.src_ip}</td>
                <td>{flow.dest_ip}</td>
                <td>{flow.protocol}</td>
                <td>{flow.port}</td>
                <td>{new Date(flow.timestamp * 1000).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
