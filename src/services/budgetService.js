// budgetService.js
// Budget rules only (FR8). No Firebase code lives in this file.
export const WARNING_LEVEL = 0.8; // warn at 80% of the limit

// Pure function: easy to test. limit is always greater than 0 (FR7).
export function budgetStatus(spent, limit) {
  const used = spent / limit;
  const percent = Math.round(used * 100);
  if (used > 1) return { level: 'exceeded', percent };
  if (used >= WARNING_LEVEL) return { level: 'warning', percent };
  return { level: 'ok', percent };
}

// The repository is passed in, so this file never imports Firebase.
export function createBudgetService(transactionRepo) {
  return {
    async checkCategory(uid, categoryId, month, limit) {
      const spent = await transactionRepo.totalSpent(uid, categoryId, month);
      return budgetStatus(spent, limit);
    },
  };
}
