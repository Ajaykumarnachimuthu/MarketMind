const { evaluateDecision } = require('../services/stockService');
const { generateExplanation } = require('../services/aiService');
const { db } = require('../firebaseAdmin');  // ← ADD THIS LINE!

async function postDecision(req, res) {
    try {
        const { newsId, action } = req.body;
        const userId = req.user.uid;

        console.log('Decision received:', { newsId, action, userId }); // Debug

        // Validate input
        if (!newsId || !action) {
            return res.status(400).json({ error: 'newsId and action required' });
        }

        if (!['BUY', 'SELL', 'HOLD'].includes(action)) {
            return res.status(400).json({ error: 'Invalid action' });
        }

        // Get news item
        let news;
        if (newsId === 'fallback') {
            news = { id: 'fallback', headline: 'Markets react to economic data', sentiment: 'positive' };
        } else {
            const newsDoc = await db.collection('news').doc(newsId).get();
            if (!newsDoc.exists) {
                return res.status(404).json({ error: 'News not found' });
            }
            news = { id: newsDoc.id, ...newsDoc.data() };
        }

        console.log('News loaded:', news.headline, 'Sentiment:', news.sentiment);

        // Handle HOLD - always wrong with our movement model
        let finalResult;
        if (action === 'HOLD') {
            const userRef = db.collection('users').doc(userId);
            const userDoc = await userRef.get();
            // Convert from cents to dollars for calculation
            const currentPrice = (userDoc.data()?.stockPrice || 10000) / 100;
            const balance = (userDoc.data()?.totalScore || 100000) / 100;

            // Deduct for wrong guess
            await userRef.update({
                totalScore: (balance - 10) * 100,  // Convert back to cents
                lastUpdated: new Date(),
            });

            finalResult = {
                before: currentPrice,
                after: currentPrice,
                change: 0,
                result: 'WRONG',
            };
        } else {
            finalResult = await evaluateDecision(userId, news, action);
        }

        console.log('Evaluation result:', finalResult);

        // Generate explanation
        const movement = news.sentiment === 'positive' ? 'UP' : 'DOWN';
        const explanation = await generateExplanation(news.headline, movement);

        console.log('Explanation generated:', explanation);

        // Store explanation in Firestore
        await db.collection('explanations').add({
            userId,
            newsId: news.id,
            explanation,
            timestamp: new Date(),
        });

        res.json({
            headline: news.headline,
            before: finalResult.before,
            after: finalResult.after,
            change: finalResult.change,
            result: finalResult.result,
            explanation,
        });
    } catch (error) {
        console.error('Error in postDecision:', error);
        res.status(500).json({ error: 'Failed to process decision: ' + error.message });
    }
}

module.exports = { postDecision };