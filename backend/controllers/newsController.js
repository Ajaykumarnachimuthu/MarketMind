const { getRandomNews } = require('../services/newsService');

async function getNews(req, res) {
    try {
        const news = await getRandomNews();
        res.json({
            id: news.id,
            headline: news.headline,
            sentiment: news.sentiment,
        });
    } catch (error) {
        console.error('Error in getNews:', error);
        res.status(500).json({ error: 'Failed to fetch news' });
    }
}

module.exports = { getNews };