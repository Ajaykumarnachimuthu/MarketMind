const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

async function testModels() {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const modelsToTry = [
        "gemini-pro",
        "models/gemini-pro",
        "gemini-1.5-pro",
        "models/gemini-1.5-pro"
    ];

    for (const modelName of modelsToTry) {
        try {
            console.log(`\nTrying: ${modelName}`);
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Say 'ok'");
            const response = await result.response;
            console.log(`✅ WORKING! Response: ${response.text()}`);
            return modelName;
        } catch (e) {
            console.log(`❌ Failed: ${e.message}`);
        }
    }
    console.log('\n❌ No working models found');
}

testModels();