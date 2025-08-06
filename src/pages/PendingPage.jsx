import React from "react";

const PendingPage = ({ payments, onMarkPaid, onCancelPayment }) => {
  // Show Pending & Canceled for clarity
  const pendingPayments = payments.filter(
    (p) => p.status === "Pending" || p.status === "Canceled"
  );

  return (
    <div className="p-4">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Pending Payments</h2>

        {pendingPayments.length === 0 ? (
          <p className="text-gray-500">No pending payments.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border px-4 py-2 text-left">Name</th>
                  <th className="border px-4 py-2 text-left">Amount</th>
                  <th className="border px-4 py-2 text-left">Status</th>
                  <th className="border px-4 py-2 text-left">Date</th>
                  <th className="border px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingPayments.map((payment) => (
                  <tr key={payment.id}>
                    <td className="border px-4 py-2">{payment.name}</td>
                    <td className="border px-4 py-2">₹{payment.amount}</td>
                    <td
                      className={`border px-4 py-2 font-medium ${
                        payment.status === "Canceled"
                          ? "text-red-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {payment.status}
                    </td>
                    <td className="border px-4 py-2">{payment.date}</td>
                    <td className="border px-4 py-2 flex gap-2">
                      {payment.status === "Pending" && (
                        <>
                          <button
                            className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
                            onClick={() => onMarkPaid(payment.id)}
                          >
                            Mark as Paid
                          </button>
                          <button
                            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                            onClick={() => onCancelPayment(payment.id)}
                          >
                            Cancel
                          </button>
                        </>
                      )}
                      {payment.status === "Canceled" && (
                        <span className="text-sm text-gray-500 italic">Cancelled</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default PendingPage;
