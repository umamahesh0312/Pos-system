import React from "react";
import {FaSignOutAlt,FaBell,FaExclamationTriangle, FaCog,FaFileInvoiceDollar,FaPlusSquare ,FaCapsules,FaUserPlus,FaChartLine,FaClipboardList,FaCalendarDay,FaWarehouse  } from "react-icons/fa";

const Dashboard = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* ✅ Topbar */}
      <div className="flex justify-between items-center bg-white p-4 shadow-md mb-6">
        <div className="space-x-2">
          {["Invoice", "Customer Receive", "Manufacturer Payment", "Purchase"].map((btn, i) => (
            <button
              key={i}
              className="px-3 py-1 border border-green-600 text-green-700 rounded hover:bg-green-100 text-sm"
            >
              {btn}
            </button>
          ))}
        </div>
        <div className="flex items-center space-x-4 text-gray-600 text-lg">
          <FaBell className="cursor-pointer hover:text-black" />
          <FaExclamationTriangle className="cursor-pointer hover:text-black" />
          <FaCog className="cursor-pointer hover:text-black" />
          <FaSignOutAlt className="cursor-pointer hover:text-black" />
        </div>
      </div>

      {/* ✅ Dashboard Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {[
          { title: "Total Customer", value: 3 },
          { title: "Total Manufacturer", value: 4387 },
          { title: "Total Medicine", value: 4313 },
          { title: "Out Of Stock", value: 4306 },
          { title: "Expired", value: 15 },
          { title: "Total Invoice", value: 49 },
        ].map((item, i) => (
          <div key={i} className="bg-white p-4 rounded shadow">
            <p className="text-xl font-bold text-green-600">{item.value} ▲</p>
            <p className="text-sm text-gray-500 mt-1">{item.title}</p>
            <div className="mt-2 h-6 bg-green-200 rounded-full" /> {/* fake chart */}
          </div>
        ))}
      </div>

      {/* ✅ Action Tiles */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
            { title: "Create POS Invoice", icon: <FaFileInvoiceDollar /> },
            { title: "Create New Invoice", icon: <FaPlusSquare /> },
            { title: "Add Medicine", icon: <FaCapsules /> },
            { title: "Add Customer", icon: <FaUserPlus /> },
            { title: "Sales Report", icon: <FaChartLine /> },
            { title: "Purchase Report", icon: <FaClipboardList /> },
            { title: "Stock Report", icon: <FaWarehouse /> },
            { title: "Todays Report", icon: <FaCalendarDay /> },
        ].map((item, i) => (
            <div
            key={i}
            className="flex items-center bg-white p-4 rounded-lg shadow-md hover:shadow-lg hover:bg-green-50 transition cursor-pointer"
            >
            <div className="text-green-600 text-xl mr-4">{item.icon}</div>
            <div className="text-gray-800 font-semibold">{item.title}</div>
            </div>
        ))}
        </div>

    </div>
  );
};

export default Dashboard;
