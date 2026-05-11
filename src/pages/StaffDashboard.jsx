import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./StaffDashboard.css";

function StaffDashboard() {
    const navigate = useNavigate();

    const [activePage, setActivePage] = useState("dashboard");
    const [search, setSearch] = useState("");
    const [invoiceHistory, setInvoiceHistory] = useState([]);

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

    const [invoice, setInvoice] = useState({
        customer: "",
        customerEmail: "",
        part: "",
        price: "",
        quantity: "",
        paymentStatus: "Paid",
    });

    useEffect(() => {
        loadInvoiceHistory();
    }, []);

    const loadInvoiceHistory = async () => {
        try {
            const response = await fetch("http://localhost:5200/api/SalesInvoice");
            const data = await response.json();
            setInvoiceHistory(data || []);
        } catch (error) {
            console.error(error);
        }
    };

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

    const generateInvoice = async () => {
        if (
            !invoice.customer ||
            !invoice.customerEmail ||
            !invoice.part ||
            !invoice.quantity
        ) {
            alert("Please fill all invoice details.");
            return;
        }

        try {
            const response = await fetch("http://localhost:5200/api/SalesInvoice", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    customerName: invoice.customer,
                    customerEmail: invoice.customerEmail,
                    customerPhone: "9800000000",
                    vehicleNumber: "BA-00-PA-0000",
                    paymentStatus: invoice.paymentStatus,
                    items: [
                        {
                            partId: parseInt(invoice.part),
                            quantity: parseInt(invoice.quantity),
                        },
                    ],
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                console.log(data);
                alert(data.message || "Failed to create invoice.");
                return;
            }

            alert("Sales invoice generated successfully.");

            setInvoice({
                customer: "",
                customerEmail: "",
                part: "",
                price: "",
                quantity: "",
                paymentStatus: "Paid",
            });

            loadInvoiceHistory();
            setActivePage("invoices");
        } catch (error) {
            console.error(error);
            alert("Invoice creation failed.");
        }
    };

    const sendInvoiceEmail = async (id) => {
        try {
            const response = await fetch(
                `http://localhost:5200/api/SalesInvoice/${id}/send-email`,
                {
                    method: "POST",
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Failed to send email.");
                return;
            }

            setInvoiceHistory(
                invoiceHistory.map((item) =>
                    item.id === id ? { ...item, emailSent: true } : item
                )
            );

            alert("Invoice email sent successfully.");
        } catch (error) {
            console.error(error);
            alert("Email sending failed.");
        }
    };

    const filteredCustomers = customers.filter(
        (c) =>
            c.name.toLowerCase().includes(search.toLowerCase()) ||
            c.phone.includes(search) ||
            c.vehicle.toLowerCase().includes(search.toLowerCase())
    );

    const totalSales = invoiceHistory.reduce(
        (sum, item) => sum + Number(item.finalAmount || 0),
        0
    );

    const totalDiscount = invoiceHistory.reduce(
        (sum, item) => sum + Number(item.discountAmount || 0),
        0
    );

    const pendingCredits = customers.filter(
        (c) => c.creditStatus === "Pending"
    ).length;

    const menuItems = [
        { id: "dashboard", label: "Dashboard" },
        { id: "sales", label: "Sales Invoice" },
        { id: "invoices", label: "Invoice History" },
        { id: "customers", label: "Customer Records" },
        { id: "reports", label: "Customer Reports" },
    ];

    const getPageTitle = () => {
        if (activePage === "dashboard") return "Staff Dashboard";
        if (activePage === "sales") return "Sales Invoice";
        if (activePage === "invoices") return "Invoice History";
        if (activePage === "customers") return "Customer Records";
        if (activePage === "reports") return "Customer Reports";
        return "Staff Dashboard";
    };

    const getPageSubtitle = () => {
        if (activePage === "dashboard") {
            return "Manage customers, sales invoices, vehicle records and purchase history";
        }
        if (activePage === "sales") {
            return "Create professional customer sales invoices";
        }
        if (activePage === "invoices") {
            return "View generated invoices and payment details";
        }
        if (activePage === "customers") {
            return "Search and manage customer vehicle records";
        }
        if (activePage === "reports") {
            return "Analyze regular customers, high spenders and pending credits";
        }
        return "";
    };

    return (
        <div className="staff-layout">
            <aside className="staff-sidebar">
                <div className="staff-brand">
                    <div className="brand-icon">🔧</div>
                    <div>
                        <h2>VehicleParts</h2>
                        <p>Staff Panel</p>
                    </div>
                </div>

                <p className="menu-title">STAFF MENU</p>

                <nav className="staff-menu">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            className={activePage === item.id ? "active" : ""}
                            onClick={() => setActivePage(item.id)}
                        >
                            {item.label}
                        </button>
                    ))}
                </nav>

                <p className="menu-title account-title">ACCOUNT</p>

                <Link to="/staff/customer-register" className="side-register">
                    + Register Customer
                </Link>

                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
            </aside>

            <main className="staff-main">
                <header className="staff-topbar">
                    <div>
                        <h1>{getPageTitle()}</h1>
                        <p>{getPageSubtitle()}</p>
                    </div>

                    <div className="topbar-actions">
                        <Link to="/staff/customer-register" className="register-btn">
                            + Register Customer
                        </Link>

                        <span className="staff-badge">Staff</span>
                    </div>
                </header>

                {activePage === "dashboard" && (
                    <>
                        <section className="staff-stats">
                            <div className="stat-card">
                                <div className="stat-text">
                                    <h3>Total Customers</h3>
                                    <h2>{customers.length}</h2>
                                    <p>Registered customers</p>
                                </div>

                                <span className="stat-icon blue">👥</span>
                            </div>

                            <div className="stat-card">
                                <div className="stat-text">
                                    <h3>Total Sales</h3>
                                    <h2>Rs. {totalSales}</h2>
                                    <p>Invoice amount</p>
                                </div>

                                <span className="stat-icon green">💰</span>
                            </div>

                            <div className="stat-card">
                                <div className="stat-text">
                                    <h3>Loyalty Discount</h3>
                                    <h2>Rs. {totalDiscount}</h2>
                                    <p>Discount provided</p>
                                </div>

                                <span className="stat-icon purple">🎁</span>
                            </div>

                            <div className="stat-card warning">
                                <div className="stat-text">
                                    <h3>Pending Credits</h3>
                                    <h2>{pendingCredits}</h2>
                                    <p>Credit customers</p>
                                </div>

                                <span className="stat-icon yellow">⏳</span>
                            </div>
                        </section>

                        <section className="dashboard-grid">
                            <div className="staff-card">
                                <div className="section-title">
                                    <div>
                                        <h2>Staff Functions</h2>
                                        <p>Quick access to staff operations</p>
                                    </div>
                                </div>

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
                            </div>

                            <div className="highlight-card">
                                <h2>Loyalty Program</h2>

                                <p>
                                    Customers receive a 10% discount if they spend more
                                    than Rs. 5000 in a single purchase.
                                </p>

                                <h1>10%</h1>

                                <button onClick={() => setActivePage("sales")}>
                                    Create Invoice
                                </button>
                            </div>
                        </section>
                    </>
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
                                <input
                                    name="customer"
                                    placeholder="Customer Name"
                                    value={invoice.customer}
                                    onChange={handleInvoiceChange}
                                />

                                <input
                                    name="customerEmail"
                                    type="email"
                                    placeholder="Customer Email"
                                    value={invoice.customerEmail}
                                    onChange={handleInvoiceChange}
                                />

                                <select
                                    name="part"
                                    value={invoice.part}
                                    onChange={handleInvoiceChange}
                                >
                                    <option value="">Select Part</option>
                                    <option value="4">Wheel</option>
                                    <option value="5">Steering</option>
                                    <option value="6">Engine</option>
                                </select>

                                <input
                                    name="price"
                                    type="number"
                                    placeholder="Price for Preview"
                                    value={invoice.price}
                                    onChange={handleInvoiceChange}
                                />

                                <input
                                    name="quantity"
                                    type="number"
                                    placeholder="Quantity"
                                    value={invoice.quantity}
                                    onChange={handleInvoiceChange}
                                />

                                <select
                                    name="paymentStatus"
                                    value={invoice.paymentStatus}
                                    onChange={handleInvoiceChange}
                                >
                                    <option>Paid</option>
                                    <option>Pending</option>
                                    <option>Credit</option>
                                </select>

                                <button className="invoice-btn" onClick={generateInvoice}>
                                    Generate Sales Invoice
                                </button>
                            </div>

                            <div className="invoice-summary">
                                <h3>Invoice Summary Preview</h3>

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
                                    Loyalty discount is automatically applied for purchases above Rs. 5000.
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

                        <div className="table-scroll">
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
                                        <td colSpan="10" className="empty-row">
                                            No invoices generated yet.
                                        </td>
                                    </tr>
                                ) : (
                                    invoiceHistory.map((item) => (
                                        <tr key={item.id}>
                                            <td>INV-{item.id}</td>
                                            <td>{item.customerName}</td>
                                            <td>{item.items?.[0]?.partName || "N/A"}</td>
                                            <td>{item.items?.[0]?.quantity || 0}</td>
                                            <td>Rs. {item.totalAmount}</td>
                                            <td>Rs. {item.discountAmount}</td>
                                            <td>Rs. {item.finalAmount}</td>
                                            <td>
                                                    <span
                                                        className={
                                                            item.paymentStatus === "Paid"
                                                                ? "status paid"
                                                                : "status pending"
                                                        }
                                                    >
                                                        {item.paymentStatus}
                                                    </span>
                                            </td>
                                            <td>
                                                {item.emailSent ? (
                                                    <span className="status paid">Email Sent</span>
                                                ) : (
                                                    <button
                                                        className="email-btn"
                                                        onClick={() => sendInvoiceEmail(item.id)}
                                                    >
                                                        Send Email
                                                    </button>
                                                )}
                                            </td>
                                            <td>
                                                {new Date(item.invoiceDate).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))
                                )}
                                </tbody>
                            </table>
                        </div>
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

                        <div className="table-scroll">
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
                                                <span
                                                    className={
                                                        c.creditStatus === "Clear"
                                                            ? "status paid"
                                                            : "status pending"
                                                    }
                                                >
                                                    {c.creditStatus}
                                                </span>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}

                {activePage === "reports" && (
                    <section className="staff-card">
                        <div className="section-title">
                            <div>
                                <h2>Customer Reports</h2>
                                <p>
                                    Reports for regular customers, high spenders and pending credits.
                                </p>
                            </div>
                        </div>

                        <div className="report-grid">
                            <div>
                                <h3>Regular Customers</h3>
                                <p>{customers.length}</p>
                            </div>

                            <div>
                                <h3>High Spenders</h3>
                                <p>
                                    {
                                        invoiceHistory.filter(
                                            (i) => Number(i.finalAmount) > 5000
                                        ).length
                                    }
                                </p>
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