import { Expense } from '@/app/types/expense';

const STORAGE_KEY = 'expenses-data';

export const getExpenses = (): Expense[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveExpenses = (expenses: Expense[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
};

export const addExpense = (expense: Expense): Expense[] => {
  const expenses = getExpenses();
  expenses.push(expense);
  saveExpenses(expenses);
  return expenses;
};

export const deleteExpense = (id: string): Expense[] => {
  const expenses = getExpenses().filter((e) => e.id !== id);
  saveExpenses(expenses);
  return expenses;
};

export const updateExpense = (id: string, updates: Partial<Expense>): Expense[] => {
  const expenses = getExpenses().map((e) =>
    e.id === id ? { ...e, ...updates } : e
  );
  saveExpenses(expenses);
  return expenses;
};

export const clearAllExpenses = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
};
