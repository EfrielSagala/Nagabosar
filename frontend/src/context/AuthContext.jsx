import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../config/api';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [admin, setAdmin] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        const token = localStorage.getItem('admin_token');
        const savedAdmin = localStorage.getItem('admin_user');

        if (token && savedAdmin) {
            try {
                await authAPI.verify();
                setAdmin(JSON.parse(savedAdmin));
                setIsAuthenticated(true);
            } catch (error) {
                // Token invalid
                logout();
            }
        }
        setLoading(false);
    };

    const login = async (username, password) => {
        try {
            const response = await authAPI.login({ username, password });
            const { token, admin: adminData } = response.data.data;

            localStorage.setItem('admin_token', token);
            localStorage.setItem('admin_user', JSON.stringify(adminData));

            setAdmin(adminData);
            setIsAuthenticated(true);

            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Login gagal',
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_user');
        setAdmin(null);
        setIsAuthenticated(false);
    };

    const value = {
        admin,
        loading,
        isAuthenticated,
        login,
        logout,
        checkAuth,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
