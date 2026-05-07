import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function CustomerRegister() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        vehicle: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.name || !form.email || !form.password) {
            alert("Fill required fields");
            return;
        }

        alert("Registered Successfully!");
        navigate("/customer-login");
    };

    return (
        <div className="auth-page">
            <div className="auth-card">

                <div className="auth-form">
                    <h1>Create Account</h1>
                    <p>Register as a customer</p>

                    <form onSubmit={handleSubmit}>
                        <label>Full Name</label>
                        <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} />

                        <label>Email</label>
                        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />

                        <label>Phone</label>
                        <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} />

                        <label>Vehicle Number</label>
                        <input name="vehicle" placeholder="Vehicle Number" value={form.vehicle} onChange={handleChange} />

                        <label>Password</label>
                        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />

                        <button className="auth-btn" type="submit">
                            Register
                        </button>
                    </form>

                    <p className="auth-footer">
                        Already have an account?{" "}
                        <button
                            className="auth-link"
                            onClick={() => navigate("/customer-login")}
                        >
                            Login
                        </button>
                    </p>
                </div>

                <div className="auth-image"></div>

            </div>
        </div>
    );
}

export default CustomerRegister;