// budgetRepository.js
// A budget's document ID is "categoryId_YYYY-MM", so there can only be
// ONE budget per category per month (requirement FR7).
import { collection, doc, getDoc, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const col = (uid) => collection(db, 'users', uid, 'budgets');
const budgetId = (categoryId, month) => categoryId + '_' + month;

export const budgetRepository = {
  set(uid, categoryId, month, limitAmount) {
    return setDoc(doc(db, 'users', uid, 'budgets', budgetId(categoryId, month)), {
      categoryId, month, limitAmount, createdAt: serverTimestamp(),
    });
  },

  async get(uid, categoryId, month) {
    const snap = await getDoc(doc(db, 'users', uid, 'budgets', budgetId(categoryId, month)));
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  },

  listen(uid, callback) {
    return onSnapshot(
      col(uid),
      (snap) => callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      (err) => console.error('budgets listener:', err)
    );
  },
};
