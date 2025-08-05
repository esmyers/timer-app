import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(45);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((previousTime) => {
        if (previousTime === 1) {
          setIsRunning(!isRunning);
          return isRunning ? 15 : 45;
        }
        return previousTime - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div className="App">
      <h1>Timer</h1>
      <div className={`clock ${isRunning ? "green" : "red"}`}>
        {time < 10 ? `0${time}` : time}
      </div>
    </div>
  );
}

export default App;
