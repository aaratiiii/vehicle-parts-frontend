import "./RoleSelection.css";

function RoleSelection({ setRole }) {
    return (
        <div className="role-container">
            <div className="role-box">
                <h2>Please select your role</h2>
                <p>Select how you want to use the system</p>

                <div className="role-options">
                    <div className="role-card" onClick={() => setRole("admin")}>
                        <div className="icon">🛠️</div>
                        <span>Admin</span>
                    </div>

                    <div className="role-card" onClick={() => setRole("staff")}>
                        <div className="icon">👨‍💼</div>
                        <span>Staff</span>
                    </div>

                    <div className="role-card" onClick={() => setRole("customer")}>
                        <div className="icon">🚗</div>
                        <span>Customer</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RoleSelection;