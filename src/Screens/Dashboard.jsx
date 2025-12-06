import React, { useState } from "react";
import bg from "../assets/sam.png"; 

export default function DashboardFormWithBackground() {
  const [customerName, setCustomerName] = useState("");
  const [date, setDate] = useState("");
  const [age, setAge] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ customerName, date, age });
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* Overlay */}
      {/* <div className="absolute inset-0 bg-white/10"></div> */}

      {/* Form Container */}
      <div className="relative z-10 max-w-md w-full p-6 bg-white/20 backdrop-blur-lg rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-white mb-6">
          Dashboard
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Customer Name */}
          <div>
            <label className="block text-white font-medium mb-1">
              Customer Name
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Enter customer name"
              className="w-full px-4 py-2 rounded-lg border border-white/50 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          {/* Calendar */}
          <div>
            <label className="block text-white font-medium mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-white/50 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          {/* Age Selector */}
       <div>
  <label className="block text-white font-medium mb-1 text-sm">Age</label>
  <select
    value={age}
    onChange={(e) => setAge(e.target.value)}
    className="w-full px-4 py-2 text-sm rounded-lg border border-white/50 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-green-400"
    required
  >
    <option value="" className="text-black">Select Age</option>
    {Array.from({ length: 100 }, (_, i) => i + 1).map((num) => (
      <option key={num} value={num} className="text-black">
        {num}
      </option>
    ))}
  </select>
</div>


          {/* Apply Filter Button */}
          <div className="text-center">
            <button
              type="submit"
              className="px-6 py-2 bg-green-600 w-full text-white font-semibold rounded-lg hover:bg-green-500 transition-colors"
            >
              Apply Filter
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
