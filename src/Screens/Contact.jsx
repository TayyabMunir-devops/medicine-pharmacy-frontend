import React, { useState } from "react";
import bg from "../assets/sam.png"; 

export default function ContactFormWithBackground() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ username, email, message });
    alert("Form submitted!");
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* Overlay */}
      {/* <div className="absolute inset-0 bg-white/10"></div> */}

      {/* Form Container */}
      <div className="relative z-10 w-full max-w-md p-6 bg-white/20 backdrop-blur-lg rounded-xl shadow-lg">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center text-white mb-6">Contact</h1>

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

          {/* Email */}
          <div>
            <label className="block text-white font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-lg border border-white/50 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-white font-medium mb-1">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message"
              rows={4}
              className="w-full px-4 py-2 rounded-lg border border-white/50 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
              required
            />
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="px-6 py-2 bg-green-600 w-full text-white font-semibold rounded-lg hover:bg-green-500 transition-colors"
            >
              Submit
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
