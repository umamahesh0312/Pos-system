import React, { useState } from "react";
import Sidebar from "./components/sidebar";
import NewInvoice from "./components/NewInvoice";
import ManageInvoice from "./components/ManageInvoice";
import AddCustomer from "./components/AddCustomer";
import ManageCustomer from "./components/ManageCustomer"; // new
import Dashboard from "./components/Dashboard";

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const renderContent = () => {
    switch (activePage) {
      case "new-invoice":
        return <NewInvoice />;
      case "manage-invoice":
        return <ManageInvoice />;
      case "add-customer":
        return <AddCustomer />;
      case "manage-customers": // new
        return <ManageCustomer />;
      case "dashboard":
        return <Dashboard/>
      default:
        return <div>Welcome to Dashboard</div>;
    }
  };

  return (
    <div className="flex">
      <Sidebar setActivePage={setActivePage} />
      <main className="flex-1 bg-gray-100 p-6">{renderContent()}</main>
    </div>
  );
}

export default App;
