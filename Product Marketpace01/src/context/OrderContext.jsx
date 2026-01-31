import React, { createContext, useContext, useState, useEffect } from 'react';

const OrderContext = createContext();

export const useOrders = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const storedOrders = JSON.parse(localStorage.getItem('orders_v2') || 'null');
        if (storedOrders) {
            setOrders(storedOrders);
        } else {
            // Seed with requested dummy data: 2 orders, Total 10,000
            const mockOrders = [
                {
                    id: 'ORD-DEMO-001',
                    date: new Date().toISOString(),
                    userName: 'Barath',
                    userId: 'barath@example.com',
                    type: 'Retail',
                    totalAmount: 4000,
                    status: 'Paid',
                    items: [{ id: 1, name: '28 B mini double color', price: 250, quantity: 16 }] // 16 * 250 = 4000
                },
                {
                    id: 'ORD-DEMO-002',
                    date: new Date().toISOString(),
                    userName: 'shyam krish',
                    userId: 'shyam@example.com',
                    type: 'Wholesale',
                    totalAmount: 6000,
                    status: 'Paid',
                    items: [{ id: 3, name: 'Delux', price: 300, quantity: 20 }] // 20 * 300 = 6000
                }
            ];
            setOrders(mockOrders);
            localStorage.setItem('orders_v2', JSON.stringify(mockOrders));
        }
    }, []);

    const addOrder = (orderData) => {
        const newOrder = {
            id: 'ORD-' + Date.now(),
            date: new Date().toISOString(),
            ...orderData
        };

        setOrders(prev => {
            const updated = [newOrder, ...prev];
            localStorage.setItem('orders_v2', JSON.stringify(updated));
            return updated;
        });

        return newOrder;
    };

    return (
        <OrderContext.Provider value={{ orders, addOrder }}>
            {children}
        </OrderContext.Provider>
    );
};
