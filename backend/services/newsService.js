const axios = require('axios');
const Sentiment = require('sentiment');
const { db } = require('../firebaseAdmin');
const config = require('../config');

const sentimentAnalyzer = new Sentiment();

async function preloadNews() {
    try {
        console.log('Preloading news...');
        const response = await axios.get('https://newsapi.org/v2/top-headlines', {
            params: {
                country: 'us',
                pageSize: 50,
                apiKey: config.NEWS_API_KEY,
            },
            timeout: 5000,
        });

        const articles = response.data.articles;
        let count = 0;

        for (const article of articles) {
            if (!article.title) continue;

            // Analyze sentiment
            const sentimentScore = sentimentAnalyzer.analyze(article.title).score;
            let sentiment = 'neutral';
            if (sentimentScore > 0) sentiment = 'positive';
            if (sentimentScore < 0) sentiment = 'negative';

            // Only store positive/negative for gameplay
            if (sentiment === 'neutral') continue;

            const newsRef = db.collection('news').doc();
            await newsRef.set({
                headline: article.title,
                source: article.source.name,
                sentiment: sentiment,  // 'positive' or 'negative'
                sentimentScore: sentimentScore,
                publishedAt: new Date(article.publishedAt),
                createdAt: new Date(),
                used: false,
            });
            count++;
        }

        console.log(`Preloaded ${count} news items`);
    } catch (error) {
        console.error('Error preloading news:', error);
    }
}

async function getRandomNews() {
    try {
        const snapshot = await db.collection('news')
            .where('sentiment', 'in', ['positive', 'negative'])
            .limit(50)
            .get();

        if (snapshot.empty) {
            console.log('No news found in database');
            return {
                id: 'fallback',
                headline: "Markets react to economic data",
                sentiment: "positive",
            };
        }

        const newsItems = snapshot.docs.map(doc => ({
            id: doc.id,
            headline: doc.data().headline,
            sentiment: doc.data().sentiment,
        }));

        const randomIndex = Math.floor(Math.random() * newsItems.length);
        console.log('Selected news:', newsItems[randomIndex].headline);
        return newsItems[randomIndex];
    } catch (error) {
        console.error('Error fetching random news:', error);
        return {
            id: 'fallback',
            headline: "Markets react to economic data",
            sentiment: "positive",
        };
    }
}

module.exports = { preloadNews, getRandomNews };