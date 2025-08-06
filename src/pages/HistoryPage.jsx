import React from "react";
import HistoryList from "../components/HistoryList";

const HistoryPage = ({ payments }) => {
  return (
    <div className="p-4">
      <HistoryList payments={payments} />
    </div>
  );
};

export default HistoryPage;
