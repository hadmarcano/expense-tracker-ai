'use client';

import { Expense } from '@/app/types/expense';
import { formatCurrency, formatDate, getCategoryColor } from '@/app/lib/utils';
import { Edit2, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  onEdit: (expense: Expense) => void;
  searchTerm?: string;
}

export default function ExpenseList({
  expenses,
  onDelete,
  onEdit,
  searchTerm = '',
}: ExpenseListProps) {
  const filteredExpenses = expenses.filter((expense) =>
    expense.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedExpenses = [...filteredExpenses].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      onDelete(id);
      toast.success('Expense deleted successfully');
    }
  };

  if (sortedExpenses.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">
          {searchTerm ? 'No expenses found matching your search.' : 'No expenses yet. Add your first expense to get started!'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sortedExpenses.map((expense) => (
        <div
          key={expense.id}
          className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1">
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getCategoryColor(expense.category)}`}>
                  {expense.category}
                </span>
                <span className="text-gray-500 text-sm">{formatDate(expense.date)}</span>
              </div>
              <p className="text-gray-900 font-medium truncate">{expense.description}</p>
            </div>

            <div className="flex items-center gap-2">
              <p className="text-right">
                <span className="text-xl font-bold text-gray-900">
                  {formatCurrency(expense.amount)}
                </span>
              </p>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <button
              onClick={() => onEdit(expense)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 font-medium"
            >
              <Edit2 size={16} />
              <span className="hidden sm:inline">Edit</span>
            </button>
            <button
              onClick={() => handleDelete(expense.id)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100 font-medium"
            >
              <Trash2 size={16} />
              <span className="hidden sm:inline">Delete</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
