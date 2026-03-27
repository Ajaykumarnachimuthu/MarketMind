const express = require('express');
const cors = require('cors');
const config = require('./config');
const newsRoutes = require('./routes/news');
const decisionRoutes = require('./routes/decision');
const leaderboardRoutes = require('./routes/leaderboard');
const portfolioRoutes = require('./routes/portfolio');  // ← ADD THIS

const app = express();

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/news', newsRoutes);
app.use('/api/decision', decisionRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/portfolio', portfolioRoutes);  // ← ADD THIS

// Health check
app.get('/health', (req, res) => res.json({ status: 'OK' }));

app.listen(config.PORT, () => {
    console.log(`Server running on port ${config.PORT}`);
});