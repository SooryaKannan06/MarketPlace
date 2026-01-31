import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [wishlistItems, setWishlistItems] = useState([]);

    const addToCart = (product) => {
        setCartItems((prevItems) => {
            // Check if item already exists
            const existingItem = prevItems.find((item) => item.id === product.id);
            if (existingItem) {
                return prevItems.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevItems, { ...product, quantity: 1 }];
        });
        alert(`Added ${product.name} to cart!`);
    };

    const addBatchToCart = (products) => {
        setCartItems((prevItems) => {
            let newItems = [...prevItems];
            products.forEach(product => {
                const existingItemIndex = newItems.findIndex((item) => item.id === product.id);
                if (existingItemIndex > -1) {
                    newItems[existingItemIndex] = {
                        ...newItems[existingItemIndex],
                        quantity: newItems[existingItemIndex].quantity + product.quantity
                    };
                } else {
                    newItems.push({ ...product.product, quantity: product.quantity });
                }
            });
            return newItems;
        });
        alert(`${products.length} types of items added to cart successfully!`);
    };

    const addToWishlist = (product) => {
        setWishlistItems((prevItems) => {
            if (prevItems.find((item) => item.id === product.id)) {
                alert(`${product.name} is already in your wishlist!`);
                return prevItems;
            }
            alert(`Added ${product.name} to wishlist!`);
            return [...prevItems, product];
        });
    };

    const removeFromCart = (productId) => {
        setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
    };

    const removeFromWishlist = (productId) => {
        setWishlistItems((prevItems) => prevItems.filter((item) => item.id !== productId));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
    const wishlistCount = wishlistItems.length;

    return (
        <CartContext.Provider value={{ cartItems, addToCart, addBatchToCart, removeFromCart, clearCart, wishlistItems, addToWishlist, removeFromWishlist, cartCount, wishlistCount }}>
            {children}
        </CartContext.Provider>
    );
};
