import React, { useState, useEffect } from 'react';
import { getLeaderboard } from '../api/api';

export default function LeaderboardScreen() {
    const [leaderboard, setLeaderboard] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLeaderboard();
    }, []);

    const fetchLeaderboard = async () => {
        try {
            const response = await getLeaderboard();
            setLeaderboard(response.data);
        } catch (error) {
            console.error('Error fetching leaderboard:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-xl">Loading leaderboard...</div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <h2 className="text-2xl font-bold mb-6">Leaderboard</h2>

                    <div className="space-y-2">
                        {leaderboard.map((user, index) => (
                            <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                    <div className="font-bold text-lg w-8">{index + 1}</div>
                                    <img src={user.photoURL} alt={user.name} className="w-10 h-10 rounded-full" />
                                    <div>{user.name}</div>
                                </div>
                                <div className="font-bold text-blue-600">${user.score.toFixed(2)}</div>
                            </div>
                        ))}
                    </div>

                    {leaderboard.length === 0 && (
                        <div className="text-center text-gray-500 py-8">
                            No players yet. Be the first to play!
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}