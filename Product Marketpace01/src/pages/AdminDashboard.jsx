import React, { useRef, useState } from 'react';
import { useOrders } from '../context/OrderContext';
import { useProducts } from '../context/ProductContext';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { jsPDF } from 'jspdf';
import './Auth.css'; // Reuse glass panel styles

const AdminDashboard = () => {
    const { orders } = useOrders();
    const { user } = useAuth();
    const { addProduct } = useProducts();

    const [newProduct, setNewProduct] = useState({ name: '', price: '', image: '' });

    const handleAddProduct = (e) => {
        e.preventDefault();
        const productToAdd = {
            ...newProduct,
            price: parseFloat(newProduct.price),
            // Default placeholder if empty
            image: newProduct.image || 'https://placehold.co/300x300/1e293b/FFF?text=Product'
        };
        addProduct(productToAdd);
        setNewProduct({ name: '', price: '', image: '' });
        alert('Product added successfully!');
    };

    // Prepare Data for Charts
    // Monthly Orders
    const monthlyData = orders.reduce((acc, order) => {
        const date = new Date(order.date);
        const month = date.toLocaleString('default', { month: 'short' });
        const existing = acc.find(d => d.name === month);
        if (existing) {
            existing.orders += 1;
            existing.revenue += order.totalAmount;
        } else {
            acc.push({ name: month, orders: 1, revenue: order.totalAmount });
        }
        return acc;
    }, []);

    const downloadBill = (order) => {
        const doc = new jsPDF();
        doc.setFontSize(20);
        doc.text("Soorya Industries - Order Bill", 20, 20);

        doc.setFontSize(12);
        doc.text(`Order ID: ${order.id}`, 20, 40);
        doc.text(`Date: ${new Date(order.date).toLocaleString()}`, 20, 50);
        doc.text(`Customer: ${order.userName} (${order.userId})`, 20, 60);
        doc.text(`Type: ${order.type}`, 20, 70);

        let yPos = 90;
        doc.text("Items:", 20, yPos);
        yPos += 10;

        order.items.forEach(item => {
            doc.text(`- ${item.name} x ${item.quantity} = ${item.price * item.quantity}`, 25, yPos);
            yPos += 10;
        });

        yPos += 10;
        doc.setFontSize(14);
        doc.text(`Total Amount: ${order.totalAmount}`, 20, yPos);

        doc.save(`bill-${order.id}.pdf`);
    };

    if (!user || user.role !== 'admin') {
        return <div className="flex-center" style={{ height: '100vh', flexDirection: 'column' }}>
            <h2>Access Denied</h2>
            <Link to="/login" className="btn-primary">Go to Login</Link>
        </div>;
    }

    return (
        <div className="home-page" style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '3rem' }}>
            <div className="container">
                <h1 className="section-title text-gradient">Admin Dashboard</h1>

                {/* Add Product Section */}
                <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem' }}>
                    <h3>Add New Product</h3>
                    <form onSubmit={handleAddProduct} style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', alignItems: 'end' }}>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label>Product Name</label>
                            <input
                                type="text"
                                placeholder="Enter product name"
                                value={newProduct.name}
                                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label>Price (₹)</label>
                            <input
                                type="number"
                                placeholder="Enter price"
                                value={newProduct.price}
                                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label>Image URL (Optional)</label>
                            <input
                                type="text"
                                placeholder="Enter image URL"
                                value={newProduct.image}
                                onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                            />
                        </div>
                        <button type="submit" className="btn-primary" style={{ height: '48px', marginTop: '0' }}>Add Product</button>
                    </form>
                </div>

                {/* Stats */}
                <div className="content-wrapper" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <h3>Total Orders</h3>
                        <p style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>{orders.length}</p>
                    </div>
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <h3>Total Revenue</h3>
                        <p style={{ fontSize: '3rem', fontWeight: 'bold', color: '#4ade80' }}>
                            ₹{orders.reduce((sum, ord) => sum + ord.totalAmount, 0)}
                        </p>
                    </div>
                </div>

                {/* Charts */}
                <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem' }}>
                    <h3>Sales Overview</h3>
                    <div style={{ height: '400px', marginTop: '2rem' }}>
                        {monthlyData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={monthlyData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                    <XAxis dataKey="name" stroke="#94a3b8" />
                                    <YAxis stroke="#94a3b8" />
                                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                                    <Legend />
                                    <Bar dataKey="orders" fill="#38bdf8" name="Orders" />
                                    <Bar dataKey="revenue" fill="#4ade80" name="Revenue (₹)" />
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <p style={{ textAlign: 'center', color: '#666' }}>No data available yet</p>
                        )}
                    </div>
                </div>

                {/* Order List */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h3>Recent Orders</h3>
                    <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-primary)' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left' }}>
                                    <th style={{ padding: '1rem' }}>Order ID</th>
                                    <th style={{ padding: '1rem' }}>Customer</th>
                                    <th style={{ padding: '1rem' }}>Type</th>
                                    <th style={{ padding: '1rem' }}>Date</th>
                                    <th style={{ padding: '1rem' }}>Amount</th>
                                    <th style={{ padding: '1rem' }}>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map(order => (
                                    <tr key={order.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <td style={{ padding: '1rem' }}>{order.id}</td>
                                        <td style={{ padding: '1rem' }}>{order.userName}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem',
                                                background: order.type === 'Wholesale' ? 'rgba(234, 179, 8, 0.2)' : 'rgba(56, 189, 248, 0.2)',
                                                color: order.type === 'Wholesale' ? '#facc15' : '#38bdf8'
                                            }}>
                                                {order.type}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem' }}>{new Date(order.date).toLocaleDateString()}</td>
                                        <td style={{ padding: '1rem' }}>₹{order.totalAmount}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <button className="btn-sm" onClick={() => downloadBill(order)}>Download Bill</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
