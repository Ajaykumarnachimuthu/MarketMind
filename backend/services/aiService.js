const config = require('../config');

async function generateExplanation(headline, movement) {
    // Try Groq AI first (free & fast)
    if (config.GROQ_API_KEY && config.GROQ_API_KEY !== 'your_groq_key') {
        try {
            const { generateExplanation: groqExplain } = require('./groqService');
            const aiResult = await groqExplain(headline, movement);
            return aiResult;
        } catch (error) {
            console.log('Groq failed, using fallback');
        }
    }

    // Intelligent fallback (always works)
    const lowerHeadline = headline.toLowerCase();

    // Tech/AI News
    if (lowerHeadline.includes('ai') || lowerHeadline.includes('robot') || lowerHeadline.includes('tech')) {
        if (movement === 'UP') {
            return [
                '🤖 AI innovation news excites technology investors.',
                '💡 This development shows strong growth potential.',
                '📈 Market sees long-term value in AI advancement.'
            ];
        } else {
            return [
                '⚠️ AI news raises concerns about competition.',
                '💻 Market worries about implementation challenges.',
                '📉 Uncertainty creates selling pressure.'
            ];
        }
    }

    // Political News
    if (lowerHeadline.includes('trump') || lowerHeadline.includes('congress') || lowerHeadline.includes('senate')) {
        if (movement === 'UP') {
            return [
                '🏛️ Political stability creates market optimism.',
                '📊 Investors confident in policy direction.',
                '💼 Business sentiment improves with news.'
            ];
        } else {
            return [
                '⚠️ Political uncertainty concerns investors.',
                '📉 Market cautious about policy direction.',
                '🏦 Uncertainty leads to selling pressure.'
            ];
        }
    }

    // Entertainment/Media
    if (lowerHeadline.includes('netflix') || lowerHeadline.includes('movie') || lowerHeadline.includes('game')) {
        if (movement === 'UP') {
            return [
                '🎬 Positive entertainment news boosts sentiment.',
                '📺 Media sector shows promising growth.',
                '🎯 Consumer interest drives stock higher.'
            ];
        } else {
            return [
                '⚠️ Entertainment sector faces headwinds.',
                '📉 Market concerns about consumer trends.',
                '🎭 Negative sentiment impacts related stocks.'
            ];
        }
    }

    // Default
    if (movement === 'UP') {
        return [
            `📈 Good news: "${headline.substring(0, 45)}..."`,
            '💰 Optimistic investors push stock price higher.',
            '🎯 Market expects positive impact on company.'
        ];
    } else {
        return [
            `📉 Bad news: "${headline.substring(0, 45)}..."`,
            '💰 Concerned investors sell their positions.',
            '⚠️ Market anticipates challenges ahead.'
        ];
    }
}

module.exports = { generateExplanation };