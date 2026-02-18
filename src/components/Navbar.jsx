import React from "react";

function Navbar({ darkMode, setDarkMode }) {
  return (
    <div className="navbar">
      <h2>Profile Dashboard</h2>
      <button onClick={() => setDarkMode(!darkMode)} className="toggle-btn">
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  );
}

export default Navbar;
