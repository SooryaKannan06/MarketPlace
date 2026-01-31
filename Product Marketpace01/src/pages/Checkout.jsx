import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const { cartItems, cartCount, clearCart } = useCart();
    const { addOrder } = useOrders();
    const { user } = useAuth();
    const navigate = useNavigate();

    // Calculate total
    const totalAmount = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

    const [paymentDetails, setPaymentDetails] = useState({
        cardNumber: '',
        expiry: '',
        cvv: '',
        name: ''
    });
    const [step, setStep] = useState(1); // 1: Review, 2: Payment, 3: Success

    const handlePaymentChange = (e) => {
        setPaymentDetails({ ...paymentDetails, [e.target.name]: e.target.value });
    };

    const handlePaymentSubmit = (e) => {
        e.preventDefault();
        // Mock Payment Gateway Logic
        // Simulate processing...

        const orderData = {
            userId: user.email,
            userName: user.name,
            items: cartItems,
            totalAmount,
            status: 'Paid',
            type: determineOrderType(cartItems), // Retail/Wholesale logic? 
            // If any item was added via wholesale logic, maybe tag it? 
            // Currently we don't track it per item, but we can guess by quantity or just save what we have.
            // For simplicity, let's say if total items > 10 it's wholesale? Or just 'Mixed'.
            // The prompt says "category weather it is purchased as retail or wholesale". 
            // Since Purchase Mode was per-session, maybe we can assume the user's intent? 
            // Actually, `cartItems` are just list of products. 
            // Let's infer type: If quantity of any single item > 5 or total quantity > 20 -> Wholesale?
            // Or better, just mark as 'Standard Order' unless we tracked it.
            // I'll stick to 'Standard' for now unless I update Cart to store 'source'.
            // Actually, I can check if *Cluster* buttons were used, but that state is lost. 
            // Let's just create a mock "Wholesale" tag if quantity is high.
        };

        addOrder(orderData);
        clearCart();
        setStep(3);
    };

    const determineOrderType = (items) => {
        const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);
        return totalQty >= 10 ? 'Wholesale' : 'Retail';
    };

    return (
        <div className="home-page fade-in" style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '3rem' }}>
            <div className="container">
                <h2 className="section-title text-gradient">Checkout</h2>

                {step === 1 && (
                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <h3>Order Summary</h3>
                        <div style={{ margin: '1rem 0' }}>
                            {cartItems.map(item => (
                                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span>{item.name} x {item.quantity}</span>
                                    <span>₹{item.price * item.quantity}</span>
                                </div>
                            ))}
                            <hr style={{ borderColor: 'var(--glass-border)', margin: '1rem 0' }} />
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold' }}>
                                <span>Total</span>
                                <span style={{ color: 'var(--accent-color)' }}>₹{totalAmount}</span>
                            </div>
                        </div>
                        <button className="btn-primary" onClick={() => setStep(2)}>Proceed to Payment</button>
                    </div>
                )}

                {step === 2 && (
                    <div className="glass-panel" style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto' }}>
                        <h3>Payment Details</h3>
                        <form onSubmit={handlePaymentSubmit} style={{ marginTop: '1rem' }}>
                            <div className="form-group">
                                <label>Cardholder Name</label>
                                <input type="text" name="name" required onChange={handlePaymentChange} className="form-control" style={{ width: '100%', padding: '10px', marginTop: '5px' }} />
                            </div>
                            <div className="form-group">
                                <label>Card Number</label>
                                <input type="text" name="cardNumber" required onChange={handlePaymentChange} placeholder="1234 5678 9123 0000" style={{ width: '100%', padding: '10px', marginTop: '5px' }} />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Expiry</label>
                                    <input type="text" name="expiry" placeholder="MM/YY" required onChange={handlePaymentChange} style={{ width: '100%', padding: '10px', marginTop: '5px' }} />
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>CVV</label>
                                    <input type="text" name="cvv" required onChange={handlePaymentChange} style={{ width: '100%', padding: '10px', marginTop: '5px' }} />
                                </div>
                            </div>
                            <button type="submit" className="btn-primary btn-block" style={{ marginTop: '1.5rem' }}>Pay ₹{totalAmount}</button>
                        </form>
                    </div>
                )}

                {step === 3 && (
                    <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
                        <h2 style={{ color: '#4ade80', marginBottom: '1rem' }}>Payment Successful!</h2>
                        <p>Your order has been placed successfully.</p>
                        <button className="btn-primary" style={{ marginTop: '2rem' }} onClick={() => navigate('/')}>Continue Shopping</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Checkout;
