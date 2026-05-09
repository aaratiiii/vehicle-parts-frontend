import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PartsPage from "./PartsPage";
import PurchaseInvoice from "./PurchaseInvoice";
import LowStockAlerts from "./LowStockAlerts";
import StaffManagement from "./StaffManagement";
import VendorManagement from "./VendorManagement";
import "./AdminDashboard.css";

function AdminDashboard() {

    const [activePage, setActivePage] = useState("dashboard");
    const [lowStockCount, setLowStockCount] = useState(0);

    const navigate = useNavigate();

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user || user.role !== "Admin") {
            navigate("/");
        }

        loadLowStockCount();

    }, [navigate]);

    const loadLowStockCount = async () => {

        try {

            const response = await fetch("http://localhost:5200/api/Parts");
            const data = await response.json();

            const lowStockParts = data.filter(
                (part) => Number(part.stockQuantity) <= 10
            );

            setLowStockCount(lowStockParts.length);

        } catch (error) {
            console.error(error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/");
    };

    const menuItems = [
        { id: "dashboard", label: "Dashboard" },
        { id: "parts", label: "Parts Management" },
        { id: "vendors", label: "Vendor Management" },
        { id: "staff", label: "Staff Management" },
        { id: "purchase", label: "Purchase Invoice" },
        { id: "reports", label: "Financial Reports" },
        { id: "alerts", label: "Low Stock Alerts" },
    ];

    return (
        <div className="admin-layout">

            <aside className="sidebar">

                <h2 className="logo">🔧 VehicleParts</h2>

                <p className="menu-title">MAIN MENU</p>

                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        className={activePage === item.id ? "active" : ""}
                        onClick={() => setActivePage(item.id)}
                    >
                        {item.label}
                    </button>
                ))}

                <p className="menu-title">ACCOUNT</p>

                <button>Settings</button>

                <button onClick={handleLogout}>
                    Logout
                </button>

            </aside>

            <main className="main-content">

                {activePage === "dashboard" && (

                    <div className="topbar">

                        <div>
                            <h1>Admin Dashboard</h1>
                            <p>
                                Vehicle Parts Selling & Inventory Management System
                            </p>
                        </div>

                        <div className="top-actions">
                            <span className="admin-badge">Admin</span>
                        </div>

                    </div>

                )}

                {activePage === "parts" && (

                    <div className="topbar">

                        <div>
                            <h1>Parts Management</h1>
                            <p>Manage vehicle parts inventory</p>
                        </div>

                        <div className="top-actions">

                            <button
                                className="add-btn"
                                onClick={() => setActivePage("parts")}
                            >
                                + Add Part
                            </button>

                            <span className="admin-badge">Admin</span>

                        </div>

                    </div>

                )}

                {activePage === "dashboard" && (

                    <>

                        <div className="stats-grid">

                            <div className="stat-card">
                                <span className="card-icon">📦</span>
                                <h3>Total Parts</h3>
                                <h2>Active</h2>
                                <p>Inventory overview</p>
                            </div>

                            <div className="stat-card warning">
                                <span className="card-icon">⚠️</span>
                                <h3>Low Stock</h3>
                                <h2>
                                    {lowStockCount}
                                </h2>
                                <p>Parts below 10 quantity</p>
                            </div>

                            <div className="stat-card">
                                <span className="card-icon">🏪</span>
                                <h3>Vendors</h3>
                                <h2>Managed</h2>
                                <p>Supplier records</p>
                            </div>

                            <div className="stat-card">
                                <span className="card-icon">📊</span>
                                <h3>Reports</h3>
                                <h2>Ready</h2>
                                <p>Daily / Monthly / Yearly</p>
                            </div>

                        </div>

                        <div className="dashboard-grid">

                            <section className="panel">

                                <h2>Admin Functions</h2>

                                <div className="function-list">

                                    <div onClick={() => setActivePage("reports")}>
                                        <span>Financial Reports</span>
                                        <button>Open</button>
                                    </div>

                                    <div onClick={() => setActivePage("staff")}>
                                        <span>Staff Registration & Roles</span>
                                        <button>Open</button>
                                    </div>

                                    <div onClick={() => setActivePage("parts")}>
                                        <span>Parts Purchase, Edit & Delete</span>
                                        <button>Open</button>
                                    </div>

                                    <div onClick={() => setActivePage("purchase")}>
                                        <span>Purchase Invoices for Stock Update</span>
                                        <button>Open</button>
                                    </div>

                                    <div onClick={() => setActivePage("vendors")}>
                                        <span>Vendor CRUD Operations</span>
                                        <button>Open</button>
                                    </div>

                                </div>

                            </section>

                            <section className="highlight-card">

                                <h2>Low Stock Notification</h2>

                                <p>
                                    System alerts admin when parts quantity is below 10.
                                </p>

                                <h1>{lowStockCount}</h1>

                                <button onClick={() => setActivePage("alerts")}>
                                    View Alerts
                                </button>

                            </section>

                        </div>

                        <section className="panel">

                            <div className="table-header">
                                <h2>Recent Business Overview</h2>
                                <input type="text" placeholder="Search..." />
                            </div>

                            <table>

                                <thead>

                                <tr>
                                    <th>Module</th>
                                    <th>Description</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>

                                </thead>

                                <tbody>

                                <tr>
                                    <td>Parts</td>
                                    <td>Purchase, edit, delete vehicle parts</td>
                                    <td>
                                        <span className="status done">
                                            Active
                                        </span>
                                    </td>

                                    <td>
                                        <button
                                            className="details-btn"
                                            onClick={() => setActivePage("parts")}
                                        >
                                            Details
                                        </button>
                                    </td>
                                </tr>

                                <tr>
                                    <td>Vendors</td>
                                    <td>Manage supplier information</td>

                                    <td>
                                        <span className="status pending">
                                            Pending
                                        </span>
                                    </td>

                                    <td>
                                        <button
                                            className="details-btn"
                                            onClick={() => setActivePage("vendors")}
                                        >
                                            Details
                                        </button>
                                    </td>
                                </tr>

                                <tr>
                                    <td>Reports</td>
                                    <td>Daily, monthly and yearly financial reports</td>

                                    <td>
                                        <span className="status done">
                                            Ready
                                        </span>
                                    </td>

                                    <td>
                                        <button
                                            className="details-btn"
                                            onClick={() => setActivePage("reports")}
                                        >
                                            Details
                                        </button>
                                    </td>
                                </tr>

                                </tbody>

                            </table>

                        </section>

                    </>

                )}

                {activePage === "parts" && <PartsPage />}

                {activePage === "vendors" && <VendorManagement />}

                {activePage === "purchase" && <PurchaseInvoice />}

                {activePage === "alerts" && <LowStockAlerts />}

                {activePage === "staff" && <StaffManagement />}

                {activePage !== "dashboard" &&
                    activePage !== "parts" &&
                    activePage !== "vendors" &&
                    activePage !== "purchase" &&
                    activePage !== "alerts" &&
                    activePage !== "staff" && (

                        <section className="panel">

                            <h2>
                                {menuItems.find((item) => item.id === activePage)?.label}
                            </h2>

                            <p>
                                This section will be developed according to the coursework feature requirement.
                            </p>

                        </section>

                    )}

            </main>

        </div>
    );
}

export default AdminDashboard;