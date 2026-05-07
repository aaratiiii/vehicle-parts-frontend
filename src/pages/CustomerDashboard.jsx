import "./CustomerDashboard.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CustomerDashboard() {
    const navigate = useNavigate();

    const [history] = useState([
        { date: "2026-04-20", part: "Brake Pad", status: "Completed", notes: "-" },
        { date: "2026-04-22", part: "Oil Filter", status: "Pending", notes: "Urgent" },
    ]);

    const [requests, setRequests] = useState([]);

    const handleRequestSubmit = (e) => {
        e.preventDefault();
        const form = e.target;

        setRequests([
            ...requests,
            {
                partName: form.partName.value,
                appointmentDate: form.appointmentDate.value,
                appointmentTime: form.appointmentTime.value,
                notes: form.notes.value,
            },
        ]);

        alert("Request submitted successfully!");
        form.reset();
    };

    return (
        <div className="customer-layout">
            <div className="customer-topbar">
                <div>
                    <h1>Customer Dashboard</h1>
                    <p>Manage requests and track your service history</p>
                </div>

                <div className="top-actions">
                    <button className="profile-btn" onClick={() => navigate("/customer/profile")}>
                        Manage Profile
                    </button>
                    <span className="customer-badge">Customer</span>
                </div>
            </div>

            <div className="customer-stats">
                <div>
                    <h3>Service History</h3>
                    <h2>{history.length}</h2>
                </div>
                <div>
                    <h3>Requests Made</h3>
                    <h2>{requests.length}</h2>
                </div>
                <div>
                    <h3>Status</h3>
                    <h2>Active</h2>
                </div>
            </div>

            <div className="customer-grid">
                <div className="card">
                    <h2>Request Parts / Appointment</h2>

                    <form className="request-form" onSubmit={handleRequestSubmit}>
                        <input type="text" placeholder="Part Name" name="partName" required />
                        <input type="date" name="appointmentDate" required />
                        <input type="time" name="appointmentTime" required />
                        <textarea placeholder="Additional Notes" name="notes" rows="3" />
                        <button type="submit">Submit Request</button>
                    </form>
                </div>

                <div className="card">
                    <h2>Service History</h2>

                    <table className="history-table">
                        <thead>
                        <tr>
                            <th>Date</th>
                            <th>Part</th>
                            <th>Status</th>
                            <th>Notes</th>
                        </tr>
                        </thead>

                        <tbody>
                        {history.map((item, idx) => (
                            <tr key={idx}>
                                <td>{item.date}</td>
                                <td>{item.part}</td>
                                <td>
                                    <span className={item.status === "Completed" ? "status-completed" : "status-pending"}>
                                        {item.status}
                                    </span>
                                </td>
                                <td>{item.notes}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default CustomerDashboard;