const axios = require('axios');
const config = require('../config');

async function generateExplanation(headline, movement) {
    try {
        console.log('Generating AI explanation with OpenRouter...');

        // Try different free models (one will work)
        const freeModels = [
            'google/gemini-2.0-flash-exp:free',
            'meta-llama/llama-3.2-3b-instruct:free',
            'microsoft/phi-3.5-mini-128k:free',
            'qwen/qwen-2.5-7b-instruct:free'
        ];

        let workingModel = null;
        let response = null;

        for (const model of freeModels) {
            try {
                console.log(`Trying model: ${model}`);
                response = await axios.post(
                    'https://openrouter.ai/api/v1/chat/completions',
                    {
                        model: model,
                        messages: [
                            {
                                role: 'user',
                                content: `You are a financial expert. Explain in exactly 3 short bullet points why this news made the stock go ${movement}: "${headline}". 
                                
Rules:
- Each bullet must be under 15 words
- No jargon
- Use simple language for beginners
- Format: each bullet on a new line starting with "-"

Example format:
- Investors optimistic about growth potential
- Positive sentiment drives buying pressure
- Market expects strong future performance`
                            }
                        ],
                        max_tokens: 200,
                        temperature: 0.7
                    },
                    {
                        headers: {
                            'Authorization': `Bearer ${config.OPENROUTER_API_KEY}`,
                            'Content-Type': 'application/json',
                            'HTTP-Referer': 'http://localhost:5000',
                            'X-Title': 'MarketMind'
                        },
                        timeout: 10000
                    }
                );

                if (response.data?.choices?.[0]?.message?.content) {
                    workingModel = model;
                    console.log(`✅ Using model: ${model}`);
                    break;
                }
            } catch (e) {
                console.log(`❌ Model ${model} failed: ${e.response?.data?.error?.message || e.message}`);
                continue;
            }
        }

        if (!response || !response.data?.choices?.[0]?.message?.content) {
            throw new Error('No working model found');
        }

        const content = response.data.choices[0].message.content;

        // Extract bullet points
        const bullets = content.split('\n')
            .filter(line => line.trim().startsWith('-'))
            .map(line => line.replace(/^-\s*/, '').trim())
            .slice(0, 3);

        if (bullets.length === 3) {
            console.log('✅ AI generated:', bullets);
            return bullets;
        }

        // Fallback to lines
        const lines = content.split('\n').filter(l => l.trim().length > 0);
        if (lines.length >= 3) {
            return lines.slice(0, 3);
        }

        throw new Error('Invalid format');

    } catch (error) {
        console.error('OpenRouter error:', error.message);
        return getFallbackExplanation(headline, movement);
    }
}

function getFallbackExplanation(headline, movement) {
    const lowerHeadline = headline.toLowerCase();

    if (movement === 'UP') {
        return [
            `📈 Positive news: "${headline.substring(0, 45)}..."`,
            '💰 Optimistic investors push stock price higher.',
            '🎯 Market expects positive impact on company.'
        ];
    } else {
        return [
            `📉 Negative news: "${headline.substring(0, 45)}..."`,
            '💰 Concerned investors sell their positions.',
            '⚠️ Market anticipates challenges ahead.'
        ];
    }
}

module.exports = { generateExplanation };