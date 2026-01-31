import React from 'react';
import { useCart } from '../context/CartContext';
import Footer from '../components/Footer';
import './Home.css'; // Reusing Home styles for consistency

const Wishlist = () => {
    const { wishlistItems, removeFromWishlist, addToCart } = useCart();

    return (
        <div className="home-page">
            <div className="container" style={{ minHeight: '80vh', paddingTop: '100px' }}>
                <h2 className="section-title">Your Wishlist</h2>
                {wishlistItems.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#fff' }}>Your wishlist is empty.</p>
                ) : (
                    <div className="products-grid">
                        {wishlistItems.map((item) => (
                            <div key={item.id} className="product-card glass-panel">
                                <img src={item.image} alt={item.name} className="product-image" style={{ width: '100%', height: '200px', objectFit: 'contain', marginBottom: '1rem' }} />
                                <div className="product-info">
                                    <h3>{item.name}</h3>
                                    <p className="price">₹{item.price}</p>
                                    <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                                        <button className="btn-sm" onClick={() => addToCart(item)}>Add to Cart</button>
                                        <button className="btn-secondary" onClick={() => removeFromWishlist(item.id)}>Remove</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default Wishlist;
