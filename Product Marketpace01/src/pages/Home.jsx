import React, { useRef, useState } from 'react';
import Footer from '../components/Footer';
import './Home.css';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';

const Home = () => {
    const productsRef = useRef(null);
    const { addToCart, addToWishlist, addBatchToCart } = useCart();
    const { products } = useProducts();

    // Wholesale/Retail State
    const [purchaseMode, setPurchaseMode] = useState('retail');
    const [cluster, setCluster] = useState([]);
    const [selectedProductId, setSelectedProductId] = useState('');

    const scrollToProducts = () => {
        productsRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToFooter = () => {
        const footer = document.getElementById('footer');
        footer?.scrollIntoView({ behavior: 'smooth' });
    };

    // Cluster Logic
    const addToCluster = () => {
        if (!selectedProductId) return;
        const product = products.find(p => p.id === parseInt(selectedProductId));
        if (!product) return;

        setCluster(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prev, { ...product, product, id: product.id, quantity: 1 }];
        });
    };

    const updateClusterQuantity = (id, delta) => {
        setCluster(prev => prev.map(item => {
            if (item.id === id) {
                const newQty = Math.max(1, item.quantity + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        }));
    };

    const removeFromCluster = (id) => {
        setCluster(prev => prev.filter(item => item.id !== id));
    };

    const addClusterToCart = () => {
        if (cluster.length === 0) {
            alert("Cluster is empty!");
            return;
        }
        addBatchToCart(cluster);
        setCluster([]); // Clear after adding
    };

    return (
        <div className="home-page">
            <section className="hero-section flex-center">
                <div className="hero-content glass-panel">
                    <h1 className="hero-title text-gradient">Discover The Products Of Soorya Industries</h1>
                    <p className="hero-subtitle">Experience The Better way of lighting</p>
                    <div className="hero-buttons">
                        <button className="btn-primary" onClick={scrollToProducts}>Shop Now</button>
                        <button className="btn-secondary" onClick={scrollToFooter}>Learn More</button>
                    </div>
                </div>
            </section>

            <section className="products-section" ref={productsRef}>
                <h2 className="section-title">Featured Products</h2>

                <div className="content-wrapper">
                    <aside className="sidebar">
                        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
                            <h3 style={{ marginBottom: '1rem' }}>Purchase Mode</h3>
                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                                <button
                                    className={`btn-sm ${purchaseMode === 'retail' ? 'btn-primary' : ''}`}
                                    style={{ background: purchaseMode === 'retail' ? 'var(--accent-color)' : 'transparent', border: '1px solid var(--accent-color)' }}
                                    onClick={() => setPurchaseMode('retail')}
                                >
                                    Retail
                                </button>
                                <button
                                    className={`btn-sm ${purchaseMode === 'wholesale' ? 'btn-primary' : ''}`}
                                    style={{ background: purchaseMode === 'wholesale' ? 'var(--accent-color)' : 'transparent', border: '1px solid var(--accent-color)' }}
                                    onClick={() => setPurchaseMode('wholesale')}
                                >
                                    Wholesale
                                </button>
                            </div>

                            {purchaseMode === 'wholesale' && (
                                <div className="wholesale-box fade-in" style={{ marginTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                                    <h4>Create Cluster</h4>
                                    <p style={{ fontSize: '0.9rem', color: '#ccc', marginBottom: '1rem' }}>Select products to build a bulk order.</p>

                                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                                        <select
                                            value={selectedProductId}
                                            onChange={(e) => setSelectedProductId(e.target.value)}
                                            style={{ flex: 1, padding: '8px', borderRadius: '4px', background: '#334155', color: '#fff', border: '1px solid #475569' }}
                                        >
                                            <option value="">Select Product...</option>
                                            {products.map(p => (
                                                <option key={p.id} value={p.id}>{p.name}</option>
                                            ))}
                                        </select>
                                        <button className="btn-sm" style={{ width: 'auto' }} onClick={addToCluster}>+</button>
                                    </div>

                                    {cluster.length > 0 && (
                                        <div className="cluster-list" style={{ marginBottom: '1rem', maxHeight: '300px', overflowY: 'auto' }}>
                                            {cluster.map(item => (
                                                <div key={item.id} style={{ background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '4px', marginBottom: '0.5rem' }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                                        <span>{item.name}</span>
                                                        <span style={{ cursor: 'pointer', color: '#ff4d4d' }} onClick={() => removeFromCluster(item.id)}>×</span>
                                                    </div>
                                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                                                        <span style={{ color: 'var(--accent-color)' }}>₹{item.price * item.quantity}</span>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                            <button style={{ width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', background: '#475569', border: 'none', color: 'white', cursor: 'pointer' }} onClick={() => updateClusterQuantity(item.id, -1)}>-</button>
                                                            <span>{item.quantity}</span>
                                                            <button style={{ width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', background: '#475569', border: 'none', color: 'white', cursor: 'pointer' }} onClick={() => updateClusterQuantity(item.id, 1)}>+</button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                            <button className="btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={addClusterToCart}>
                                                Add Cluster to Cart
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </aside>

                    <div className="products-grid-container">
                        <div className="products-grid">
                            {products.map((product) => (
                                <div key={product.id} className="product-card glass-panel" style={{ position: 'relative' }}>
                                    <img src={product.image} alt={product.name} className="product-image" style={{ width: '100%', height: '200px', objectFit: 'contain', marginBottom: '1rem' }} />
                                    <div className="product-info">
                                        <h3>{product.name}</h3>
                                        <p className="price">₹{product.price}</p>
                                        <div className="product-actions" style={{ display: 'flex', gap: '10px', alignItems: 'center', justifyContent: 'center' }}>
                                            <button className="btn-sm" onClick={() => addToCart(product)}>
                                                Add to Cart
                                            </button>
                                            <button
                                                className="wishlist-btn"
                                                onClick={() => addToWishlist(product)}
                                                title="Add to Wishlist"
                                                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', color: '#ff4d4d' }}
                                            >
                                                ♥
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Home;
