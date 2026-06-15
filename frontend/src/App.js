import React, { useEffect, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { StockProvider } from './context/StockContext';
import { PortfolioProvider } from './context/PortfolioContext';
import NavBar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import LoadingSpinner from './components/LoadingSpinner';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import StocksPage from './pages/StocksPage';
import PortfolioPage from './pages/PortfolioPage';
import TransactionHistoryPage from './pages/TransactionHistoryPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminUsersPage from './pages/AdminUsersPage';
import NotFoundPage from './pages/NotFoundPage';

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function AppContent() {
    const { token, fetchProfile, loading } = useContext(AuthContext);

    useEffect(() => {
        if (token) {
            fetchProfile();
        }
    }, [token, fetchProfile]);

    if (loading) return <LoadingSpinner />;

    return (
        <>
            <NavBar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route
                    path="/dashboard"
                    element={(
                        <ProtectedRoute>
                            <DashboardPage />
                        </ProtectedRoute>
                    )}
                />
                <Route path="/stocks" element={<StocksPage />} />
                <Route
                    path="/portfolio"
                    element={(
                        <ProtectedRoute>
                            <PortfolioPage />
                        </ProtectedRoute>
                    )}
                />
                <Route
                    path="/transactions"
                    element={(
                        <ProtectedRoute>
                            <TransactionHistoryPage />
                        </ProtectedRoute>
                    )}
                />
                <Route
                    path="/admin"
                    element={(
                        <AdminRoute>
                            <AdminDashboardPage />
                        </AdminRoute>
                    )}
                />
                <Route
                    path="/admin/users"
                    element={(
                        <AdminRoute>
                            <AdminUsersPage />
                        </AdminRoute>
                    )}
                />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </>
    );
}

function App() {
    return (
        <Router>
            <AuthProvider>
                <StockProvider>
                    <PortfolioProvider>
                        <AppContent />
                    </PortfolioProvider>
                </StockProvider>
            </AuthProvider>
        </Router>
    );
}

export default App;
