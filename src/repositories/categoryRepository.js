// categoryRepository.js
import { collection, addDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const col = (uid) => collection(db, 'users', uid, 'categories');

export const categoryRepository = {
  add(uid, name) {
    return addDoc(col(uid), { name, isDefault: false, createdAt: serverTimestamp() });
  },

  listen(uid, callback) {
    return onSnapshot(
      col(uid),
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort((a, b) => a.name.localeCompare(b.name));
        callback(list);
      },
      (err) => console.error('categories listener:', err)
    );
  },
};
