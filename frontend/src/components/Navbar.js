import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <nav className="bg-white shadow-md">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="text-xl font-bold text-blue-600">
                        MarketMind
                    </Link>

                    {user && (
                        <div className="flex items-center space-x-4">
                            <Link to="/" className="text-gray-700 hover:text-blue-600">News</Link>
                            <Link to="/portfolio" className="text-gray-700 hover:text-blue-600">Portfolio</Link>
                            <Link to="/leaderboard" className="text-gray-700 hover:text-blue-600">Leaderboard</Link>
                            <div className="flex items-center space-x-2">
                                <img src={user.photoURL} alt={user.displayName} className="w-8 h-8 rounded-full" />
                                <button onClick={handleLogout} className="text-red-500 hover:text-red-700">
                                    Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}