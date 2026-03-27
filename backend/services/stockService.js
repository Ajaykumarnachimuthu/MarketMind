const { db } = require('../firebaseAdmin');

async function evaluateDecision(userId, news, action) {
    const userRef = db.collection('users').doc(userId);
    const userDoc = await userRef.get();

    if (!userDoc.exists) {
        throw new Error('User not found');
    }

    const userData = userDoc.data();
    // Values are stored in cents, convert to dollars for display
    let currentPrice = (userData.stockPrice || 10000) / 100;
    let balance = (userData.totalScore || 100000) / 100;
    const betAmount = 10;

    // Determine if user action matches market movement
    const isPositive = news.sentiment === 'positive';
    let correct = false;
    let priceChange = 0;

    if (isPositive) {
        priceChange = 0.05; // +5%
        correct = (action === 'BUY');
    } else {
        priceChange = -0.05; // -5%
        correct = (action === 'SELL');
    }

    const newPrice = currentPrice * (1 + priceChange);
    const priceChangePercent = priceChange * 100;

    // Update balance based on correct/wrong
    if (correct) {
        balance += betAmount;
    } else {
        balance -= betAmount;
    }

    // Store values in cents
    await userRef.update({
        stockPrice: Math.round(newPrice * 100),  // Convert to cents
        totalScore: Math.round(balance * 100),    // Convert to cents
        gamesPlayed: (userData.gamesPlayed || 0) + 1,
        correctPredictions: (userData.correctPredictions || 0) + (correct ? 1 : 0),
        lastUpdated: new Date(),
    });

    // Store decision for history
    await db.collection('sessions').add({
        userId,
        newsId: news.id,
        headline: news.headline,
        action,
        correct,
        priceBefore: Math.round(currentPrice * 100),
        priceAfter: Math.round(newPrice * 100),
        changePercent: priceChangePercent,
        timestamp: new Date(),
    });

    return {
        before: currentPrice,
        after: newPrice,
        change: priceChangePercent,
        result: correct ? 'CORRECT' : 'WRONG',
    };
}

module.exports = { evaluateDecision };