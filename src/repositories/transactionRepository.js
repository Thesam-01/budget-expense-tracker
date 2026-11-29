// transactionRepository.js
// Repository pattern: the ONLY place that talks to Firestore about transactions.
import {
  collection, doc, addDoc, updateDoc, deleteDoc, getDocs, onSnapshot, query, where,
} from 'firebase/firestore';
import { db } from '../firebase';
import { monthKey } from '../utils/format';

const col = (uid) => collection(db, 'users', uid, 'transactions');

export const transactionRepository = {
  add(uid, data) {
    return addDoc(col(uid), data);
  },

  update(uid, id, data) {
    return updateDoc(doc(db, 'users', uid, 'transactions', id), data);
  },

  remove(uid, id) {
    return deleteDoc(doc(db, 'users', uid, 'transactions', id));
  },

  // Total spent on one category in one month ("YYYY-MM")
  async totalSpent(uid, categoryId, month) {
    const snap = await getDocs(query(col(uid), where('categoryId', '==', categoryId)));
    return snap.docs
      .map((d) => d.data())
      .filter((t) => t.type === 'expense' && monthKey(t.date.toDate()) === month)
      .reduce((sum, t) => sum + t.amount, 0);
  },

  // Observer pattern: Firestore calls us back whenever the data changes
  listen(uid, callback) {
    return onSnapshot(
      col(uid),
      (snap) => callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      (err) => console.error('transactions listener:', err)
    );
  },
};
