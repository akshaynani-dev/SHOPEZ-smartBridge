import React, { createContext, useState, useCallback } from 'react';
import authService from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    const [loading, setLoading] = useState(false);

    const register = useCallback(async (data) => {
        setLoading(true);
        try {
            const { data: response } = await authService.register(data);
            localStorage.setItem('token', response.data.token);
            setToken(response.data.token);
            setUser(response.data.user);
            return response;
        } finally {
            setLoading(false);
        }
    }, []);

    const login = useCallback(async (data) => {
        setLoading(true);
        try {
            const { data: response } = await authService.login(data);
            localStorage.setItem('token', response.data.token);
            setToken(response.data.token);
            setUser(response.data.user);
            return response;
        } finally {
            setLoading(false);
        }
    }, []);

    const logout = useCallback(async () => {
        try {
            await authService.logout();
        } finally {
            localStorage.removeItem('token');
            setToken(null);
            setUser(null);
        }
    }, []);

    const fetchProfile = useCallback(async () => {
        if (!token) return;
        setLoading(true);
        try {
            const { data: response } = await authService.getProfile();
            setUser(response.data.user);
        } catch {
            logout();
        } finally {
            setLoading(false);
        }
    }, [token, logout]);

    return (
        <AuthContext.Provider value={{ user, token, loading, register, login, logout, fetchProfile }}>
            {children}
        </AuthContext.Provider>
    );
};
