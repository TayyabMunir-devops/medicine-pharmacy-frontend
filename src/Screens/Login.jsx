import React, { useState } from "react";
import bg from "../assets/sam.png"; 

export default function LoginFormWithBackground() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ username, password });
    alert("Login submitted!");
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center "
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* Overlay */}
      {/* <div className="absolute inset-0 bg-white/10"></div> */}

      {/* Form Container */}
      <div className="relative z-10 w-full max-w-md p-6 bg-white/30 backdrop-blur-lg rounded-xl shadow-lg">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center text-white mb-6">Login</h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Username */}
          <div>
            <label className="block text-white font-medium mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="w-full px-4 py-2 rounded-lg border border-white/50 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-white font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-2 rounded-lg border border-white/50 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-500 w-full transition-colors"
            >
              Login
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
