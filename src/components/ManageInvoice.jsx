import React, { useState } from "react";

const ManageInvoice = () => {
  const [invoices, setInvoices] = useState([
    {
      id: 1,
      invoiceNo: "INV-1001",
      customerName: "John Doe",
      date: "2025-08-10",
      totalAmount: 1500,
      status: "Paid",
    },
    {
      id: 2,
      invoiceNo: "INV-1002",
      customerName: "Jane Smith",
      date: "2025-08-09",
      totalAmount: 2300,
      status: "Unpaid",
    },
    {
      id: 3,
      invoiceNo: "INV-1003",
      customerName: "Michael Johnson",
      date: "2025-08-08",
      totalAmount: 800,
      status: "Paid",
    },
  ]);

  const handleView = (id) => {
    alert(`View invoice with ID: ${id}`);
  };

  const handleEdit = (id) => {
    alert(`Edit invoice with ID: ${id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this invoice?")) {
      setInvoices((prev) => prev.filter((invoice) => invoice.id !== id));
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Manage Invoice</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border">Invoice No</th>
              <th className="px-4 py-2 border">Customer Name</th>
              <th className="px-4 py-2 border">Date</th>
              <th className="px-4 py-2 border">Total Amount</th>
              <th className="px-4 py-2 border">Status</th>
              <th className="px-4 py-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="text-center">
                <td className="px-4 py-2 border">{invoice.invoiceNo}</td>
                <td className="px-4 py-2 border">{invoice.customerName}</td>
                <td className="px-4 py-2 border">{invoice.date}</td>
                <td className="px-4 py-2 border">₹{invoice.totalAmount}</td>
                <td
                  className={`px-4 py-2 border font-semibold ${
                    invoice.status === "Paid" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {invoice.status}
                </td>
                <td className="px-4 py-2 border space-x-2">
                  <button
                    onClick={() => handleView(invoice.id)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleEdit(invoice.id)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(invoice.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {invoices.length === 0 && (
              <tr>
                <td colSpan="6" className="text-gray-500 p-4">
                  No invoices found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageInvoice;
