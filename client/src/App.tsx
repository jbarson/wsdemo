import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [randomNumber, setRandomNumber] = useState<number | null>(null);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8765");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setRandomNumber(data.value);
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    return () => {
      ws.close();
    };
  }, []);

  return (
    <div className="App">
      <h1>WebSocket Random Number Demo</h1>
      <div className="card">
        {randomNumber !== null ? (
          <h2>Current Random Number: {randomNumber}</h2>
        ) : (
          <p>Waiting for server connection...</p>
        )}
        <p className="note">The number updates every 10 seconds</p>
      </div>
    </div>
  );
}

export default App;
