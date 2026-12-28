import { useState, useEffect } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    setInterval(() => {
      setTime(new Date());
    }, 1000);
  }, []);

  return (
    <div className="clock-container">
      <div className="clock-card">
        <h1>Digital Clock</h1>
        <h2>{time.toLocaleTimeString()}</h2>
      </div>
    </div>
  );
}

export default App;
