const { db } = require('./firebaseAdmin');

async function testFirebase() {
    try {
        console.log('Testing Firebase connection...');

        // Try to write test data
        await db.collection('test').doc('test').set({
            message: 'Firebase is working!',
            timestamp: new Date()
        });

        console.log('✅ Firebase connection successful!');

        // Clean up test data
        await db.collection('test').doc('test').delete();

    } catch (error) {
        console.error('❌ Firebase connection failed:', error.message);
    }
}

testFirebase();