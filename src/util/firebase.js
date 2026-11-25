import { initializeApp } from "firebase/app";
import { getAuth, signInWithCustomToken } from "firebase/auth";
import { get, getDatabase, ref } from "firebase/database";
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
const cacheDuration = 30 * 24 * 60 * 60 * 1000;
const getCacheKey = (year) => `firebase-data-${year}`;

const backups = {
  2023: data2023[2023],
  2024: data2024[2024],
  2025: data2025[2025],
  2026: data2026[2026],
};

const getDbRef = (year) => ref(db, `data/${year}`);

const getDbBackup = (year) => backups[year] || backups[2026];

const isUsableDbData = (data) => {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return false;
  }

  const lessons = data.lessons;
  if (lessons && typeof lessons === "object" && !Array.isArray(lessons)) {
    return Object.keys(lessons).length > 0;
  }

  return Object.keys(data).some((key) => /^\d{4}-\d{2}-\d{2}$/.test(key));
};

const getCachedDbData = (year) => {
  if (!isBrowser) {
    return null;
  }

  try {
    const cachedData = localStorage.getItem(getCacheKey(year));
    if (!cachedData) {
      return null;
    }

    const cache = JSON.parse(cachedData);
    if (
      !cache ||
      !isUsableDbData(cache.data) ||
      !Number.isFinite(cache.fetchedAt) ||
      !Number.isFinite(cache.lastCheckedAt)
    ) {
      console.warn(`Firebase local cache for ${year} is invalid`);
      return null;
    }

    return cache;
  } catch (error) {
    console.warn(`Firebase local cache read failed: ${error.message}`);
    return null;
  }
};

const saveCachedDbData = (year, cache) => {
  if (!isBrowser) {
    return;
  }

  try {
    localStorage.setItem(getCacheKey(year), JSON.stringify(cache));
  } catch (error) {
    console.warn(`Firebase local cache write failed: ${error.message}`);
  }
};

const isDbCacheRefreshDue = (cache, now = Date.now()) =>
  !cache || now - cache.lastCheckedAt >= cacheDuration;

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

let authReady;
const getAuthReady = () => {
  if (!isBrowser) {
    return Promise.resolve(null);
  }

  if (!authReady) {
    authReady = fetch('/api/firebase-token')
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
  }

  return authReady;
};

export {
  get,
  getAuthReady,
  getCachedDbData,
  getDbBackup,
  getDbRef,
  isDbCacheRefreshDue,
  isUsableDbData,
  normalizeData,
  saveCachedDbData,
};