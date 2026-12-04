import React, { useState } from "react";
import { FaSearch, FaLocationArrow } from "react-icons/fa";

const SearchBar = ({ onSearch, onLocation }) => {
  const [city, setCity] = useState("");

  const handleSearch = () => {
    if (!city.trim()) return;
    onSearch(city);
    setCity("");
  };

  const styles = {
    container: {
      display: "flex",
      gap: "12px",
      margin: "25px 0",
      width: "100%",
    },
    input: {
      flex: 1,
      padding: "16px",
      borderRadius: "15px",
      border: "none",
      outline: "none",
      fontSize: "16px",
      background: "rgba(255,255,255,0.15)",
      backdropFilter: "blur(15px)",
      color: "#fff",
    },
    button: {
      width: "55px",
      border: "none",
      borderRadius: "15px",
      cursor: "pointer",
      background: "#3B82F6",
      color: "#fff",
      fontSize: "18px",
    },
    locationBtn: {
      width: "55px",
      border: "none",
      borderRadius: "15px",
      cursor: "pointer",
      background: "#10B981",
      color: "#fff",
      fontSize: "18px",
    },
  };

  return (
    <div style={styles.container}>
      <input
        style={styles.input}
        type="text"
        placeholder="Search city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
      />

      <button style={styles.button} onClick={handleSearch}>
        <FaSearch />
      </button>

      <button
        type="button"
        style={styles.locationBtn}
        onClick={onLocation}
        aria-label="Use my location"
      >
        <FaLocationArrow />
      </button>
    </div>
  );
};

export default SearchBar;