// firebase.js
// The ONE shared connection to Firebase (Singleton idea: created once, used everywhere).
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// STEP: replace each value below with the matching value from YOUR firebaseConfig
// (Firebase console > Project settings > Your apps). Keep the quotes.
const firebaseConfig = {
  apiKey: "AIzaSyAk-OyvDRQ29VxSMN5F_RrwVxYXXmaMVbE",
  authDomain: "budget-expense-tracker-d8010.firebaseapp.com",
  projectId:  "budget-expense-tracker-d8010",
  storageBucket:  "budget-expense-tracker-d8010.firebasestorage.app",
  messagingSenderId:  "378236849853",
  appId:  "1:378236849853:web:d4ce3af40473b63098f1d4",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
