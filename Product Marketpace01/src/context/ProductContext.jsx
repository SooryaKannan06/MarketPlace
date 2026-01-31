import React, { createContext, useState, useContext } from 'react';

// Images need to be imported here if we want to use them in initial state
// Or we can just use strings if these are paths, but they are imported in Home.jsx
// Detailed imports are tricky if we move them. 
// Ideally we should move imports to assets/index.js or just re-import them here.
// For now, to save time/complexity, I will accept that local image imports might block strict context usage 
// unless I pass them in. 
// BETTER APPROACH: Use string paths if possible or re-import the main ones.
// I'll re-import the exact same images as Home.jsx to keep it working.

import img1 from '../assets/images/28 B mini double color.png';
import img2 from '../assets/images/28B mini Yellow.png';
import img3 from '../assets/images/Delux.png';
import img4 from '../assets/images/Diamond.png';
import img5 from '../assets/images/Fog lamp 8LED.png';
import img6 from '../assets/images/Fog lamp 10 LED.png';
import img7 from '../assets/images/Foglamp 24 LED.png';
import img8 from '../assets/images/Lilly.png';
import img9 from '../assets/images/Oval 6LED switch.png';
import img10 from '../assets/images/Oval 6LED.png';
import img11 from '../assets/images/Square 407.png';
import img12 from '../assets/images/Square mega.png';
import img13 from '../assets/images/Super round.png';

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([
        { id: 1, name: '28 B mini double color', image: img1, price: 250 },
        { id: 2, name: '28B mini Yellow', image: img2, price: 180 },
        { id: 3, name: 'Delux', image: img3, price: 300 },
        { id: 4, name: 'Diamond', image: img4, price: 220 },
        { id: 5, name: 'Fog lamp 8LED', image: img5, price: 150 },
        { id: 6, name: 'Fog lamp 10 LED', image: img6, price: 190 },
        { id: 7, name: 'Foglamp 24 LED', image: img7, price: 280 },
        { id: 8, name: 'Lilly', image: img8, price: 130 },
        { id: 9, name: 'Oval 6LED switch', image: img9, price: 210 },
        { id: 10, name: 'Oval 6LED', image: img10, price: 200 },
        { id: 11, name: 'Square 407', image: img11, price: 160 },
        { id: 12, name: 'Square mega', image: img12, price: 240 },
        { id: 13, name: 'Super round', image: img13, price: 175 },
    ]);

    const addProduct = (product) => {
        const newProduct = {
            id: Date.now(), // Generate rough unique ID
            ...product
        };
        setProducts(prev => [...prev, newProduct]);
        return true;
    };

    return (
        <ProductContext.Provider value={{ products, addProduct }}>
            {children}
        </ProductContext.Provider>
    );
};
