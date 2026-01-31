import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import Footer from '../components/Footer';

const Profile = () => {
    const { user, logout } = useAuth();
    const { orders } = useOrders();

    if (!user) return null;

    const userOrders = orders.filter(order => order.userId === user.email);

    return (
        <div className="home-page">
            <div className="container" style={{ minHeight: '80vh', paddingTop: '100px', paddingBottom: '3rem' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>

                    {/* Credentials Section */}
                    <div className="glass-panel" style={{ padding: '3rem' }}>
                        <h2 className="section-title text-gradient" style={{ marginBottom: '2rem' }}>My Profile</h2>

                        <div className="profile-details" style={{ marginBottom: '2rem' }}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'block', marginBottom: '0.5rem' }}>Full Name</label>
                                <div style={{ padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                                    {user.name || 'User'}
                                </div>
                            </div>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'block', marginBottom: '0.5rem' }}>Email Address</label>
                                <div style={{ padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                                    {user.email}
                                </div>
                            </div>
                        </div>

                        <button className="btn-primary" style={{ width: '100%' }} onClick={logout}>Sign Out</button>
                    </div>

                    {/* Purchase History Section */}
                    <div className="glass-panel" style={{ padding: '3rem' }}>
                        <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>Purchase History</h3>
                        {userOrders.length > 0 ? (
                            <div className="order-list">
                                {userOrders.map(order => (
                                    <div key={order.id} style={{ marginBottom: '1.5rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                            <span style={{ fontWeight: 'bold' }}>{order.id}</span>
                                            <span style={{ color: 'var(--text-secondary)' }}>{new Date(order.date).toLocaleDateString()}</span>
                                        </div>
                                        <div style={{ marginBottom: '0.5rem' }}>
                                            {order.items.map((item, index) => (
                                                <div key={index} style={{ fontSize: '0.9rem', color: '#ccc' }}>
                                                    {item.name} x {item.quantity}
                                                </div>
                                            ))}
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                                            <span>Total: <span style={{ color: '#4ade80' }}>₹{order.totalAmount}</span></span>
                                            <span style={{ fontSize: '0.8rem', padding: '2px 6px', borderRadius: '4px', background: 'rgba(56, 189, 248, 0.2)', color: '#38bdf8' }}>{order.status}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>No recent purchases found.</p>
                        )}
                    </div>

                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Profile;
