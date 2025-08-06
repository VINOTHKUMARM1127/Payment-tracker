import React, { useState, useEffect } from "react";
import PaymentForm from "./components/PaymentForm";
import PendingPage from "./pages/PendingPage";
import PaidPage from "./pages/PaidPage";
import HistoryPage from "./pages/HistoryPage";
import ExportPage from "./pages/ExportPage";

const App = () => {
  // Load from localStorage only once at start
  const [payments, setPayments] = useState(() => {
    const saved = localStorage.getItem("payments");
    return saved ? JSON.parse(saved) : [];
  });

  const [page, setPage] = useState("form"); // form | pending | paid | history | export

  // Save to localStorage whenever payments change
  useEffect(() => {
    localStorage.setItem("payments", JSON.stringify(payments));
  }, [payments]);

  // Add new payment
  const handleAddPayment = (payment) => {
    setPayments([...payments, payment]);
  };

  // Mark as Paid
  const handleMarkPaid = (id) => {
    setPayments(
      payments.map((p) =>
        p.id === id ? { ...p, status: "Paid" } : p
      )
    );
  };

  // Cancel Payment (mark as canceled)
  const handleCancelPayment = (id) => {
    setPayments(
      payments.map((p) =>
        p.id === id ? { ...p, status: "Canceled" } : p
      )
    );
  };

  // Monthly total calculation (skip canceled)
  const getMonthlyTotal = () => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    return payments
      .filter((p) => {
        const d = new Date(p.date);
        return (
          d.getMonth() === currentMonth &&
          d.getFullYear() === currentYear &&
          p.status !== "Canceled"
        );
      })
      .reduce((sum, p) => sum + p.amount, 0);
  };

  // Button component for cleaner nav
  const NavButton = ({ label, value }) => (
    <button
      className={`px-4 py-2 rounded ${
        page === value ? "bg-blue-500 text-white" : "bg-white shadow"
      }`}
      onClick={() => setPage(value)}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {/* Navigation */}
      <div className="max-w-4xl mx-auto mb-6 flex gap-3 justify-center flex-wrap">
        <NavButton label="Add Payment" value="form" />
        <NavButton label="Pending" value="pending" />
        <NavButton label="Paid" value="paid" />
        <NavButton label="History" value="history" />
        <NavButton label="Export" value="export" />
      </div>

      {/* Monthly total */}
      <div className="max-w-4xl mx-auto mb-4 bg-white shadow rounded p-4 text-center">
        <h2 className="text-lg font-semibold text-gray-700">
          Monthly Total: ₹{getMonthlyTotal()}
        </h2>
      </div>

      {/* Page Content */}
      {page === "form" && <PaymentForm onAddPayment={handleAddPayment} />}
      {page === "pending" && (
        <PendingPage
          payments={payments}
          onMarkPaid={handleMarkPaid}
          onCancelPayment={handleCancelPayment}
        />
      )}
      {page === "paid" && <PaidPage payments={payments} />}
      {page === "history" && <HistoryPage payments={payments} />}
      {page === "export" && <ExportPage payments={payments} />}
    </div>
  );
};

export default App;
