// useData.js - subscribes to the user's data and re-renders when it changes (Observer pattern)
import { useEffect, useState } from 'react';
import { transactionRepository } from '../repositories/transactionRepository';
import { categoryRepository } from '../repositories/categoryRepository';
import { budgetRepository } from '../repositories/budgetRepository';

export function useData(uid) {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [budgets, setBudgets] = useState([]);

  useEffect(() => {
    if (!uid) return undefined;
    const stops = [
      transactionRepository.listen(uid, setTransactions),
      categoryRepository.listen(uid, setCategories),
      budgetRepository.listen(uid, setBudgets),
    ];
    return () => stops.forEach((stop) => stop()); // stop listening on logout
  }, [uid]);

  return { transactions, categories, budgets };
}
