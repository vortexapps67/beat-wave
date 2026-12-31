const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { loadEnv } = require('./lib/env');

const env = loadEnv();

function parseJsonEnv(value) {
  if (!value) return null;
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

const combined = parseJsonEnv(env.FIREBASE_CONFIGS);
const fallbackFirebase = (combined && combined.firebaseConfig) || combined || {};
const fallbackFirestore = (combined && combined.firestore) || {};

const firebaseConfig = {
  authDomain: env.FIREBASE_AUTH_DOMAIN || fallbackFirebase.authDomain || '',
  projectId: env.FIREBASE_PROJECT_ID || fallbackFirebase.projectId || '',
  storageBucket: env.FIREBASE_STORAGE_BUCKET || fallbackFirebase.storageBucket || '',
  messagingSenderId: env.FIREBASE_MESSAGING_SENDER_ID || fallbackFirebase.messagingSenderId || '',
  appId: env.FIREBASE_APP_ID || fallbackFirebase.appId || '',
  measurementId: env.FIREBASE_MEASUREMENT_ID || fallbackFirebase.measurementId || '',
};

const configs = {
  firebaseConfig,
  firestore: {
    collection: env.FIRESTORE_CONFIG_COLLECTION || fallbackFirestore.collection || 'beatwave',
    doc: env.FIRESTORE_CONFIG_DOC || fallbackFirestore.doc || 'site_config',
  },
};

if (env.ADMIN_PASSWORD) {
  configs.adminPasswordHash = crypto.createHash('sha256').update(String(env.ADMIN_PASSWORD)).digest('hex');
}

const configJsContent = `window.firebaseConfigs = ${JSON.stringify(configs, null, 2)};\nconst firebaseConfigs = window.firebaseConfigs;\n`;
fs.writeFileSync(path.join(__dirname, 'config.js'), configJsContent, 'utf8');
fs.writeFileSync(path.join(__dirname, 'config.json'), JSON.stringify(configs, null, 2) + '\n', 'utf8');

console.log('Generated public config.js and config.json (no API keys).');
