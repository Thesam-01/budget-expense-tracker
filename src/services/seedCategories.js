// seedCategories.js
// Creates the six default categories (FR6) for a new user.
// Call it once, right after the user registers.
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

export const DEFAULT_CATEGORIES = [
  'Food',
  'Transport',
  'Data and Airtime',
  'Rent',
  'Education',
  'Other',
];

const toId = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export async function seedDefaultCategories(db, uid) {
  const jobs = DEFAULT_CATEGORIES.map((name) =>
    setDoc(doc(db, 'users', uid, 'categories', toId(name)), {
      name,
      isDefault: true,
      createdAt: serverTimestamp(),
    })
  );
  await Promise.all(jobs);
}
