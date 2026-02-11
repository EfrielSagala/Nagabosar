const admin = require('firebase-admin');
const path = require('path');
const fs = require('fs');

let serviceAccount;

try {
    // Try to load from file first (local development)
    const serviceAccountPath = path.join(__dirname, '../../serviceAccountKey.json');

    if (fs.existsSync(serviceAccountPath)) {
        serviceAccount = require(serviceAccountPath);
        console.log('🔥 Loading Firebase credentials from serviceAccountKey.json');
    } else if (process.env.FIREBASE_SERVICE_ACCOUNT) {
        // Try to load from environment variable (Vercel/Production)
        // Expecting the JSON string to be base64 encoded or just stringified
        try {
            const decoded = Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT, 'base64').toString('utf8');
            serviceAccount = JSON.parse(decoded);
            console.log('🔥 Loading Firebase credentials from FIREBASE_SERVICE_ACCOUNT env var');
        } catch (e) {
            // Maybe it's not base64, just raw JSON string
            serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
            console.log('🔥 Loading Firebase credentials from FIREBASE_SERVICE_ACCOUNT env var (Raw)');
        }
    } else {
        console.warn('⚠️ No Firebase credentials found! Application will fail to connect to database.');
    }

    if (serviceAccount) {
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount)
        });
        console.log('✅ Firebase Admin Initialized');
    }

} catch (error) {
    console.error('❌ Error initializing Firebase:', error);
}

const db = admin.firestore();

module.exports = db;
