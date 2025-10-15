import React, { useState, useEffect, useMemo } from "react";


function fetchLargeNumbers() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        Array.from({ length: 10000 }, () => Math.floor(Math.random() * 100000))
      );
    }, 1500);
  });
}



function expensiveSort(numbers, direction) {
  console.log("Expensive sort running...");
  for (let i = 0; i < 10000000; i++) {}
  return [...numbers].sort((a, b) => (direction === "asc" ? a - b : b - a));
}

const ExpensiveCalculationDashboard = () => {
  const [numbers, setNumbers] = useState([]);
  const [sortDir, setSortDir] = useState("asc");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLargeNumbers().then((data) => {
      setNumbers(data);
      setLoading(false);
    });
  }, []);

  const sortedNumbers = useMemo(
    () => expensiveSort(numbers, sortDir),
    [numbers, sortDir]
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Expensive Calculation Dashboard (API Example)</h2>
      {loading ? (
        <p>Loading data from API...</p>
      ) : (
        <>
          <button
            onClick={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}
          >
            Sort: {sortDir}
          </button>
          <ul style={{ maxHeight: 250, overflow: "auto" }}>
            {sortedNumbers.slice(0, 50).map((num, idx) => (
              <li key={idx}>{num}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default ExpensiveCalculationDashboard;
