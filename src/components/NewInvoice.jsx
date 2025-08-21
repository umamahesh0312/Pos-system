import React, { useState } from "react";

const NewInvoice = () => {
  const [items, setItems] = useState([
    { medicine: "", batch: "", qty: 0, price: 0, discount: 0, total: 0 },
  ]);
  const [isNewCustomer, setIsNewCustomer] = useState(false);
  const [paymentType, setPaymentType] = useState("Cash Payment"); 

  const handleAddRow = () => {
    setItems([
      ...items,
      { medicine: "", batch: "", qty: 0, price: 0, discount: 0, total: 0 },
    ]);
  };

  const toggleCustomer = () => {
    setIsNewCustomer(!isNewCustomer);
  };

  return (
    <div className="bg-white p-6 rounded shadow-md w-full text-black">
      <h2 className="text-xl font-bold mb-4">New Invoice</h2>

      {/* Customer Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        {isNewCustomer ? (
          <>
            <div>
              <label className="block font-medium mb-1">
                Patient Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter patient name"
                className="border w-full p-2 rounded"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">
                Address <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter address"
                className="border w-full p-2 rounded"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">
                Payment Type <span className="text-red-500">*</span>
              </label>
              <select
                className="border w-full p-2 rounded bg-white appearance-none"
                value={paymentType}
                onChange={(e) => setPaymentType(e.target.value)}
              >
                <option>Cash Payment</option>
                <option>Card</option>
                <option>UPI</option>
              </select>
            </div>
          </>
        ) : (
          <>
            <div>
              <label className="block font-medium mb-1">
                Customer Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                defaultValue="Walking Customer"
                className="border w-full p-2 rounded"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">
                Payment Type <span className="text-red-500">*</span>
              </label>
              <select
                className="border w-full p-2 rounded bg-white appearance-none"
                value={paymentType}
                onChange={(e) => setPaymentType(e.target.value)}
              >
                <option>Cash Payment</option>
                <option>Card</option>
                <option>UPI</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={toggleCustomer}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                New Customer
              </button>
            </div>
          </>
        )}
      </div>

      {/* Rest of the component remains the same... */}
      <div className="mb-4">
        <label className="block font-medium mb-1">
          Date <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          className="border w-full p-2 rounded"
          defaultValue="2025-08-07"
        />
      </div>

      {/* Invoice Table */}
      <div className="overflow-x-auto">
        <table className="w-full table-auto border border-collapse">
          <thead className="bg-gray-200">
            <tr>
              <th className="border px-2 py-1">Item Information *</th>
              <th className="border px-2 py-1">Batch *</th>
              <th className="border px-2 py-1">Ava.Qty</th>
              <th className="border px-2 py-1">Expiry</th>
              <th className="border px-2 py-1">Unit</th>
              <th className="border px-2 py-1">Qty *</th>
              <th className="border px-2 py-1">Price *</th>
              <th className="border px-2 py-1">Discount %</th>
              <th className="border px-2 py-1">Total</th>
              <th className="border px-2 py-1">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={idx}>
                <td className="border px-2 py-1">
                  <input
                    type="text"
                    placeholder="Medicine Name"
                    className="w-full border p-1 rounded"
                  />
                </td>
                <td className="border px-2 py-1">
                  <select className="w-full border p-1 rounded">
                    <option>Select option</option>
                  </select>
                </td>
                <td className="border px-2 py-1 text-center">0</td>
                <td className="border px-2 py-1 text-center">-</td>
                <td className="border px-2 py-1 text-center">None</td>
                <td className="border px-2 py-1">
                  <input
                    type="number"
                    className="w-full border p-1 rounded"
                    defaultValue="0.00"
                  />
                </td>
                <td className="border px-2 py-1">
                  <input
                    type="number"
                    className="w-full border p-1 rounded"
                    defaultValue="0.00"
                  />
                </td>
                <td className="border px-2 py-1">
                  <input
                    type="number"
                    className="w-full border p-1 rounded"
                    defaultValue="0.00"
                  />
                </td>
                <td className="border px-2 py-1 text-center">0.00</td>
                <td className="border px-2 py-1 text-center">
                  {idx === items.length - 1 && (
                    <button
                      onClick={handleAddRow}
                      className="bg-cyan-400 px-2 py-1 rounded text-white"
                    >
                      +
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Invoice Details */}
      <div className="mt-4">
        <label className="block font-medium mb-1">Invoice Details</label>
        <textarea
          className="w-full border p-2 rounded"
          rows={3}
          placeholder="Invoice Details"
        ></textarea>
      </div>

      {/* Totals Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div></div>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Invoice Discount:</span>
            <input
              className="w-24 border text-right p-1 rounded"
              value="0.00"
              readOnly
            />
          </div>
          <div className="flex justify-between">
            <span>Total Discount:</span>
            <input
              className="w-24 border text-right p-1 rounded"
              value="0.00"
              readOnly
            />
          </div>
          <div className="flex justify-between">
            <span>Total Tax:</span>
            <input
              className="w-24 border text-right p-1 rounded"
              value="0.00"
              readOnly
            />
          </div>
          <div className="flex justify-between">
            <span>Grand Total:</span>
            <input
              className="w-24 border text-right p-1 rounded"
              value="0.00"
              readOnly
            />
          </div>
          <div className="flex justify-between">
            <span>Previous:</span>
            <input
              className="w-24 border text-right p-1 rounded"
              value="0.00"
              readOnly
            />
          </div>
          <div className="flex justify-between">
            <span>Net Total:</span>
            <input
              className="w-24 border text-right p-1 rounded"
              value="0"
              readOnly
            />
          </div>
          <div className="flex justify-between">
            <span>Paid Amount:</span>
            <input
              className="w-24 border text-right p-1 rounded"
              value="0.00"
              readOnly
            />
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex justify-end gap-4">
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded shadow">
          Submit
        </button>
        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded shadow">
          Paid
        </button>
      </div>
    </div>
  );
};

export default NewInvoice;
