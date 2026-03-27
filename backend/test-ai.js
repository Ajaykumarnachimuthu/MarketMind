const { generateExplanation } = require('./services/aiService');
require('dotenv').config();

async function test() {
    console.log('🧪 Testing AI with Groq...\n');

    console.log('Test 1: Apple AI News (UP)');
    const result1 = await generateExplanation(
        'Apple announces new AI features for iPhone',
        'UP'
    );
    result1.forEach((point, i) => console.log(`${i + 1}. ${point}`));

    console.log('\n---\n');

    console.log('Test 2: Political News (DOWN)');
    const result2 = await generateExplanation(
        'Trump announces new trade tariffs',
        'DOWN'
    );
    result2.forEach((point, i) => console.log(`${i + 1}. ${point}`));
}

test();
