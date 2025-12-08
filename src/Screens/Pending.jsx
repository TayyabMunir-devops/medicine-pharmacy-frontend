import React from "react";
import bg from "../assets/sam.png";

export default function Pending({ tasks, setTasks, markDone }) {
  // Update task when input changes
  const handleChange = (id, field, value) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, [field]: value } : task))
    );
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="relative z-10 w-full max-w-md p-6 bg-white/20 backdrop-blur-lg rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-white mb-6">Pending Tasks</h1>

        <ul className="space-y-4">
          {tasks.map((task) => (
            <li key={task.id} className="flex flex-col gap-2 bg-white/10 rounded-lg p-3 text-white">
              <input
                type="text"
                value={task.customerName}
                onChange={(e) => handleChange(task.id, "customerName", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/50 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <input
                type="date"
                value={task.date}
                onChange={(e) => handleChange(task.id, "date", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/50 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <select
                value={task.age}
                onChange={(e) => handleChange(task.id, "age", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/50 text-white focus:outline-none focus:ring-2 focus:ring-green-400"
              >
                {Array.from({ length: 100 }, (_, i) => i + 1).map((num) => (
                  <option key={num} value={num} className="text-black">{num}</option>
                ))}
              </select>

              <button
                onClick={() => markDone(task.id)}
                disabled={task.done}
                className={`px-4 py-1 rounded-lg font-semibold transition-colors ${
                  task.done
                    ? "bg-gray-500 cursor-not-allowed"
                    : "bg-green-600 hover:bg-green-500"
                }`}
              >
                {task.done ? "Done" : "Mark as Done"}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
