const axios = require('axios');
require('dotenv').config();

async function testClaude() {
    const apiKey = process.env.CLAUDE_API_KEY;

    console.log('Testing Claude API...');
    console.log('API Key:', apiKey ? `${apiKey.substring(0, 15)}...` : 'MISSING');

    if (!apiKey) {
        console.log('❌ No API key found in .env file!');
        console.log('Add: CLAUDE_API_KEY=sk-ant-api03-xxxxx');
        return;
    }

    try {
        const response = await axios.post(
            'https://api.anthropic.com/v1/messages',
            {
                model: 'claude-3-haiku-20240307',
                max_tokens: 100,
                messages: [
                    {
                        role: 'user',
                        content: 'Say "Hello from Claude!"'
                    }
                ]
            },
            {
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': apiKey,
                    'anthropic-version': '2023-06-01'
                }
            }
        );

        console.log('✅ Claude API is WORKING!');
        console.log('Response:', response.data.content[0].text);

    } catch (error) {
        console.error('❌ Claude API FAILED');
        console.error('Status:', error.response?.status);
        console.error('Error:', error.response?.data?.error?.message || error.message);

        if (error.response?.status === 401) {
            console.log('\n🔑 Your API key is invalid!');
            console.log('Get a new key from: https://console.anthropic.com/settings/keys');
        }
        if (error.response?.status === 429) {
            console.log('\n💰 You have no credits left!');
            console.log('Add credits or use a different key.');
        }
    }
}

testClaude();