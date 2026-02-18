import React, { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import ProfileCard from "./components/ProfileCard";
import profiles from "./data";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="card-container">
        {profiles.map((profile) => (
          <ProfileCard key={profile.id} {...profile} />
        ))}
      </div>
    </div>
  );
}

export default App;
