import { initializeApp } from "firebase/app";
import { getAuth, signInWithCustomToken } from "firebase/auth";
import { getDatabase, ref, onValue } from "firebase/database";
import data2023 from './data-2023.json' assert { type: 'json' };
import data2024 from './data-2024.json' assert { type: 'json' };
import data2025 from './data-2025.json' assert { type: 'json' };
import data2026 from './data-2026.json' assert { type: 'json' };

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

const isBrowser = typeof window !== "undefined";
const app = isBrowser ? initializeApp(firebaseConfig) : null;
const db = app ? getDatabase(app) : null;
const auth = app ? getAuth(app) : null;

const backups = {
  2023: data2023[2023],
  2024: data2024[2024],
  2025: data2025[2025],
  2026: data2026[2026],
};

const getDbRef = (year) => ref(db, `data/${year}`);

const getDbBackup = (year) => backups[year] || backups[2026];

const normalizeData = (value) => {
  if (value?.lessons) {
    return {
      data: value.lessons,
      conferences: value.conferences || {},
      podcast: value.podcasts || value.podcast || {},
    };
  }

  return value;
};

const authReady = !isBrowser
  ? Promise.resolve(null)
  : fetch('/api/firebase-token')
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Firebase token request failed: ${response.status}`);
    }

    return response.json();
  })
  .then(({ customToken }) => signInWithCustomToken(auth, customToken))
  .then(({ user }) => {
    console.log(`Signed in with read-only UID: ${user.uid}`);
    return user;
  })
  .catch((error) => {
    console.error(`Firebase custom-token sign-in failed: ${error.message}`);
    return null;
  });

export { authReady, getDbBackup, getDbRef, normalizeData, onValue };