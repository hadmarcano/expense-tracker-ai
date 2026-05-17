import { Expense, ExpenseCategory } from '@/app/types/expense';
import { format, isWithinInterval, parseISO, startOfMonth, endOfMonth } from 'date-fns';

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatDate = (date: string): string => {
  return format(parseISO(date), 'MMM dd, yyyy');
};

export const formatMonthYear = (date: Date): string => {
  return format(date, 'MMMM yyyy');
};

export const getCategoryColor = (category: ExpenseCategory): string => {
  const colors: Record<ExpenseCategory, string> = {
    Food: 'bg-orange-100 text-orange-800 border-orange-300',
    Transportation: 'bg-blue-100 text-blue-800 border-blue-300',
    Entertainment: 'bg-purple-100 text-purple-800 border-purple-300',
    Shopping: 'bg-pink-100 text-pink-800 border-pink-300',
    Bills: 'bg-red-100 text-red-800 border-red-300',
    Other: 'bg-gray-100 text-gray-800 border-gray-300',
  };
  return colors[category];
};

export const getCategoryChartColor = (category: ExpenseCategory): string => {
  const colors: Record<ExpenseCategory, string> = {
    Food: '#f97316',
    Transportation: '#3b82f6',
    Entertainment: '#a855f7',
    Shopping: '#ec4899',
    Bills: '#ef4444',
    Other: '#6b7280',
  };
  return colors[category];
};

export const getTotalSpending = (expenses: Expense[]): number => {
  return expenses.reduce((sum, expense) => sum + expense.amount, 0);
};

export const getMonthlySpending = (expenses: Expense[], date: Date = new Date()): number => {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);

  return expenses
    .filter((expense) =>
      isWithinInterval(parseISO(expense.date), {
        start: monthStart,
        end: monthEnd,
      })
    )
    .reduce((sum, expense) => sum + expense.amount, 0);
};

export const getSpendingByCategory = (
  expenses: Expense[]
): Record<ExpenseCategory, number> => {
  const categories: ExpenseCategory[] = [
    'Food',
    'Transportation',
    'Entertainment',
    'Shopping',
    'Bills',
    'Other',
  ];

  return categories.reduce(
    (acc, category) => {
      acc[category] = expenses
        .filter((e) => e.category === category)
        .reduce((sum, e) => sum + e.amount, 0);
      return acc;
    },
    {} as Record<ExpenseCategory, number>
  );
};

export const filterExpensesByDateRange = (
  expenses: Expense[],
  startDate: string,
  endDate: string
): Expense[] => {
  return expenses.filter((expense) => {
    const expenseDate = parseISO(expense.date);
    return (
      isWithinInterval(expenseDate, {
        start: parseISO(startDate),
        end: parseISO(endDate),
      })
    );
  });
};

export const getTopCategories = (expenses: Expense[], limit: number = 3): ExpenseCategory[] => {
  const spending = getSpendingByCategory(expenses);
  return Object.entries(spending)
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit)
    .map(([category]) => category as ExpenseCategory);
};
