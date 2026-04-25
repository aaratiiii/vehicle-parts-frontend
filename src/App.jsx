import { useState } from "react";
import RoleSelection from "./pages/RoleSelection";
import AdminDashboard from "./pages/AdminDashboard";
import StaffDashboard from "./pages/StaffDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import CustomerProfile from "./pages/CustomerProfile";
import "./App.css";

function App() {
  const [role, setRole] = useState("");
  const [customerPage, setCustomerPage] = useState("dashboard");

  if (role === "admin") return <AdminDashboard />;
  if (role === "staff") return <StaffDashboard />;

  if (role === "customer") {
    if (customerPage === "profile") {
      return <CustomerProfile goBack={() => setCustomerPage("dashboard")} />;
    }

    return <CustomerDashboard openProfile={() => setCustomerPage("profile")} />;
  }

  return <RoleSelection setRole={setRole} />;
}

export default App;