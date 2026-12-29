const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');
const env = { ...process.env };

if (fs.existsSync(envPath)) {
  const content = fs.readFileSync(envPath, 'utf8');
  content.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) return;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith("'") && val.endsWith("'")) || (val.startsWith('"') && val.endsWith('"'))) {
      val = val.slice(1, -1);
    }
    env[key] = val;
  });
}

const firebaseConfig = {
  apiKey: env.FIREBASE_API_KEY || '',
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
  youtubeApiKeys: (env.YOUTUBE_API_KEYS || '')
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean),
};

const configJsContent = `window.firebaseConfigs = ${JSON.stringify(configs, null, 2)};\nconst firebaseConfigs = window.firebaseConfigs;\n`;
fs.writeFileSync(path.join(__dirname, 'config.js'), configJsContent, 'utf8');
fs.writeFileSync(path.join(__dirname, 'config.json'), JSON.stringify(configs, null, 2) + '\n', 'utf8');

console.log('Generated config.js and config.json (Firebase Auth + Cloud Firestore).');
