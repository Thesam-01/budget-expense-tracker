// summary.js - pure calculations (no Firebase). Easy to test.
import { monthKey } from './format';

// Only the transactions that fall in the given month ("YYYY-MM")
export const inMonth = (list, month) =>
  list.filter((t) => t.date && monthKey(t.date.toDate()) === month);

// Total income, total expenses and balance
export function totals(list) {
  let income = 0;
  let expense = 0;
  for (const t of list) {
    if (t.type === 'income') income += t.amount;
    else if (t.type === 'expense') expense += t.amount;
  }
  return { income, expense, balance: income - expense };
}

// { categoryId: totalSpent } for expenses only
export function spentByCategory(list) {
  const result = {};
  for (const t of list) {
    if (t.type === 'expense') result[t.categoryId] = (result[t.categoryId] || 0) + t.amount;
  }
  return result;
}
