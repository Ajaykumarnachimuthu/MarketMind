import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import NewsScreen from './pages/NewsScreen';
import ResultScreen from './pages/ResultScreen';
import PortfolioScreen from './pages/PortfolioScreen';
import LeaderboardScreen from './pages/LeaderboardScreen';

function PrivateRoute({ children }) {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="flex justify-center items-center h-screen">Loading...</div>;
    }

    return user ? children : <Navigate to="/login" />;
}

function LoginScreen() {
    const { signInWithGoogle } = useAuth();

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
                <h1 className="text-3xl font-bold mb-4">MarketMind</h1>
                <p className="text-gray-600 mb-6">Learn stock market trading by reacting to news</p>
                <button
                    onClick={signInWithGoogle}
                    className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                    Sign in with Google
                </button>
            </div>
        </div>
    );
}

function AppContent() {
    const { user } = useAuth();

    if (!user) {
        return <LoginScreen />;
    }

    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<NewsScreen />} />
                <Route path="/result" element={<ResultScreen />} />
                <Route path="/portfolio" element={<PortfolioScreen />} />
                <Route path="/leaderboard" element={<LeaderboardScreen />} />
            </Routes>
            <Toaster position="top-right" />
        </Router>
    );
}

function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
}

export default App;