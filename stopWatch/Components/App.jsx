import React, { useState, useRef } from "react";

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);

  const start = () => {
    if (!isRunning) {
      setIsRunning(true);
      timerRef.current = setInterval(() => {
        setTime((t) => t + 1);
      }, 1000);
    }
  };

  const stop = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
    setIsRunning(false);
  };

  const restart = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
    setTime(0);
    setIsRunning(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Stopwatch is : {time}s</h1>
      <button onClick={start}>Start</button>
      <br />
      <button onClick={stop}>Stop</button>
      <br />
      <button onClick={restart}>Restart</button>
    </div>
  );
}
