const express = require('express');
const authenticate = require('../middleware/auth');
const { db } = require('../firebaseAdmin');

const router = express.Router();

// GET /api/portfolio
router.get('/', authenticate, async (req, res) => {
    try {
        const userId = req.user.uid;
        console.log('Fetching portfolio for user:', userId);

        const userRef = db.collection('users').doc(userId);
        const userDoc = await userRef.get();

        if (!userDoc.exists) {
            console.log('Creating new user...');
            // Create new user with default values
            await userRef.set({
                name: req.user.name || req.user.email,
                email: req.user.email,
                photoURL: req.user.picture,
                totalScore: 100000,  // $1000.00 in cents
                stockPrice: 10000,   // $100.00 in cents
                gamesPlayed: 0,
                correctPredictions: 0,
                lastUpdated: new Date(),
            });

            return res.json({
                balance: 1000,
                stockPrice: 100,
            });
        }

        const userData = userDoc.data();
        console.log('User data found, balance:', userData.totalScore);

        res.json({
            balance: (userData.totalScore || 100000) / 100,
            stockPrice: (userData.stockPrice || 10000) / 100,
        });
    } catch (error) {
        console.error('Error fetching portfolio:', error);
        res.status(500).json({ error: 'Failed to fetch portfolio' });
    }
});

module.exports = router;