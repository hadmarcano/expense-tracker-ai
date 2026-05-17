'use client';

import { Expense } from '@/app/types/expense';
import { formatCurrency, formatDate, getCategoryColor } from '@/app/lib/utils';

interface DataPreviewTableProps {
  expenses: Expense[];
}

export default function DataPreviewTable({ expenses }: DataPreviewTableProps) {
  const displayExpenses = expenses.slice(0, 10);
  const hasMore = expenses.length > 10;

  return (
    <div className="border border-gray-300 rounded-lg overflow-x-auto bg-gray-50">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-200 border-b border-gray-300">
            <th className="px-4 py-3 text-left font-semibold text-gray-900">Date</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-900">Category</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-900">Description</th>
            <th className="px-4 py-3 text-right font-semibold text-gray-900">Amount</th>
          </tr>
        </thead>
        <tbody>
          {displayExpenses.map((expense) => (
            <tr key={expense.id} className="border-b border-gray-200 hover:bg-gray-100">
              <td className="px-4 py-3 text-gray-900">{formatDate(expense.date)}</td>
              <td className="px-4 py-3">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(
                    expense.category
                  )}`}
                >
                  {expense.category}
                </span>
              </td>
              <td className="px-4 py-3 text-gray-700">{expense.description}</td>
              <td className="px-4 py-3 text-right font-semibold text-gray-900">
                {formatCurrency(expense.amount)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {hasMore && (
        <div className="px-4 py-3 bg-gray-100 text-center text-sm text-gray-600 border-t border-gray-300">
          ... and {expenses.length - 10} more rows
        </div>
      )}
    </div>
  );
}
