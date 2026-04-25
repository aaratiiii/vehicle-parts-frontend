import { useState } from "react";
import RoleSelection from "./pages/RoleSelection";
import AdminDashboard from "./pages/AdminDashboard";
import StaffDashboard from "./pages/StaffDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import "./App.css";

function App() {
  const [role, setRole] = useState("");

  if (role === "admin") return <AdminDashboard />;
  if (role === "staff") return <StaffDashboard />;
  if (role === "customer") return <CustomerDashboard />;

  return <RoleSelection setRole={setRole} />;
}

export default App;