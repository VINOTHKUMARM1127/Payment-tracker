import React from "react";
import PaymentList from "../components/PaymentList";

const PaidPage = ({ payments }) => {
  // Filter only Paid payments
  const paidPayments = payments.filter((payment) => payment.status === "Paid");

  return (
    <div className="p-4">
      <PaymentList payments={paidPayments} title="Paid Payments" />
    </div>
  );
};

export default PaidPage;
