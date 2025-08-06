import React, { useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const ExportPage = ({ payments }) => {
  const [statusFilter, setStatusFilter] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  const exportToExcel = () => {
    let filtered = [...payments];

    // Filter by status
    if (statusFilter !== "All") {
      filtered = filtered.filter((p) => p.status === statusFilter);
    }

    // Filter by date range
    if (fromDate && toDate) {
      const from = new Date(fromDate + "T00:00:00");
      const to = new Date(toDate + "T23:59:59");
      filtered = filtered.filter((p) => {
        const d = new Date(p.date + "T00:00:00");
        return d >= from && d <= to;
      });
    }

    // Sort order (Fixed)
    filtered.sort((a, b) => {
      const dateA = new Date(a.date + "T00:00:00");
      const dateB = new Date(b.date + "T00:00:00");
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });

    if (filtered.length === 0) {
      alert("No data found for the selected filters!");
      return;
    }

    // Add S.No and remove 'id'
    const exportData = filtered.map(({ id, ...rest }, index) => ({
      "S.No": index + 1,
      ...rest,
    }));

    // Calculate summary amounts
    const totalAmount = filtered.reduce((sum, p) => sum + p.amount, 0);
    const paidAmount = payments
      .filter((p) => p.status === "Paid")
      .reduce((sum, p) => sum + p.amount, 0);
    const pendingAmount = payments
      .filter((p) => p.status === "Pending")
      .reduce((sum, p) => sum + p.amount, 0);
    const canceledAmount = payments
      .filter((p) => p.status === "Canceled")
      .reduce((sum, p) => sum + p.amount, 0);

    // Add summary rows (always at the bottom)
    exportData.push({});
    exportData.push({ Summary: `Total Amount: ${totalAmount}` });
    exportData.push({ Summary: `Paid Amount: ${paidAmount}` });
    exportData.push({ Summary: `Pending Amount: ${pendingAmount}` });
    exportData.push({ Summary: `Canceled Amount: ${canceledAmount}` });

    // Convert to worksheet
    const worksheet = XLSX.utils.json_to_sheet(exportData, { skipHeader: false });
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Payments");

    // Save file
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const fileData = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
    });
    saveAs(
      fileData,
      `Payments_${statusFilter}_${new Date().toISOString().slice(0, 10)}.xlsx`
    );
  };

  return (
    <div className="p-4">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold mb-4">Export Payments</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border rounded px-2 py-1 w-full"
            >
              <option value="All">All Payments</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Canceled">Canceled</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">From Date</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="border rounded px-2 py-1 w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">To Date</label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="border rounded px-2 py-1 w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Sort</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="border rounded px-2 py-1 w-full"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>

        <div className="mt-4">
          <button
            onClick={exportToExcel}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded shadow"
          >
            Export to Excel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportPage;
