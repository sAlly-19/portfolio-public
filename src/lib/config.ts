const env = import.meta.env;

/** Firebase web config. Safe to ship; Firestore rules protect writes. */
export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY?.trim() ?? "",
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN?.trim() ?? "",
  projectId: env.VITE_FIREBASE_PROJECT_ID?.trim() ?? "",
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET?.trim() ?? "",
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() ?? "",
  appId: env.VITE_FIREBASE_APP_ID?.trim() ?? "",
};

const requiredKeys = [
  "VITE_FIREBASE_API_KEY",
  "VITE_FIREBASE_AUTH_DOMAIN",
  "VITE_FIREBASE_PROJECT_ID",
  "VITE_FIREBASE_STORAGE_BUCKET",
  "VITE_FIREBASE_MESSAGING_SENDER_ID",
  "VITE_FIREBASE_APP_ID",
] as const;

const values = {
  VITE_FIREBASE_API_KEY: firebaseConfig.apiKey,
  VITE_FIREBASE_AUTH_DOMAIN: firebaseConfig.authDomain,
  VITE_FIREBASE_PROJECT_ID: firebaseConfig.projectId,
  VITE_FIREBASE_STORAGE_BUCKET: firebaseConfig.storageBucket,
  VITE_FIREBASE_MESSAGING_SENDER_ID: firebaseConfig.messagingSenderId,
  VITE_FIREBASE_APP_ID: firebaseConfig.appId,
};

export const missingFirebaseKeys: string[] = requiredKeys.filter(
  (key) => !values[key],
);

/** Without full config the app runs in demo mode instead of failing. */
export const isFirebaseConfigured = missingFirebaseKeys.length === 0;

/**
 * Demo mode is automatic when Firebase is missing, and can be forced with
 * VITE_DEMO_MODE=true to design or capture the UI without touching Firestore.
 */
export const isDemoMode =
  env.VITE_DEMO_MODE === "true" || !isFirebaseConfigured;
