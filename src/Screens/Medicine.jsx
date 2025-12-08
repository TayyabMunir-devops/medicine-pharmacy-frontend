import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { jsPDF } from "jspdf";
import bg from "../assets/sam.png";

export default function Medicine() {
  const location = useLocation();
  const { customerName, age, date } = location.state || {};

  // Load saved entries from localStorage
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem("medicineEntries");
    return saved ? JSON.parse(saved) : [];
  });

  const [medicine, setMedicine] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Save medicine entry
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!medicine || quantity <= 0) return;

    const newEntry = {
      id: entries.length + 1,
      customerName,
      age,
      date,
      medicine,
      quantity,
    };

    const updatedEntries = [...entries, newEntry];
    setEntries(updatedEntries);

    // Save permanently in localStorage
    localStorage.setItem("medicineEntries", JSON.stringify(updatedEntries));

    // Auto-generate PDF after saving
    generatePDF(updatedEntries);

    // Reset fields
    setMedicine("");
    setQuantity(1);
  };

  // PDF generator
  const generatePDF = (data) => {
    if (!data || data.length === 0) return;

    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Medicine Assignment Report", 105, 15, { align: "center" });

    let y = 30;

    data.forEach((entry) => {
      doc.setFontSize(12);
      doc.text(`Customer Name: ${entry.customerName}`, 10, y);
      doc.text(`Age: ${entry.age}`, 10, y + 6);
      doc.text(`Date: ${entry.date}`, 10, y + 12);
      doc.text(`Medicine: ${entry.medicine}`, 10, y + 18);
      doc.text(`Quantity: ${entry.quantity}`, 10, y + 24);

      y += 36;

      if (y > 270) {
        doc.addPage();
        y = 20;
      }
    });

    // Auto-save PDF
    doc.save("medicine_report.pdf");
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex flex-col items-center justify-start pt-10"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="relative mt-20 z-10 w-full max-w-md p-6 bg-white/20 backdrop-blur-lg rounded-xl shadow-lg mb-6">
        <h1 className="text-3xl font-bold text-center text-white mb-6">
          Medicine Assignment
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4 ">
          {/* Customer Info (unchanged UI, just border fixed) */}
          <input
            type="text"
            value={customerName || ""}
            readOnly
            className="w-full px-4 py-2 rounded-lg border bg-white/10 text-white placeholder-white/70 
            focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <input
            type="date"
            value={date || ""}
            readOnly
            className="w-full px-4 py-2 rounded-lg border bg-white/10 text-white placeholder-white/70 
            focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <input
            type="number"
            value={age || ""}
            readOnly
            className="w-full px-4 py-2 rounded-lg border bg-white/10 text-white placeholder-white/70 
            focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          {/* Medicine + Quantity */}
          <div className="flex gap-2">
            <input
              type="text"
              value={medicine}
              onChange={(e) => setMedicine(e.target.value)}
              placeholder="Enter medicine name"
              className="flex-1 px-4 py-2 rounded-lg border border-white/50 bg-white/10 text-white 
              placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />

            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              placeholder="Qty"
              className="w-20 px-4 py-2 rounded-lg border border-white/50 bg-white/10 text-white 
              focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2 w-full bg-green-600 text-white font-semibold rounded-lg 
            hover:bg-green-500 transition-colors"
          >
            Save Medicine
          </button>
        </form>
      </div>

      {/* Saved Entries Display */}
      {entries.length > 0 && (
        <div className="w-full max-w-md p-6 bg-white/20 backdrop-blur-lg rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold text-white mb-4 text-center">
            Saved Medicines
          </h2>
          <ul className="space-y-4">
            {entries.map((entry) => (
              <li
                key={entry.id}
                className="bg-white/10 p-3 rounded-lg text-white flex flex-col gap-1"
              >
                <span><strong>Name:</strong> {entry.customerName}</span>
                <span><strong>Age:</strong> {entry.age}</span>
                <span><strong>Date:</strong> {entry.date}</span>
                <span><strong>Medicine:</strong> {entry.medicine}</span>
                <span><strong>Quantity:</strong> {entry.quantity}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
