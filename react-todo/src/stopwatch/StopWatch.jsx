import React, { useRef, useState } from "react";

function StopWatch() {
  const [time, setTime] = useState(0);
  const timerId = useRef(null);

  function formatTime(seconds) {
    const hrs = Math.floor(seconds / 3600)
      .toString()
      .padStart(2, "0");
    const min = Math.floor((seconds % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const sec = Math.floor(seconds % 60)
      .toString()
      .padStart(2, "0");
    return `${hrs}:${min}:${sec}`;
  }

  const timeStart = () => {
    if (timerId.current === null) {
      timerId.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
  };

  const timePause = () => {
    if(timerId.current !== null)
    clearInterval(timerId.current);
    timerId.current = null;
  };

  const timeReset = () => {
    timePause();
    setTime(0);
  };

  return (
    <div
      style={{
        fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
        textAlign: "center",
        marginTop: 60,
        backgroundColor: "#f0f4f8",
        padding: "40px 20px",
        borderRadius: "12px",
        width: "320px",
        marginLeft: "auto",
        marginRight: "auto",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <h1 style={{ color: "#333", marginBottom: "24px" }}>Stopwatch</h1>

      <div
        style={{
          fontSize: "4rem",
          marginBottom: "30px",
          fontWeight: "700",
          fontVariantNumeric: "tabular-nums",
          color: "#007acc",
          letterSpacing: "2px",
          userSelect: "none",
          backgroundColor: "#fff",
          borderRadius: "8px",
          padding: "16px 25px",
          boxShadow: "inset 0 0 8px rgba(0, 122, 204, 0.2)",
        }}
      >
        {formatTime(time)}
      </div>

      <div>
        <button
          style={{
            backgroundColor: "#007acc",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            padding: "12px 24px",
            marginRight: "15px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#005fa3")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#007acc")}
          onClick={timeStart}
        >
          Start
        </button>

        <button
          style={{
            backgroundColor: "#ffc107",
            color: "#212529",
            border: "none",
            borderRadius: "6px",
            padding: "12px 24px",
            marginRight: "15px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#e6ac00")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#ffc107")}
          onClick={timePause}
        >
          Pause
        </button>

        <button
          style={{
            backgroundColor: "#dc3545",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            padding: "12px 24px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#b02a37")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#dc3545")}
          onClick={timeReset}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default StopWatch;
