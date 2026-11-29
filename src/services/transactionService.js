// transactionService.js - checks the input, saves it, then checks the budget (FR3, FR4, FR5, FR8)
import { Timestamp, serverTimestamp } from 'firebase/firestore';
import { transactionRepository } from '../repositories/transactionRepository';
import { budgetRepository } from '../repositories/budgetRepository';
import { createBudgetService } from './budgetService';

const budgetService = createBudgetService(transactionRepository);

// Noon avoids the date jumping to another day because of time zones
const toTimestamp = (dateText) => Timestamp.fromDate(new Date(dateText + 'T12:00:00'));

// Turn what the form gives us into a Firestore document (and check it)
function toDocument(values) {
  const amount = Number(values.amount);
  if (!amount || amount <= 0) throw new Error('Amount must be greater than zero.');
  if (!values.date) throw new Error('Please choose a date.');

  const base = { type: values.type, amount, date: toTimestamp(values.date) };
  if (values.type === 'expense') {
    if (!values.categoryId) throw new Error('Please choose a category.');
    return { ...base, categoryId: values.categoryId, note: (values.note || '').trim() };
  }
  if (!values.source || !values.source.trim()) throw new Error('Please enter the source of the income.');
  return { ...base, source: values.source.trim() };
}

// After an expense is saved: is the budget for that category close to or over its limit?
async function checkBudget(uid, values) {
  if (values.type !== 'expense') return null;
  const month = values.date.slice(0, 7);
  const budget = await budgetRepository.get(uid, values.categoryId, month);
  if (!budget) return null;
  const status = await budgetService.checkCategory(uid, values.categoryId, month, budget.limitAmount);
  return status.level === 'ok' ? null : status;
}

export async function saveTransaction(uid, values) {
  await transactionRepository.add(uid, { ...toDocument(values), createdAt: serverTimestamp() });
  return checkBudget(uid, values);
}

export async function updateTransaction(uid, id, values) {
  await transactionRepository.update(uid, id, toDocument(values));
  return checkBudget(uid, values);
}

export const deleteTransaction = (uid, id) => transactionRepository.remove(uid, id);
