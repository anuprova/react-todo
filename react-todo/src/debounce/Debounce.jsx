import React, { useState, useEffect, useCallback } from "react";

// 🧠 Debounce utility
function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

// 🧠 Child component (memoized)
const SearchResults = React.memo(({ results }) => {
  console.log("Rendering SearchResults...");
  return (
    <ul style={styles.resultsList}>
      {results.length === 0 ? (
        <li style={styles.noData}>No results</li>
      ) : (
        results.map((user) => (
          <li key={user.id} style={styles.resultItem}>
            {user.name}
          </li>
        ))
      )}
    </ul>
  );
});

const DebouncedSearch = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // 🔹 Fetch users from API
  const fetchUsers = async (searchText) => {
    if (!searchText) {
      setResults([]);
      return;
    }
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/users?name_like=${searchText}`
      );
      const data = await res.json();
      setResults(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // 🔹 useCallback → debounce the fetch function
  const debouncedSearch = useCallback(
    debounce((text) => {
      fetchUsers(text);
    }, 500),
    [] // runs once
  );

  // 🔹 Handle input change
  const handleChange = (e) => {
    const text = e.target.value;
    setQuery(text);
    debouncedSearch(text); // 👈 Debounced API call
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>⌨️ Search with Debounce</h1>
      <input
        type="text"
        placeholder="Search users..."
        value={query}
        onChange={handleChange}
        style={styles.input}
      />

      <SearchResults results={results} />
    </div>
  );
};

// 🎨 Styles
const styles = {
  container: {
    fontFamily: "Poppins, sans-serif",
    textAlign: "center",
    marginTop: "50px",
  },
  heading: {
    fontSize: "2rem",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    width: "250px",
    fontSize: "1rem",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  resultsList: {
    listStyle: "none",
    padding: 0,
    marginTop: "20px",
    maxWidth: "300px",
    margin: "20px auto",
  },
  resultItem: {
    background: "#f0f0f0",
    marginBottom: "8px",
    padding: "8px",
    borderRadius: "6px",
  },
  noData: {
    color: "#777",
  },
};

export default DebouncedSearch;
