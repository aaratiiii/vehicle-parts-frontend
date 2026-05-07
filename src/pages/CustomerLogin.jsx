import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function CustomerLogin() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        if (email && password) {
            navigate("/customer");
        } else {
            alert("Please enter email and password");
        }
    };

    return (
        <div className="customer-layout">
            <div className="card">
                <h2>Customer Login</h2>

                <form className="registry-form" onSubmit={handleLogin}>
                    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    <button type="submit">Login</button>
                </form>

                <p className="auth-footer">
                    Don’t have an account?{" "}
                    <button className="auth-link" onClick={() => navigate("/customer-register")}>
                        Create account
                    </button>
                </p>
            </div>
        </div>
    );
}

export default CustomerLogin;