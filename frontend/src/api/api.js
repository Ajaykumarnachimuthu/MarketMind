import axios from 'axios';
import { auth } from '../firebase';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
});

// Add token to every request
api.interceptors.request.use(async (config) => {
    try {
        // Get current user
        const user = auth.currentUser;
        if (user) {
            // Get Firebase token
            const token = await user.getIdToken();
            config.headers.Authorization = `Bearer ${token}`;
            console.log('Token added to request'); // Debug
        } else {
            console.log('No user logged in');
        }
    } catch (error) {
        console.error('Error getting token:', error);
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export const getNews = () => api.get('/news');
export const submitDecision = (newsId, action) => api.post('/decision', { newsId, action });
export const getLeaderboard = () => api.get('/leaderboard');
export const getPortfolio = () => api.get('/portfolio');

export default api;