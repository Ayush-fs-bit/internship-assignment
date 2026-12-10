import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

function isConfigReady() {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
}

function getFirebaseApp() {
  if (!isConfigReady()) {
    throw new Error(
      "Firebase is not configured. Add your keys to .env.local and restart the app."
    );
  }

  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

let authInstance = null;
let dbInstance = null;

export function getFirebaseAuth() {
  if (!authInstance) {
    authInstance = getAuth(getFirebaseApp());
  }
  return authInstance;
}

export function getFirebaseDb() {
  if (!dbInstance) {
    dbInstance = getFirestore(getFirebaseApp());
  }
  return dbInstance;
}

// Convenience exports for client-side usage after the app has mounted.
export const auth =
  typeof window !== "undefined" && isConfigReady()
    ? getFirebaseAuth()
    : null;

export const db =
  typeof window !== "undefined" && isConfigReady()
    ? getFirebaseDb()
    : null;
