import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getNews, submitDecision } from '../api/api';
import CountdownTimer from '../components/CountdownTimer';
import toast from 'react-hot-toast';

export default function NewsScreen() {
    const [news, setNews] = useState(null);
    const [loading, setLoading] = useState(true);
    const [timeoutReached, setTimeoutReached] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetchNews();
    }, []);

    const fetchNews = async () => {
        try {
            setLoading(true);
            console.log('Fetching news...');
            const response = await getNews();
            console.log('News response:', response.data);
            setNews(response.data);
        } catch (error) {
            console.error('Error fetching news:', error);
            toast.error('Failed to load news');
        } finally {
            setLoading(false);
        }
    };

    const handleDecision = async (action) => {
        console.log('Decision clicked:', action);
        console.log('Current news:', news);

        if (!news) {
            console.error('No news available');
            toast.error('No news loaded');
            return;
        }

        try {
            console.log('Submitting decision:', { newsId: news.id, action });
            const response = await submitDecision(news.id, action);
            console.log('Decision response:', response.data);
            console.log('Navigating to result screen with:', response.data);
            navigate('/result', { state: { result: response.data } });
        } catch (error) {
            console.error('Error submitting decision:', error);
            console.error('Error response:', error.response?.data);
            toast.error('Failed to process decision: ' + (error.response?.data?.error || error.message));
        }
    };

    const handleTimeout = () => {
        console.log('Timer timeout reached');
        setTimeoutReached(true);
        toast.error('Time is up! You missed the trade.');
        handleDecision('HOLD');
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-xl">Loading news...</div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                    <h2 className="text-2xl font-bold mb-4">Market News</h2>
                    <p className="text-lg mb-6">{news?.headline}</p>

                    <CountdownTimer initialSeconds={30} onTimeout={handleTimeout} />
                </div>

                <div className="flex justify-center space-x-4">
                    <button
                        onClick={() => handleDecision('BUY')}
                        disabled={timeoutReached}
                        className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50"
                    >
                        BUY
                    </button>
                    <button
                        onClick={() => handleDecision('SELL')}
                        disabled={timeoutReached}
                        className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50"
                    >
                        SELL
                    </button>
                    <button
                        onClick={() => handleDecision('HOLD')}
                        disabled={timeoutReached}
                        className="px-6 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 disabled:opacity-50"
                    >
                        HOLD
                    </button>
                </div>
            </div>
        </div>
    );
}