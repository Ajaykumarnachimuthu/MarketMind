const { db } = require('../firebaseAdmin');

async function getLeaderboard(req, res) {
    try {
        const snapshot = await db.collection('users')
            .orderBy('totalScore', 'desc')
            .limit(20)
            .get();

        const leaderboard = [];
        snapshot.forEach(doc => {
            const data = doc.data();
            leaderboard.push({
                id: doc.id,
                name: data.name,
                photoURL: data.photoURL,
                score: data.totalScore || 0,
            });
        });

        res.json(leaderboard);
    } catch (error) {
        console.error('Error fetching leaderboard:', error);
        res.status(500).json({ error: 'Failed to fetch leaderboard' });
    }
}

module.exports = { getLeaderboard };