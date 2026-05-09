import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./StaffDashboard.css";

function StaffDashboard() {
    const navigate = useNavigate();
    const [activePage, setActivePage] = useState("dashboard");
    const [search, setSearch] = useState("");
    const [invoiceHistory, setInvoiceHistory] = useState([]);

    const [customers] = useState([
        { id: 1, name: "Ram Sharma", phone: "9800000000", vehicle: "BA 12 PA 3456", history: "Brake Pad", creditStatus: "Clear" },
        { id: 2, name: "Sita Thapa", phone: "9811111111", vehicle: "BA 15 CHA 7788", history: "Oil Filter", creditStatus: "Pending" },
    ]);

    const [invoice, setInvoice] = useState({
        customer: "",
        customerEmail: "",
        part: "",
        price: "",
        quantity: "",
        paymentStatus: "Paid",
    });

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/");
    };

    const handleInvoiceChange = (e) => {
        setInvoice({ ...invoice, [e.target.name]: e.target.value });
    };

    const total = Number(invoice.price) * Number(invoice.quantity);
    const discount = total > 5000 ? total * 0.1 : 0;
    const finalAmount = total - discount;

    const generateInvoice = () => {
        if (!invoice.customer || !invoice.part || !invoice.price || !invoice.quantity) {
            alert("Please fill all invoice fields.");
            return;
        }

        const newInvoice = {
            id: invoiceHistory.length + 1,
            customer: invoice.customer,
            customerEmail: invoice.customerEmail,
            emailSent: false,
            part: invoice.part,
            quantity: invoice.quantity,
            total,
            discount,
            finalAmount,
            status: invoice.paymentStatus,
            date: new Date().toLocaleDateString(),
        };

        setInvoiceHistory([newInvoice, ...invoiceHistory]);
        alert("Sales invoice generated successfully.");

        setInvoice({
            customer: "",
            part: "",
            price: "",
            quantity: "",
            paymentStatus: "Paid",
        });

        setActivePage("invoices");
    };

    const filteredCustomers = customers.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.phone.includes(search) ||
        c.vehicle.toLowerCase().includes(search.toLowerCase())
    );

    const totalSales = invoiceHistory.reduce((sum, item) => sum + Number(item.finalAmount), 0);
    const totalDiscount = invoiceHistory.reduce((sum, item) => sum + Number(item.discount), 0);
    const pendingCredits = customers.filter((c) => c.creditStatus === "Pending").length;

    const sendInvoiceEmail = (id) => {

        setInvoiceHistory(
            invoiceHistory.map((item) =>
                item.id === id
                    ? { ...item, emailSent: true }
                    : item
            )
        );

        alert("Invoice email sent successfully.");
    };

    return (
        <div className="staff-shell">
            <aside className="staff-sidebar">
                <h2 className="staff-logo">🔧 VehicleParts</h2>

                <p className="menu-title">STAFF MENU</p>

                <button className={activePage === "dashboard" ? "active" : ""} onClick={() => setActivePage("dashboard")}>Dashboard</button>
                <button className={activePage === "sales" ? "active" : ""} onClick={() => setActivePage("sales")}>Sales Invoice</button>
                <button className={activePage === "invoices" ? "active" : ""} onClick={() => setActivePage("invoices")}>Invoice History</button>
                <button className={activePage === "customers" ? "active" : ""} onClick={() => setActivePage("customers")}>Customer Records</button>
                <button className={activePage === "reports" ? "active" : ""} onClick={() => setActivePage("reports")}>Customer Reports</button>

                <p className="menu-title">ACCOUNT</p>

                <Link to="/staff/customer-register" className="side-register">
                    + Register Customer
                </Link>

                <button onClick={handleLogout}>Logout</button>
            </aside>

            <main className="staff-main">
                {activePage === "dashboard" && (
                    <>
                        <div className="staff-topbar">
                            <div>
                                <h1>Staff Dashboard</h1>
                                <p>Manage customers, sales invoices, vehicle records and purchase history</p>
                            </div>

                            <div className="topbar-actions">
                                <Link to="/staff/customer-register" className="register-btn">
                                    + Register Customer
                                </Link>
                                <span className="staff-badge">Staff</span>
                            </div>
                        </div>

                        <div className="staff-stats">
                            <div className="stat-card">
                                <span>👥</span>
                                <h3>Total Customers</h3>
                                <h2>{customers.length}</h2>
                            </div>

                            <div className="stat-card">
                                <span>💰</span>
                                <h3>Total Sales</h3>
                                <h2>Rs. {totalSales}</h2>
                            </div>

                            <div className="stat-card">
                                <span>🎁</span>
                                <h3>Loyalty Discount</h3>
                                <h2>Rs. {totalDiscount}</h2>
                            </div>

                            <div className="stat-card warning">
                                <span>⏳</span>
                                <h3>Pending Credits</h3>
                                <h2>{pendingCredits}</h2>
                            </div>
                        </div>

                        <div className="dashboard-grid">
                            <section className="staff-card">
                                <h2>Staff Functions</h2>

                                <div className="function-list">
                                    <div onClick={() => setActivePage("sales")}>
                                        <span>Create Sales Invoice</span>
                                        <button>Open</button>
                                    </div>

                                    <div onClick={() => setActivePage("customers")}>
                                        <span>Search Customer Records</span>
                                        <button>Open</button>
                                    </div>

                                    <div onClick={() => setActivePage("invoices")}>
                                        <span>View Invoice History</span>
                                        <button>Open</button>
                                    </div>

                                    <div onClick={() => setActivePage("reports")}>
                                        <span>Customer Reports</span>
                                        <button>Open</button>
                                    </div>
                                </div>
                            </section>

                            <section className="highlight-card">
                                <h2>Loyalty Program</h2>
                                <p>Customers receive a 10% discount if they spend more than Rs. 5000 in a single purchase.</p>
                                <h1>10%</h1>
                                <button onClick={() => setActivePage("sales")}>Create Invoice</button>
                            </section>
                        </div>
                    </>
                )}

                {activePage !== "dashboard" && (
                    <div className="staff-page-banner">
                        <div>
                            <h2>
                                {activePage === "sales" && "Sales Invoice"}
                                {activePage === "invoices" && "Invoice History"}
                                {activePage === "customers" && "Customer Records"}
                                {activePage === "reports" && "Customer Reports"}
                            </h2>

                            <p>
                                {activePage === "sales" && "Generate professional customer sales invoices"}
                                {activePage === "invoices" && "View generated invoice records and payment details"}
                                {activePage === "customers" && "Manage customer information and vehicle records"}
                                {activePage === "reports" && "Analyze customer spending and pending credits"}
                            </p>
                        </div>

                        <div className="banner-badge">Staff</div>
                    </div>
                )}

                {activePage === "sales" && (
                    <section className="staff-card">
                        <div className="section-title">
                            <div>
                                <h2>Create Sales Invoice</h2>
                                <p>Sell vehicle parts and generate customer invoice</p>
                            </div>
                        </div>

                        <div className="invoice-layout">
                            <div className="invoice-form">
                                <input name="customer" placeholder="Customer Name" value={invoice.customer} onChange={handleInvoiceChange} />
                                <input
                                    name="customerEmail"
                                    type="email"
                                    placeholder="Customer Email"
                                    value={invoice.customerEmail}
                                    onChange={handleInvoiceChange}
                                />
                                <input name="part" placeholder="Part Name" value={invoice.part} onChange={handleInvoiceChange} />
                                <input name="price" type="number" placeholder="Price" value={invoice.price} onChange={handleInvoiceChange} />
                                <input name="quantity" type="number" placeholder="Quantity" value={invoice.quantity} onChange={handleInvoiceChange} />

                                <select name="paymentStatus" value={invoice.paymentStatus} onChange={handleInvoiceChange}>
                                    <option>Paid</option>
                                    <option>Pending</option>
                                    <option>Credit</option>
                                </select>

                                <button className="invoice-btn" onClick={generateInvoice}>
                                    Generate Sales Invoice
                                </button>
                            </div>

                            <div className="invoice-summary">
                                <h3>Invoice Summary</h3>

                                <div>
                                    <span>Total</span>
                                    <strong>Rs. {total || 0}</strong>
                                </div>

                                <div>
                                    <span>Loyalty Discount</span>
                                    <strong>Rs. {discount}</strong>
                                </div>

                                <div className="final-line">
                                    <span>Final Amount</span>
                                    <strong>Rs. {finalAmount || 0}</strong>
                                </div>

                                <p className="discount-note">
                                    10% discount is applied when purchase amount is above Rs. 5000.
                                </p>
                            </div>
                        </div>
                    </section>
                )}

                {activePage === "invoices" && (
                    <section className="staff-card">
                        <div className="section-title">
                            <div>
                                <h2>Sales Invoice History</h2>
                                <p>Records of generated customer sales invoices</p>
                            </div>
                        </div>

                        <table>
                            <thead>
                            <tr>
                                <th>Invoice ID</th>
                                <th>Customer</th>
                                <th>Part</th>
                                <th>Quantity</th>
                                <th>Total</th>
                                <th>Discount</th>
                                <th>Final</th>
                                <th>Status</th>
                                <th>Email</th>
                                <th>Date</th>
                            </tr>
                            </thead>

                            <tbody>
                            {invoiceHistory.length === 0 ? (
                                <tr>
                                    <td colSpan="9" className="empty-row">No invoices generated yet.</td>
                                </tr>
                            ) : (
                                invoiceHistory.map((item) => (
                                    <tr key={item.id}>
                                        <td>INV-{item.id}</td>
                                        <td>{item.customer}</td>
                                        <td>{item.part}</td>
                                        <td>{item.quantity}</td>
                                        <td>Rs. {item.total}</td>
                                        <td>Rs. {item.discount}</td>
                                        <td>Rs. {item.finalAmount}</td>
                                        <td>
    <span className={item.status === "Paid" ? "status paid" : "status pending"}>
        {item.status}
    </span>
                                        </td>

                                        <td>
                                            {item.emailSent ? (
                                                <span className="status paid">Email Sent</span>
                                            ) : (
                                                <button className="email-btn">
                                                    Send Email
                                                </button>
                                            )}
                                        </td>

                                        <td>{item.date}</td>
                                    </tr>
                                ))
                            )}
                            </tbody>
                        </table>
                    </section>
                )}

                {activePage === "customers" && (
                    <section className="staff-card">
                        <div className="table-header">
                            <div>
                                <h2>Customer Records</h2>
                                <p>Search by customer name, phone number or vehicle number</p>
                            </div>

                            <input
                                placeholder="Search customer..."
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
                                <th>Recent Purchase</th>
                                <th>Credit Status</th>
                            </tr>
                            </thead>

                            <tbody>
                            {filteredCustomers.map((c) => (
                                <tr key={c.id}>
                                    <td>{c.id}</td>
                                    <td>{c.name}</td>
                                    <td>{c.phone}</td>
                                    <td>{c.vehicle}</td>
                                    <td>{c.history}</td>
                                    <td>
                                        <span className={c.creditStatus === "Clear" ? "status paid" : "status pending"}>
                                            {c.creditStatus}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </section>
                )}

                {activePage === "reports" && (
                    <section className="staff-card">
                        <h2>Customer Reports</h2>
                        <p>This section supports reports for regular customers, high spenders and pending credit customers.</p>

                        <div className="report-grid">
                            <div>
                                <h3>Regular Customers</h3>
                                <p>{customers.length}</p>
                            </div>

                            <div>
                                <h3>High Spenders</h3>
                                <p>{invoiceHistory.filter((i) => i.finalAmount > 5000).length}</p>
                            </div>

                            <div>
                                <h3>Pending Credits</h3>
                                <p>{pendingCredits}</p>
                            </div>
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
}

export default StaffDashboard;