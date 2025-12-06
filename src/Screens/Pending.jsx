import React, { useState } from "react";  
import bg from "../assets/sam.png"; 

export default function PendingTasksWithBackground() {
  const [tasks, setTasks] = useState([
    { id: 1, order: 123, done: false },
    { id: 2, order: 124, done: false },
    { id: 3, order: 125, done: false },
  ]);

  const markDone = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, done: true } : task));
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* Overlay */}
      {/* <div className="absolute inset-0 bg-white/10"></div> */}

      {/* Task Container */}
      <div className="relative z-10 w-full max-w-md p-6 bg-white/20 backdrop-blur-lg rounded-xl shadow-lg">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center text-white mb-6">Pending Tasks</h1>

        {/* Task List */}
        <ul className="space-y-4">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex justify-between items-center bg-white/10 rounded-lg p-3 text-white"
            >
              {/* Order Number */}
              <span className={`${task.done ? "line-through text-gray-300" : ""}`}>
                Order #{task.order}
              </span>

              {/* Done Button */}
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
