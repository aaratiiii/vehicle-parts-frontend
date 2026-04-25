import { useState } from "react";
import "./StaffDashboard.css";

function StaffDashboard() {
    const [customers, setCustomers] = useState([]);
    const [search, setSearch] = useState("");

    const [customerForm, setCustomerForm] = useState({
        name: "",
        phone: "",
        vehicle: "",
    });

    const [invoice, setInvoice] = useState({
        part: "",
        price: "",
        quantity: "",
    });

    const handleCustomerChange = (e) => {
        setCustomerForm({ ...customerForm, [e.target.name]: e.target.value });
    };

    const addCustomer = () => {
        if (!customerForm.name || !customerForm.phone) {
            alert("Fill required fields");
            return;
        }

        setCustomers([...customers, { id: customers.length + 1, ...customerForm }]);

        setCustomerForm({ name: "", phone: "", vehicle: "" });
    };

    const handleInvoiceChange = (e) => {
        setInvoice({ ...invoice, [e.target.name]: e.target.value });
    };

    const total = invoice.price * invoice.quantity;
    const discount = total > 5000 ? total * 0.1 : 0;
    const finalAmount = total - discount;

    const filteredCustomers = customers.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.phone.includes(search)
    );

    return (
        <div className="staff-layout">

            {/* HEADER */}
            <div className="staff-topbar">
                <div>
                    <h1>Staff Dashboard</h1>
                    <p>Manage customers, sales, and invoices</p>
                </div>
                <span className="staff-badge">Staff</span>
            </div>

            {/* STATS */}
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

            {/* GRID */}
            <div className="staff-grid">

                {/* ADD CUSTOMER */}
                <div className="card">
                    <h2>Register Customer</h2>

                    <input name="name" placeholder="Name" value={customerForm.name} onChange={handleCustomerChange} />
                    <input name="phone" placeholder="Phone" value={customerForm.phone} onChange={handleCustomerChange} />
                    <input name="vehicle" placeholder="Vehicle Number" value={customerForm.vehicle} onChange={handleCustomerChange} />

                    <button onClick={addCustomer}>+ Add Customer</button>
                </div>

                {/* SELL PART */}
                <div className="card">
                    <h2>Create Sales Invoice</h2>

                    <input name="part" placeholder="Part Name" onChange={handleInvoiceChange} />
                    <input name="price" placeholder="Price" type="number" onChange={handleInvoiceChange} />
                    <input name="quantity" placeholder="Quantity" type="number" onChange={handleInvoiceChange} />

                    <div className="invoice-summary">
                        <p>Total: Rs. {total || 0}</p>
                        <p>Discount: Rs. {discount}</p>
                        <h3>Final: Rs. {finalAmount || 0}</h3>
                    </div>

                    <button className="invoice-btn">Generate Invoice</button>
                </div>

            </div>

            {/* CUSTOMER LIST */}
            <div className="card">
                <div className="table-header">
                    <h2>Customer Records</h2>
                    <input
                        placeholder="Search..."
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
                    </tr>
                    </thead>

                    <tbody>
                    {filteredCustomers.length === 0 ? (
                        <tr>
                            <td colSpan="4">No customers</td>
                        </tr>
                    ) : (
                        filteredCustomers.map((c) => (
                            <tr key={c.id}>
                                <td>{c.id}</td>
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
    );
}

export default StaffDashboard;