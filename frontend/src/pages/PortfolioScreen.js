import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/api';

export default function PortfolioScreen() {
    const { user } = useAuth();
    const [portfolio, setPortfolio] = useState({ balance: 0, stockPrice: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            fetchPortfolio();
        }
    }, [user]);

    const fetchPortfolio = async () => {
        try {
            console.log('Fetching portfolio...');
            const response = await api.get('/portfolio');
            console.log('Portfolio response:', response.data);
            setPortfolio({
                balance: response.data.balance,
                stockPrice: response.data.stockPrice,
            });
        } catch (error) {
            console.error('Error fetching portfolio:', error.response?.data || error.message);
            // Set default values
            setPortfolio({
                balance: 1000,
                stockPrice: 100,
            });
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-xl">Loading portfolio...</div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <h2 className="text-2xl font-bold mb-6">Your Portfolio</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-blue-50 rounded-lg p-4 text-center">
                            <div className="text-gray-600 mb-2">Current Balance</div>
                            <div className="text-3xl font-bold text-blue-600">
                                ${portfolio.balance.toFixed(2)}
                            </div>
                        </div>

                        <div className="bg-green-50 rounded-lg p-4 text-center">
                            <div className="text-gray-600 mb-2">Stock Price</div>
                            <div className="text-3xl font-bold text-green-600">
                                ${portfolio.stockPrice.toFixed(2)}
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                        <h3 className="font-bold mb-2">Performance</h3>
                        <div className="text-gray-700">
                            Initial Balance: $1000.00
                        </div>
                        <div className={`mt-1 ${portfolio.balance >= 1000 ? 'text-green-600' : 'text-red-600'}`}>
                            Profit/Loss: ${(portfolio.balance - 1000).toFixed(2)}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}