const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { loadEnv } = require('./lib/env');

const env = loadEnv();

const firebaseConfig = {
  authDomain: env.FIREBASE_AUTH_DOMAIN || '',
  projectId: env.FIREBASE_PROJECT_ID || '',
  storageBucket: env.FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: env.FIREBASE_MESSAGING_SENDER_ID || '',
  appId: env.FIREBASE_APP_ID || '',
  measurementId: env.FIREBASE_MEASUREMENT_ID || '',
};

const configs = {
  firebaseConfig,
  firestore: {
    collection: env.FIRESTORE_CONFIG_COLLECTION || 'beatwave',
    doc: env.FIRESTORE_CONFIG_DOC || 'site_config',
  },
};

if (env.ADMIN_PASSWORD) {
  configs.adminPasswordHash = crypto.createHash('sha256').update(String(env.ADMIN_PASSWORD)).digest('hex');
}

const configJsContent = `window.firebaseConfigs = ${JSON.stringify(configs, null, 2)};\nconst firebaseConfigs = window.firebaseConfigs;\n`;
fs.writeFileSync(path.join(__dirname, 'config.js'), configJsContent, 'utf8');
fs.writeFileSync(path.join(__dirname, 'config.json'), JSON.stringify(configs, null, 2) + '\n', 'utf8');

console.log('Generated public config.js and config.json (no API keys).');
