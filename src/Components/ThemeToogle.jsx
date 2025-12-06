import React, { useEffect, useState } from "react";
import { BsSun, BsMoon } from "react-icons/bs";

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  // apply dark/light mode to <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2 bg-white-700 text-white rounded-full hover:bg-green-600 duration-300"
    >
      {darkMode ? <BsSun size={22} /> : <BsMoon size={22} />}
    </button>
  );
}
