import React, { useState } from "react";

const PaymentForm = ({ onAddPayment }) => {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("Pending");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !amount) {
      alert("Please fill all fields");
      return;
    }

const newPayment = {
  id: Date.now(),
  name,
  amount: parseFloat(amount),
  status,
  date: date, // ✅ use selected date
};


    onAddPayment(newPayment);

    // Reset form
    setName("");
    setAmount("");
    setStatus("Pending");
    setDate(new Date().toISOString().split("T")[0]);
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">Add Payment</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name Field */}
        <div>
          <label className="block mb-1 text-gray-600 font-medium">Name</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Amount Field */}
        <div>
          <label className="block mb-1 text-gray-600 font-medium">Amount</label>
          <input
            type="number"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        {/* Status Field */}
        <div>
          <label className="block mb-1 text-gray-600 font-medium">Status</label>
          <select
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="Paid">Paid</option>
          </select>
        </div>

        {/* Status Field */}
        <div>
          <label className="block mb-1 text-gray-600 font-medium">Date</label>
          <input
            type="date"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white rounded-md py-2 hover:bg-blue-600 transition"
        >
          Add Payment
        </button>
      </form>
    </div>
  );
};

export default PaymentForm;
