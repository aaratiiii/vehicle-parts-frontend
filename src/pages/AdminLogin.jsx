import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Auth.css";

function AdminLogin() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post("http://localhost:5200/api/Auth/login", {
                email,
                password,
                role: "Admin",
            });

            localStorage.setItem("user", JSON.stringify(response.data));
            navigate("/admin");
        } catch (error) {
            alert("Invalid admin login");
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-form">
                    <h1>Welcome Back!</h1>
                    <p>Please login to continue</p>

                    <form onSubmit={handleLogin}>
                        <label>Email Address</label>
                        <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />

                        <label>Password</label>
                        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

                        <button className="auth-btn" type="submit">Login</button>
                    </form>
                </div>

                <div className="auth-image" style={{ backgroundImage: "url('/images/car.png')" }}></div>
            </div>
        </div>
    );
}

export default AdminLogin;