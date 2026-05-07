import React, { useEffect, useState } from 'react';
import { getVendors, addVendor, updateVendor, deleteVendor } from '../services/partService.js';
import './VendorManagement.css';

const VendorManagement = () => {
    const [vendors, setVendors] = useState([]);
    const [form, setForm] = useState({ VendorName: '', ContactPerson: '', PhoneNumber: '', Address: '' });
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchVendors = async () => {
        setLoading(true);
        try {
            const data = await getVendors();
            setVendors(data);
        } catch (err) {
            alert('Failed to fetch vendors');
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchVendors();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await updateVendor(editingId, form);
            } else {
                await addVendor(form);
            }
            setForm({ VendorName: '', ContactPerson: '', PhoneNumber: '', Address: '' });
            setEditingId(null);
            fetchVendors();
        } catch (err) {
            alert('Failed to save vendor');
        }
    };

    const handleEdit = (vendor) => {
        setForm({
            VendorName: vendor.vendorName || vendor.VendorName,
            ContactPerson: vendor.contactPerson || vendor.ContactPerson,
            PhoneNumber: vendor.phoneNumber || vendor.PhoneNumber,
            Address: vendor.address || vendor.Address,
        });
        setEditingId(vendor.id || vendor.Id);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this vendor?')) return;
        try {
            await deleteVendor(id);
            fetchVendors();
        } catch (err) {
            alert('Failed to delete vendor');
        }
    };

    return (
        <div className="vendor-management-layout">
            <div className="card">
                <h2>Vendor Management</h2>
                <form onSubmit={handleSubmit} className="vendor-management-form">
                    <input name="VendorName" placeholder="Vendor Name" value={form.VendorName} onChange={handleChange} required />
                    <input name="ContactPerson" placeholder="Contact Person" value={form.ContactPerson} onChange={handleChange} />
                    <input name="PhoneNumber" placeholder="Phone Number" value={form.PhoneNumber} onChange={handleChange} />
                    <input name="Address" placeholder="Address" value={form.Address} onChange={handleChange} />
                    <button type="submit">{editingId ? 'Update' : 'Add'} Vendor</button>
                    {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ VendorName: '', ContactPerson: '', PhoneNumber: '', Address: '' }); }}>Cancel</button>}
                </form>
            </div>
            <div className="card">
                {loading ? <p>Loading...</p> : (
                    <table className="vendor-management-table">
                        <thead>
                        <tr>
                            <th>Name</th>
                            <th>Contact</th>
                            <th>Phone</th>
                            <th>Address</th>
                            <th>Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {vendors.length === 0 ? <tr><td colSpan="5">No vendors found.</td></tr> : vendors.map(v => (
                            <tr key={v.id || v.Id}>
                                <td>{v.vendorName || v.VendorName}</td>
                                <td>{v.contactPerson || v.ContactPerson}</td>
                                <td>{v.phoneNumber || v.PhoneNumber}</td>
                                <td>{v.address || v.Address}</td>
                                <td>
                                    <button onClick={() => handleEdit(v)}>Edit</button>
                                    <button onClick={() => handleDelete(v.id || v.Id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default VendorManagement;