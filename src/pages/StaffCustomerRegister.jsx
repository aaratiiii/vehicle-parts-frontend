import { useState } from "react";
import "./StaffDashboard.css";

function StaffCustomerRegister() {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        vehicle: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        if (!form.name || !form.phone) {
            alert("Fill required fields");
            return;
        }

        alert("Customer Registered!");
        setForm({ name: "", phone: "", vehicle: "" });
    };

    return (
        <div className="staff-layout">
            <div className="card">
                <h2>Customer Registration</h2>

                <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
                <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
                <input name="vehicle" placeholder="Vehicle Number" value={form.vehicle} onChange={handleChange} />

                <button onClick={handleSubmit}>Register Customer</button>
            </div>
        </div>
    );
}

export default StaffCustomerRegister;