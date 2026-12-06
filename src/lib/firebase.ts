import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";
import { firebaseConfig, isFirebaseConfigured } from "./config";

let app: FirebaseApp | null = null;
let db: Firestore | null = null;

/**
 * Lazy Firestore accessor. In demo mode (no env) Firebase is never initialized,
 * so the public page can render sample work without a project.
 */
export function getDb(): Firestore {
  if (!isFirebaseConfigured) {
    throw new Error("Firebase não está configurado.");
  }
  if (!app) {
    app = getApps()[0] ?? initializeApp(firebaseConfig);
  }
  if (!db) {
    db = getFirestore(app);
  }
  return db;
}
