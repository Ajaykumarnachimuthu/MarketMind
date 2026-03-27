const express = require('express');
const { getLeaderboard } = require('../controllers/leaderboardController');
const authenticate = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticate, getLeaderboard);

module.exports = router;