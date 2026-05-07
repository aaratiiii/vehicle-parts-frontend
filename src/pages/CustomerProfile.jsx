import "./CustomerDashboard.css";
import { useNavigate } from "react-router-dom";

function CustomerProfile() {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Profile updated successfully!");
    };

    return (
        <div className="customer-layout">
            <div className="customer-topbar">
                <div>
                    <h1>Profile Settings</h1>
                    <p>Manage your personal and vehicle details</p>
                </div>

                <button className="profile-btn" onClick={() => navigate("/customer")}>
                    Back to Dashboard
                </button>
            </div>

            <div className="card">
                <h2>Manage Profile</h2>

                <form className="registry-form" onSubmit={handleSubmit}>
                    <input type="text" placeholder="Full Name" name="fullName" required />
                    <input type="text" placeholder="Phone Number" name="phone" required />
                    <input type="text" placeholder="Vehicle Number" name="vehicle" required />
                    <button type="submit">Save Changes</button>
                </form>
            </div>
        </div>
    );
}

export default CustomerProfile;