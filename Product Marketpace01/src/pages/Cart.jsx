import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import './Home.css'; // Reusing Home styles for consistency

const Cart = () => {
    const { cartItems, removeFromCart } = useCart();

    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="home-page">
            <div className="container" style={{ minHeight: '80vh', paddingTop: '100px' }}>
                <h2 className="section-title">Your Cart</h2>
                {cartItems.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#fff' }}>Your cart is empty.</p>
                ) : (
                    <div className="products-grid">
                        {cartItems.map((item) => (
                            <div key={item.id} className="product-card glass-panel">
                                <img src={item.image} alt={item.name} className="product-image" style={{ width: '100%', height: '200px', objectFit: 'contain', marginBottom: '1rem' }} />
                                <div className="product-info">
                                    <h3>{item.name}</h3>
                                    <p className="price">₹{item.price}</p>
                                    <p>Quantity: {item.quantity}</p>
                                    <button className="btn-secondary" onClick={() => removeFromCart(item.id)}>Remove</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                {cartItems.length > 0 && (
                    <div className="glass-panel" style={{ marginTop: '2rem', padding: '1rem', textAlign: 'right' }}>
                        <h3>Total: ₹{total.toFixed(2)}</h3>
                        <Link to="/checkout" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem', marginLeft: 'auto' }}>
                            Proceed to Checkout
                        </Link>
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default Cart;
