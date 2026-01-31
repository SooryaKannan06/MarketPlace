import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        // Check local storage for user on load
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Admin Check
        if (email === 'admin@soorya.com' && password === 'admin123') {
            const adminUser = { name: 'Admin', email, role: 'admin' };
            setUser(adminUser);
            localStorage.setItem('user', JSON.stringify(adminUser));
            navigate('/admin'); // Redirect to admin dashboard
            return { success: true };
        }

        // Standard User Check
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const foundUser = registeredUsers.find(u => u.email === email && u.password === password);

        if (foundUser) {
            const userData = { ...foundUser, role: 'user' };
            setUser(userData);
            localStorage.setItem('user', JSON.stringify(userData));
            navigate('/');
            return { success: true };
        } else {
            return { success: false, message: "Invalid credentials" };
        }
    };

    const signup = (name, email, password) => {
        // Store in "database" (local storage)
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        if (registeredUsers.find(u => u.email === email)) {
            return { success: false, message: "Email already exists" };
        }

        const newUser = { name, email, password };
        registeredUsers.push(newUser);
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));

        // Auto login after signup? Or require login? 
        // Typically redirect to login.
        navigate('/login');
        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
