import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import bg from "./assets/sam.png";
import Navbar from "./layout/Navbar";
import ContactForm from "./Screens/Contact";
import Dashboard from "./Screens/Dashboard";
import Pending from "./Screens/Pending";
import Login from "./Screens/Login";
import Medicine from "./Screens/Medicine"; // Import the new Medicine page

export default function App() {
  const [tasks, setTasks] = useState([]);

  // Add new task from dashboard
  const addTask = (task) => {
    setTasks((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        customerName: task.customerName,
        date: task.date,
        age: task.age,
        medicine: task.medicine || "", // Optional field for medicine
        done: false,
      },
    ]);
  };

  // Update task when editing fields or assigning medicine
  const updateTask = (id, updatedFields) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updatedFields } : task))
    );
  };

  // Mark as done
  const markDone = (id) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: true } : task))
    );
  };

  return (
    <Router>
      <div
        className="min-h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <Navbar />

        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />

          {/* Dashboard route with addTask function */}
          <Route path="/dashboard" element={<Dashboard addTask={addTask} />} />

          {/* Pending route with tasks, updateTask, markDone */}
          <Route
            path="/pending"
            element={
              <Pending
                tasks={tasks}
                setTasks={setTasks}
                markDone={markDone}
              />
            }
          />

          {/* Medicine route */}
          <Route
            path="/medicine"
            element={
              <Medicine
                tasks={tasks}
                addTask={addTask}
                updateTask={updateTask}
              />
            }
          />

          <Route path="/contact" element={<ContactForm />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </Router>
  );
}
