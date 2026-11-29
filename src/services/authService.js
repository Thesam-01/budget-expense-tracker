// authService.js - register, log in, log out, reset password (FR1, FR2)
import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut,
  sendPasswordResetEmail, onAuthStateChanged,
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { seedDefaultCategories } from './seedCategories';

// Turn Firebase's error codes into messages a normal person understands
function friendly(err) {
  const messages = {
    'auth/invalid-credential': 'Wrong email or password.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/email-already-in-use': 'That email is already registered. Try logging in.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/missing-password': 'Please enter your password.',
    'auth/too-many-requests': 'Too many attempts. Please try again later.',
    'auth/network-request-failed': 'No internet connection. Please try again.',
  };
  return new Error(messages[err.code] || 'Something went wrong. Please try again.');
}

export async function register(email, password) {
  try {
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    const uid = cred.user.uid;
    await setDoc(doc(db, 'users', uid), { email: cred.user.email, createdAt: serverTimestamp() });
    await seedDefaultCategories(db, uid);
  } catch (err) {
    throw friendly(err);
  }
}

export async function login(email, password) {
  try {
    await signInWithEmailAndPassword(auth, email.trim(), password);
  } catch (err) {
    throw friendly(err);
  }
}

export const logout = () => signOut(auth);

export async function resetPassword(email) {
  try {
    await sendPasswordResetEmail(auth, email.trim());
  } catch (err) {
    // Do not reveal whether the email has an account
    if (err.code === 'auth/user-not-found') return;
    throw friendly(err);
  }
}

export const onUserChange = (callback) => onAuthStateChanged(auth, callback);
