import React, { useState } from "react";
import {
  FaTachometerAlt,
  FaFileInvoice,
  FaUsers,
  FaCapsules,
  FaBuilding,
  FaCartPlus,
  FaUndo,
  FaClipboardList,
  FaMoneyBill,
} from "react-icons/fa";

const Sidebar = ({ setActivePage }) => {
  const [openInvoice, setOpenInvoice] = useState(false);
  const [openCustomer, setOpenCustomer] = useState(false);

  return (
    <div className="w-64 bg-[#2C3E50] text-white min-h-screen p-4 overflow-auto">
      {/* Logo + Admin */}
      <div className="text-center mb-6">
        <img
          src="/logoA.png"
          alt="Logo"
          className="mx-auto w-16 h-16 rounded-full mb-2"
        />
        <p className="font-bold">ADMIN USER</p>
        <p className="text-green-400 text-sm">● Online</p>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {/* Dashboard */}
        <SidebarItem
          icon={<FaTachometerAlt />}
          label="Dashboard"
          onClick={() => setActivePage("dashboard")}
        />

        {/* Invoice Dropdown */}
        <div>
          <div
            className="flex items-center space-x-2 cursor-pointer hover:bg-[#34495E] p-2 rounded"
            onClick={() => setOpenInvoice(!openInvoice)}
          >
            <FaFileInvoice />
            <span>Invoice</span>
          </div>

          {openInvoice && (
            <div className="ml-8 mt-1 space-y-1 text-sm">
              <DropdownItem
                label="New Invoice"
                onClick={() => setActivePage("new-invoice")}
              />
              <DropdownItem
                label="Manage Invoice"
                onClick={() => setActivePage("manage-invoice")}
              />
              <DropdownItem label="POS Invoice" />
              <DropdownItem label="GUI POS" />
            </div>
          )}
        </div>

        {/* Customer Dropdown */}
        <div>
          <div
            className="flex items-center space-x-2 cursor-pointer hover:bg-[#34495E] p-2 rounded"
            onClick={() => setOpenCustomer(!openCustomer)}
          >
            <FaUsers />
            <span>Customer</span>
          </div>

          {openCustomer && (
            <div className="ml-8 mt-1 space-y-1 text-sm">
              <DropdownItem
                label="Add Customer"
                onClick={() => setActivePage("add-customer")}
              />
              <DropdownItem
                label="Manage Customers"
                onClick={() => setActivePage("manage-customers")}
              />
              <DropdownItem
                label="Credit Customer"
                onClick={() => setActivePage("credit-customers")}
              />
            </div>
          )}
        </div>

        {/* Other Modules */}
        <SidebarItem icon={<FaCapsules />} label="Medicine" />
        <SidebarItem icon={<FaBuilding />} label="Manufacturer" />
        <SidebarItem icon={<FaCartPlus />} label="Purchase" />
        <SidebarItem icon={<FaUndo />} label="Return" />
        <SidebarItem icon={<FaClipboardList />} label="Report" />
        <SidebarItem icon={<FaMoneyBill />} label="Accounts" />
      </nav>
    </div>
  );
};

const SidebarItem = ({ icon, label, onClick }) => (
  <div
    className="flex items-center space-x-2 cursor-pointer hover:bg-[#34495E] p-2 rounded"
    onClick={onClick}
  >
    <div>{icon}</div>
    <span>{label}</span>
  </div>
);

const DropdownItem = ({ label, onClick }) => (
  <div
    className="cursor-pointer hover:text-green-400 px-2 py-1"
    onClick={onClick}
  >
    {label}
  </div>
);

export default Sidebar;
