// budgetManager.js - set a monthly budget for a category (FR7)
import { budgetRepository } from '../repositories/budgetRepository';

export async function saveBudget(uid, categoryId, month, limitText) {
  const limit = Number(limitText);
  if (!limit || limit <= 0) throw new Error('The budget must be greater than zero.');
  await budgetRepository.set(uid, categoryId, month, limit);
}
