/**
 * config.example.js
 * Template configuration for BeatWave.
 * In production/local development, config.js is automatically generated from .env
 * using `node build-config.js` or via GitHub Actions Secrets.
 */
const firebaseConfigs = {
  firebaseConfig: {
    apiKey: "YOUR_FIREBASE_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID",
    measurementId: "YOUR_MEASUREMENT_ID"
  },
  firestore: {
    collection: "beatwave",
    doc: "site_config"
  },
  youtubeApiKeys: []
};