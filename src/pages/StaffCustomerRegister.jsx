import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerCustomer, getCustomers } from "../services/staffService";
import "./StaffDashboard.css";

function StaffCustomerRegister() {
    const navigate = useNavigate();

    const [customers, setCustomers] = useState([]);
    const [customer, setCustomer] = useState({
        name: "",
        phone: "",
        email: "",
        vehicle: "",
        vehicleBrand: "",
        vehicleModel: "",
    });

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const totalPages = Math.ceil(customers.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedCustomers = customers.slice(
        startIndex,
        startIndex + itemsPerPage
    );

    const handleChange = (e) => {
        setCustomer({
            ...customer,
            [e.target.name]: e.target.value,
        });
    };

    const loadCustomers = async () => {
        try {
            const data = await getCustomers();

            const formatted = data.map((c) => ({
                id: c.id,
                name: c.name,
                phone: c.phone,
                vehicle: c.vehicleNumber || "N/A",
                date: "2026-05-09",
            }));

            setCustomers(formatted);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        loadCustomers();
    }, []);

    const handleRegister = async () => {
        if (
            !customer.name ||
            !customer.phone ||
            !customer.email ||
            !customer.vehicle ||
            !customer.vehicleBrand ||
            !customer.vehicleModel
        ) {
            alert("Please fill all fields.");
            return;
        }

        try {
            await registerCustomer({
                fullName: customer.name,
                phoneNumber: customer.phone,
                email: "",
                vehicleNumber: customer.vehicle,
                vehicleBrand: "",
                vehicleModel: "",
            });

            alert("Customer registered successfully.");

            setCustomer({
                name: "",
                phone: "",
                vehicle: "",
            });

            setCurrentPage(1);
            await loadCustomers();
        } catch (error) {
            alert("Failed to register customer.");
            console.error(error);
        }
    };

    return (
        <div className="staff-shell">
            <aside className="staff-sidebar">
                <h2 className="staff-logo">🔧 VehicleParts</h2>

                <p className="menu-title">STAFF MENU</p>

                <button onClick={() => navigate("/staff")}>Dashboard</button>
                <button onClick={() => navigate("/staff")}>Sales Invoice</button>
                <button onClick={() => navigate("/staff")}>Invoice History</button>
                <button onClick={() => navigate("/staff")}>Customer Records</button>
                <button onClick={() => navigate("/staff")}>Customer Reports</button>

                <p className="menu-title">ACCOUNT</p>

                <button className="active">+ Register Customer</button>

                <button onClick={() => navigate("/")}>Logout</button>
            </aside>

            <main className="staff-main">
                <div className="staff-page-banner">
                    <div>
                        <h2>Customer Registration</h2>
                        <p>
                            Register new customers with vehicle information
                            and contact details.
                        </p>
                    </div>

                    <div className="banner-badge">Staff</div>
                </div>

                <section className="staff-card">
                    <div className="section-title">
                        <div>
                            <h2>Register New Customer</h2>
                            <p>Add customer records and vehicle details</p>
                        </div>
                    </div>

                    <div className="invoice-form">
                        <input
                            type="text"
                            name="name"
                            placeholder="Customer Name"
                            value={customer.name}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="phone"
                            placeholder="Phone Number"
                            value={customer.phone}
                            onChange={handleChange}
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Customer Email"
                            value={customer.email}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="vehicle"
                            placeholder="Vehicle Number"
                            value={customer.vehicle}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="vehicleBrand"
                            placeholder="Vehicle Brand"
                            value={customer.vehicleBrand}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="vehicleModel"
                            placeholder="Vehicle Model"
                            value={customer.vehicleModel}
                            onChange={handleChange}
                        />
                        <button
                            className="invoice-btn"
                            onClick={handleRegister}
                        >
                            Register Customer
                        </button>
                    </div>
                </section>

                <section className="staff-card">
                    <div className="section-title">
                        <div>
                            <h2>Recently Registered Customers</h2>
                            <p>View customer details and vehicle information</p>
                        </div>
                    </div>

                    <table>
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Customer Name</th>
                            <th>Phone</th>
                            <th>Vehicle Number</th>
                            <th>Registered Date</th>
                        </tr>
                        </thead>

                        <tbody>
                        {paginatedCustomers.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="empty-row">
                                    No customers registered yet.
                                </td>
                            </tr>
                        ) : (
                            paginatedCustomers.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.id}</td>
                                    <td>{item.name}</td>
                                    <td>{item.phone}</td>
                                    <td>{item.vehicle}</td>
                                    <td>{item.date}</td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>

                    <div className="pagination">
                        <button
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(currentPage - 1)}
                        >
                            Previous
                        </button>

                        <span>Page {currentPage} of {totalPages || 1}</span>

                        <button
                            disabled={
                                currentPage === totalPages ||
                                totalPages === 0
                            }
                            onClick={() => setCurrentPage(currentPage + 1)}
                        >
                            Next
                        </button>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default StaffCustomerRegister;