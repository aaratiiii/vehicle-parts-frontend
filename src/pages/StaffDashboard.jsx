import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./StaffDashboard.css";

function StaffDashboard() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/");
    };

    const [customers] = useState([
        {
            id: 1,
            name: "Ram Sharma",
            phone: "9800000000",
            vehicle: "BA 12 PA 3456",
            history: "Brake Pad",
            creditStatus: "Clear",
        },
        {
            id: 2,
            name: "Sita Thapa",
            phone: "9811111111",
            vehicle: "BA 15 CHA 7788",
            history: "Oil Filter",
            creditStatus: "Pending",
        },
    ]);

    const [search, setSearch] = useState("");

    const [invoice, setInvoice] = useState({
        part: "",
        price: "",
        quantity: "",
    });

    const handleInvoiceChange = (e) => {
        setInvoice({ ...invoice, [e.target.name]: e.target.value });
    };

    const total = Number(invoice.price) * Number(invoice.quantity);
    const discount = total > 5000 ? total * 0.1 : 0;
    const finalAmount = total - discount;

    const filteredCustomers = customers.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.phone.includes(search) ||
        c.vehicle.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="staff-layout">
            <div className="staff-topbar">
                <div>
                    <h1>Staff Dashboard</h1>
                    <p>Manage customers, sales, and invoices</p>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <Link to="/staff/customer-register" className="register-btn">
                        + Register Customer
                    </Link>

                    <span className="staff-badge">Staff</span>

                    <button className="logout-btn" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </div>

            <div className="staff-stats">
                <div>
                    <h3>Total Customers</h3>
                    <h2>{customers.length}</h2>
                </div>

                <div>
                    <h3>Total Sales</h3>
                    <h2>Rs. {finalAmount || 0}</h2>
                </div>

                <div>
                    <h3>Loyalty Discount</h3>
                    <h2>Rs. {discount}</h2>
                </div>
            </div>

            <div className="staff-grid">
                <div className="card">
                    <h2>Create Sales Invoice</h2>

                    <input
                        name="part"
                        placeholder="Part Name"
                        value={invoice.part}
                        onChange={handleInvoiceChange}
                    />

                    <input
                        name="price"
                        placeholder="Price"
                        type="number"
                        value={invoice.price}
                        onChange={handleInvoiceChange}
                    />

                    <input
                        name="quantity"
                        placeholder="Quantity"
                        type="number"
                        value={invoice.quantity}
                        onChange={handleInvoiceChange}
                    />

                    <div className="invoice-summary">
                        <p>Total: Rs. {total || 0}</p>
                        <p>Discount: Rs. {discount}</p>
                        <h3>Final: Rs. {finalAmount || 0}</h3>
                    </div>

                    <button className="invoice-btn">Generate Invoice</button>
                </div>

                <div className="card">
                    <div className="table-header">
                        <h2>Recent Customers</h2>
                        <input
                            placeholder="Search..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <table>
                        <thead>
                        <tr>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Vehicle</th>
                        </tr>
                        </thead>

                        <tbody>
                        {filteredCustomers.length === 0 ? (
                            <tr>
                                <td colSpan="3">No customers found</td>
                            </tr>
                        ) : (
                            filteredCustomers.map((c) => (
                                <tr key={c.id}>
                                    <td>{c.name}</td>
                                    <td>{c.phone}</td>
                                    <td>{c.vehicle}</td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="card">
                <div className="table-header">
                    <h2>Customer Records</h2>
                    <input
                        placeholder="Search by name, phone or vehicle..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <table>
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Vehicle</th>
                        <th>Purchase History</th>
                        <th>Credit Status</th>
                    </tr>
                    </thead>

                    <tbody>
                    {filteredCustomers.length === 0 ? (
                        <tr>
                            <td colSpan="6">No customers</td>
                        </tr>
                    ) : (
                        filteredCustomers.map((c) => (
                            <tr key={c.id}>
                                <td>{c.id}</td>
                                <td>{c.name}</td>
                                <td>{c.phone}</td>
                                <td>{c.vehicle}</td>
                                <td>{c.history || "N/A"}</td>
                                <td>{c.creditStatus || "Clear"}</td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default StaffDashboard;