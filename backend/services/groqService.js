const axios = require('axios');
const config = require('../config');

async function generateExplanation(headline, movement) {
    try {
        console.log('🤖 Generating AI explanation with Groq...');

        const response = await axios.post(
            'https://api.groq.com/openai/v1/chat/completions',
            {
                model: 'llama-3.3-70b-versatile', // Free, powerful, fast!
                messages: [
                    {
                        role: 'system',
                        content: 'You are a friendly financial expert explaining stock market movements to beginners. Keep explanations simple, use emojis, and always give exactly 3 bullet points.'
                    },
                    {
                        role: 'user',
                        content: `Explain in exactly 3 short bullet points why this news made the stock go ${movement}:

News: "${headline}"

Rules:
- Each bullet under 15 words
- No jargon
- Use simple language
- Start each bullet with a dash (-)
- Add relevant emojis`
                    }
                ],
                max_tokens: 200,
                temperature: 0.7
            },
            {
                headers: {
                    'Authorization': `Bearer ${config.GROQ_API_KEY}`,
                    'Content-Type': 'application/json'
                },
                timeout: 10000
            }
        );

        const content = response.data.choices[0].message.content;
        console.log('✅ AI Response received!');

        // Extract bullet points
        const bullets = content.split('\n')
            .filter(line => line.trim().startsWith('-'))
            .map(line => line.replace(/^-\s*/, '').trim())
            .slice(0, 3);

        if (bullets.length === 3) {
            console.log('📝 AI Generated:', bullets);
            return bullets;
        }

        // If no bullets, use any lines
        const lines = content.split('\n').filter(l => l.trim().length > 0);
        if (lines.length >= 3) {
            return lines.slice(0, 3);
        }

        return getFallback(headline, movement);

    } catch (error) {
        console.error('❌ Groq Error:', error.response?.data?.error?.message || error.message);
        return getFallback(headline, movement);
    }
}

function getFallback(headline, movement) {
    if (movement === 'UP') {
        return [
            `📈 ${headline.substring(0, 40)}... drives optimism`,
            '💰 Buying pressure pushes stock price higher',
            '🎯 Market expects positive company impact'
        ];
    } else {
        return [
            `📉 ${headline.substring(0, 40)}... causes concern`,
            '💰 Selling pressure pushes stock price lower',
            '⚠️ Market expects challenges ahead'
        ];
    }
}

module.exports = { generateExplanation };