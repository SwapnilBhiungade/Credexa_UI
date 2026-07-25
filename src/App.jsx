import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';
import Footer from './components/Footer';
// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Otp from './pages/Otp';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import Deposit from './pages/Deposit';
import Withdraw from './pages/Withdraw';
import FundTransfer from './pages/FundTransfer';
import AccountPin from './pages/AccountPin';
import Profile from './pages/Profile';
import TransactionHistory from './pages/TransactionHistory';
import NotFound from './pages/NotFound';

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f9fc] text-[#101114] antialiased font-sans">
        <Header />
        
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login/otp" element={<Otp />} />
            <Route path="/forget-password" element={<ResetPassword />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/account/deposit"
              element={
                <ProtectedRoute>
                  <Deposit />
                </ProtectedRoute>
              }
            />
            <Route
              path="/account/withdraw"
              element={
                <ProtectedRoute>
                  <Withdraw />
                </ProtectedRoute>
              }
            />
            <Route
              path="/account/fund-transfer"
              element={
                <ProtectedRoute>
                  <FundTransfer />
                </ProtectedRoute>
              }
            />
            <Route
              path="/account/pin"
              element={
                <ProtectedRoute>
                  <AccountPin />
                </ProtectedRoute>
              }
            />
            <Route
              path="/account/transaction-history"
              element={
                <ProtectedRoute>
                  <TransactionHistory />
                </ProtectedRoute>
              }
            />
            <Route
              path="/user/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/account"
              element={<Navigate to="/dashboard" replace />}
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
    </div>
  );
}

export default App;
