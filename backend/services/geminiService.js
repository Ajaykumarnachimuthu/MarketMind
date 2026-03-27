const { GoogleGenerativeAI } = require('@google/generative-ai');
const config = require('../config');

async function generateExplanation(headline, movement) {
    try {
        console.log('Generating explanation with Gemini...');

        const genAI = new GoogleGenerativeAI(config.GEMINI_API_KEY);

        // ✅ CORRECT MODEL NAMES FOR v1beta API
        // Try these in order - first one that works will be used
        const modelNames = [
            "models/gemini-1.5-flash",  // Full path format
            "gemini-1.5-flash",
            "gemini-pro",
            "models/gemini-pro"
        ];

        let model = null;
        let workingModel = null;

        for (const name of modelNames) {
            try {
                model = genAI.getGenerativeModel({ model: name });
                // Test with a minimal request
                await model.generateContent("test");
                workingModel = name;
                console.log(`✅ Using model: ${name}`);
                break;
            } catch (e) {
                continue;
            }
        }

        if (!model) {
            throw new Error('No working model found');
        }

        const prompt = `You are a financial expert. Explain in 3 short bullet points why this news made stock go ${movement}: "${headline}". Each bullet under 15 words. No jargon. Format: start each bullet with a dash (-).`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Extract bullet points
        const bullets = text.split('\n')
            .filter(line => line.trim().startsWith('-'))
            .map(line => line.replace(/^-\s*/, '').trim())
            .slice(0, 3);

        if (bullets.length === 3) {
            return bullets;
        }

        // Fallback: use any lines
        const lines = text.split('\n').filter(l => l.trim().length > 0);
        if (lines.length >= 3) {
            return lines.slice(0, 3);
        }

        return getFallback(headline, movement);

    } catch (error) {
        console.error('Gemini error:', error.message);
        return getFallback(headline, movement);
    }
}

function getFallback(headline, movement) {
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