import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Configure axios to send credentials
    axios.defaults.withCredentials = true;

    const checkAuth = async () => {
        try {
            const res = await axios.get('/api/check_auth.php');
            if (res.data.authenticated) {
                setUser({ username: res.data.username });
            } else {
                setUser(null);
            }
        } catch (err) {
            console.error(err);
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        checkAuth();
    }, []);

    const login = async (username, password) => {
        try {
            const res = await axios.post('/api/login.php', { username, password });
            if (res.data.success) {
                setUser({ username: res.data.username });
                return { success: true };
            }
        } catch (err) {
            return { success: false, error: err.response?.data?.error || 'Login failed' };
        }
    };

    const logout = async () => {
        await axios.post('/api/logout.php');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
