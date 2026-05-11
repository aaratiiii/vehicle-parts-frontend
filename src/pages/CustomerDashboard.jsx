import "./CustomerDashboard.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function CustomerDashboard() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("dashboard");

    const logout = () => {
        navigate("/");
    };

    return (
        <div className="customer-page">

            {/* SIDEBAR */}
            <aside className="customer-sidebar">

                <div className="customer-user">
                    <div className="user-icon">👤</div>

                    <div>
                        <h3>John Doe</h3>
                        <p>john.doe@email.com</p>
                    </div>
                </div>

                <nav className="customer-menu">

                    <button
                        className={activeTab === "dashboard" ? "menu-item active" : "menu-item"}
                        onClick={() => setActiveTab("dashboard")}
                    >
                        🏠 Dashboard
                    </button>

                    <button
                        className={activeTab === "profile" ? "menu-item active" : "menu-item"}
                        onClick={() => setActiveTab("profile")}
                    >
                        👤 Manage Profile
                    </button>

                    <button
                        className={activeTab === "vehicle" ? "menu-item active" : "menu-item"}
                        onClick={() => setActiveTab("vehicle")}
                    >
                        🚗 Vehicle Management
                    </button>

                    <button
                        className={activeTab === "booking" ? "menu-item active" : "menu-item"}
                        onClick={() => setActiveTab("booking")}
                    >
                        📅 Book Appointment
                    </button>

                    <button
                        className={activeTab === "history" ? "menu-item active" : "menu-item"}
                        onClick={() => setActiveTab("history")}
                    >
                        📋 Purchase History
                    </button>

                    <button
                        className={activeTab === "about" ? "menu-item active" : "menu-item"}
                        onClick={() => setActiveTab("about")}
                    >
                        ℹ️ About Us
                    </button>

                </nav>

                <button className="logout-menu" onClick={logout}>
                    ↩ Logout
                </button>

            </aside>

            {/* CONTENT */}
            <main className="customer-content">

                {/* DASHBOARD */}
                {activeTab === "dashboard" && (
                    <>
                        <section className="customer-hero">

                            <div>
                                <h1>Customer Dashboard</h1>

                                <p>
                                    Manage profile, vehicle details,
                                    appointments, purchase history and
                                    service information.
                                </p>
                            </div>

                            <div className="hero-graphic">
                                🚘 📋 ⚙️
                            </div>

                        </section>

                        <section className="stats-grid">

                            <div className="stat-card">
                                <div>
                                    <h3>History Records</h3>
                                    <h2>2</h2>
                                    <p>Purchases and services</p>
                                </div>

                                <span className="stat-icon green">
                                    📋
                                </span>
                            </div>

                            <div className="stat-card">
                                <div>
                                    <h3>Appointments</h3>
                                    <h2>0</h2>
                                    <p>Booked services</p>
                                </div>

                                <span className="stat-icon yellow">
                                    📅
                                </span>
                            </div>

                            <div className="stat-card">
                                <div>
                                    <h3>Vehicles</h3>
                                    <h2>1</h2>
                                    <p>Registered vehicle</p>
                                </div>

                                <span className="stat-icon purple">
                                    🚗
                                </span>
                            </div>

                        </section>

                        <section className="customer-panel">

                            <div className="form-box">

                                <h2>Welcome Back</h2>

                                <p>
                                    Use the left sidebar to manage your
                                    profile, vehicles, appointments and
                                    purchase history.
                                </p>

                                <div className="about-grid">

                                    <div className="about-card">
                                        <h3>Manage Profile</h3>

                                        <p>
                                            Update your personal account
                                            information.
                                        </p>
                                    </div>

                                    <div className="about-card">
                                        <h3>Vehicle Management</h3>

                                        <p>
                                            Add and update vehicle details.
                                        </p>
                                    </div>

                                    <div className="about-card">
                                        <h3>Book Appointment</h3>

                                        <p>
                                            Schedule vehicle servicing easily.
                                        </p>
                                    </div>

                                </div>

                            </div>

                        </section>
                    </>
                )}

                {/* PROFILE */}
                {activeTab === "profile" && (
                    <section className="customer-panel">

                        <div className="form-box">

                            <h2>Manage Profile</h2>

                            <p>
                                Update your personal profile information.
                            </p>

                            <form>

                                <div className="form-row">
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                    />

                                    <input
                                        type="email"
                                        placeholder="Email Address"
                                    />
                                </div>

                                <div className="form-row">
                                    <input
                                        type="text"
                                        placeholder="Phone Number"
                                    />

                                    <input
                                        type="text"
                                        placeholder="Address"
                                    />
                                </div>

                                <div className="form-row">
                                    <input
                                        type="password"
                                        placeholder="New Password"
                                    />

                                    <input
                                        type="password"
                                        placeholder="Confirm Password"
                                    />
                                </div>

                                <div className="submit-area">
                                    <button type="submit">
                                        Save Profile
                                    </button>
                                </div>

                            </form>

                        </div>

                    </section>
                )}

                {/* VEHICLE */}
                {activeTab === "vehicle" && (
                    <section className="customer-panel">

                        <div className="form-box">

                            <h2>Vehicle Management</h2>

                            <p>
                                Manage your vehicle details below.
                            </p>

                            <form>

                                <div className="form-row">
                                    <input
                                        type="text"
                                        placeholder="Vehicle Brand"
                                    />

                                    <input
                                        type="text"
                                        placeholder="Vehicle Model"
                                    />
                                </div>

                                <div className="form-row">
                                    <input
                                        type="text"
                                        placeholder="Vehicle Number"
                                    />

                                    <input
                                        type="text"
                                        placeholder="Vehicle Year"
                                    />
                                </div>

                                <textarea
                                    placeholder="Additional Vehicle Details"
                                ></textarea>

                                <div className="submit-area">
                                    <button type="submit">
                                        Save Vehicle
                                    </button>
                                </div>

                            </form>

                        </div>

                    </section>
                )}

                {/* BOOKING */}
                {activeTab === "booking" && (
                    <section className="customer-panel">

                        <div className="form-box">

                            <h2>Book Appointment</h2>

                            <p>
                                Choose your preferred date and time.
                            </p>

                            <form>

                                <div className="form-row">
                                    <input type="date" />
                                    <input type="time" />
                                </div>

                                <input
                                    type="text"
                                    placeholder="Service Needed"
                                />

                                <textarea
                                    placeholder="Describe your vehicle issue"
                                ></textarea>

                                <div className="submit-area">
                                    <button type="submit">
                                        Book Appointment
                                    </button>
                                </div>

                            </form>

                        </div>

                    </section>
                )}

                {/* HISTORY */}
                {activeTab === "history" && (
                    <section className="customer-panel">

                        <div className="form-box">

                            <h2>Purchase History</h2>

                            <p>
                                View previous purchases and services.
                            </p>

                            <table className="history-table">

                                <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Service</th>
                                    <th>Status</th>
                                    <th>Amount</th>
                                </tr>
                                </thead>

                                <tbody>

                                <tr>
                                    <td>2026-05-01</td>
                                    <td>Brake Pad Replacement</td>
                                    <td>Completed</td>
                                    <td>Rs. 4500</td>
                                </tr>

                                <tr>
                                    <td>2026-04-18</td>
                                    <td>Oil Change</td>
                                    <td>Completed</td>
                                    <td>Rs. 2500</td>
                                </tr>

                                </tbody>

                            </table>

                        </div>

                    </section>
                )}

                {/* ABOUT */}
                {activeTab === "about" && (
                    <section className="customer-panel">

                        <div className="form-box">

                            <h2>About Us</h2>

                            <p className="about-text">
                                Vehicle Parts Selling & Inventory
                                Management System helps customers
                                manage vehicles, appointments,
                                purchase history and vehicle services.
                            </p>

                            <div className="about-grid">

                                <div className="about-card">
                                    <h3>Quality Parts</h3>

                                    <p>
                                        Trusted vehicle parts and accessories.
                                    </p>
                                </div>

                                <div className="about-card">
                                    <h3>Service Booking</h3>

                                    <p>
                                        Easy and fast service appointment booking.
                                    </p>
                                </div>

                                <div className="about-card">
                                    <h3>Customer Support</h3>

                                    <p>
                                        Friendly support for all customers.
                                    </p>
                                </div>

                            </div>

                        </div>

                    </section>
                )}

            </main>

        </div>
    );
}

export default CustomerDashboard;