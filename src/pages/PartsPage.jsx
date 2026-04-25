import { useState } from "react";
import "./PartsPage.css";

function PartsPage() {
    const [parts, setParts] = useState([]);
    const [formData, setFormData] = useState({
        partName: "",
        partNumber: "",
        category: "",
        vendor: "",
        price: "",
        stock: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const addPart = (e) => {
        e.preventDefault();

        if (!formData.partName || !formData.partNumber || !formData.price || !formData.stock) {
            alert("Please fill required fields");
            return;
        }

        const newPart = {
            id: parts.length + 1,
            ...formData,
        };

        setParts([...parts, newPart]);

        setFormData({
            partName: "",
            partNumber: "",
            category: "",
            vendor: "",
            price: "",
            stock: "",
        });
    };

    const deletePart = (id) => {
        setParts(parts.filter((part) => part.id !== id));
    };

    return (
        <div className="parts-page">
            <div className="parts-hero">
                <div>
                    <h2>Vehicle Parts Management</h2>
                    <p>Manage inventory, pricing, vendor details and stock availability.</p>
                </div>

                <div className="parts-count">
                    <strong>{parts.length}</strong>
                    <span>Parts</span>
                </div>
            </div>

            <div className="parts-summary">
                <div>
                    <h3>Total Parts</h3>
                    <p>{parts.length}</p>
                </div>

                <div>
                    <h3>Low Stock</h3>
                    <p>{parts.filter((part) => Number(part.stock) < 10).length}</p>
                </div>

                <div>
                    <h3>Total Stock</h3>
                    <p>{parts.reduce((total, part) => total + Number(part.stock), 0)}</p>
                </div>

                <div>
                    <h3>Inventory Value</h3>
                    <p>
                        Rs.{" "}
                        {parts.reduce(
                            (total, part) => total + Number(part.price) * Number(part.stock),
                            0
                        )}
                    </p>
                </div>
            </div>

            <section className="parts-card">
                <h2>Add New Part</h2>

                <form className="parts-form" onSubmit={addPart}>
                    <input
                        type="text"
                        name="partName"
                        placeholder="Part name"
                        value={formData.partName}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="partNumber"
                        placeholder="Part number"
                        value={formData.partNumber}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="category"
                        placeholder="Category"
                        value={formData.category}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="vendor"
                        placeholder="Vendor name"
                        value={formData.vendor}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={formData.price}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="stock"
                        placeholder="Stock quantity"
                        value={formData.stock}
                        onChange={handleChange}
                    />

                    <button type="submit">+ Add Part</button>
                </form>
            </section>

            <section className="parts-card">
                <div className="parts-table-header">
                    <h2>Parts Inventory List</h2>
                    <input type="text" placeholder="Search parts..." />
                </div>

                <table className="parts-table">
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>Part Name</th>
                        <th>Part No.</th>
                        <th>Category</th>
                        <th>Vendor</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                    </thead>

                    <tbody>
                    {parts.length === 0 ? (
                        <tr>
                            <td colSpan="9" className="empty-row">
                                No parts available. Add your first vehicle part.
                            </td>
                        </tr>
                    ) : (
                        parts.map((part) => (
                            <tr key={part.id}>
                                <td>{part.id}</td>
                                <td>{part.partName}</td>
                                <td>{part.partNumber}</td>
                                <td>{part.category || "N/A"}</td>
                                <td>{part.vendor || "N/A"}</td>
                                <td>Rs. {part.price}</td>
                                <td>{part.stock}</td>
                                <td>
                                        <span
                                            className={
                                                Number(part.stock) < 10
                                                    ? "stock-badge low"
                                                    : "stock-badge available"
                                            }
                                        >
                                            {Number(part.stock) < 10 ? "Low Stock" : "Available"}
                                        </span>
                                </td>
                                <td>
                                    <button className="edit-btn">Edit</button>
                                    <button
                                        className="delete-btn"
                                        onClick={() => deletePart(part.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </section>
        </div>
    );
}

export default PartsPage;