const admin = require('firebase-admin');
const config = require('./config');

if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert({
            projectId: config.FIREBASE_PROJECT_ID,
            privateKey: config.FIREBASE_PRIVATE_KEY,
            clientEmail: config.FIREBASE_CLIENT_EMAIL,
        }),
    });
}

const db = admin.firestore();
const auth = admin.auth();

module.exports = { admin, db, auth };