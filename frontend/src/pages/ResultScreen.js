import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

export default function ResultScreen() {
    const location = useLocation();
    const navigate = useNavigate();
    const { result } = location.state || {};

    if (!result) {
        navigate('/');
        return null;
    }

    const chartData = [
        { name: 'Before', price: result.before },
        { name: 'After', price: result.after },
    ];

    const isCorrect = result.result === 'CORRECT';

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                    <h2 className="text-2xl font-bold mb-4">Trade Result</h2>

                    <div className={`text-center text-xl font-bold mb-4 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                        {result.result}
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="text-center">
                            <div className="text-gray-600">Before Price</div>
                            <div className="text-2xl font-bold">${result.before.toFixed(2)}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-gray-600">After Price</div>
                            <div className="text-2xl font-bold">${result.after.toFixed(2)}</div>
                        </div>
                    </div>

                    <div className="mb-6">
                        <div className="text-gray-600">Price Change</div>
                        <div className={`text-xl font-bold ${result.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {result.change > 0 ? '+' : ''}{result.change.toFixed(2)}%
                        </div>
                    </div>

                    <div className="mb-6">
                        <LineChart width={400} height={200} data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="price" stroke="#8884d8" />
                        </LineChart>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                        <h3 className="font-bold mb-2">Market Explanation</h3>
                        <ul className="list-disc list-inside space-y-1">
                            {result.explanation.map((point, index) => (
                                <li key={index} className="text-gray-700">{point}</li>
                            ))}
                        </ul>
                    </div>

                    <button
                        onClick={() => navigate('/')}
                        className="mt-6 w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                        Next Trade
                    </button>
                </div>
            </div>
        </div>
    );
}