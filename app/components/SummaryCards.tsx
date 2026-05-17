'use client';

import { Expense } from '@/app/types/expense';
import { formatCurrency, getTotalSpending, getMonthlySpending, getSpendingByCategory } from '@/app/lib/utils';
import { TrendingUp, Calendar, Tag } from 'lucide-react';
import { formatMonthYear } from '@/app/lib/utils';

interface SummaryCardsProps {
  expenses: Expense[];
}

export default function SummaryCards({ expenses }: SummaryCardsProps) {
  const totalSpending = getTotalSpending(expenses);
  const monthlySpending = getMonthlySpending(expenses);
  const spendingByCategory = getSpendingByCategory(expenses);

  const topCategory = Object.entries(spendingByCategory).sort(([, a], [, b]) => b - a)[0];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md p-6 text-white">
        <div className="flex items-center justify-between mb-2">
          <p className="text-blue-100 text-sm font-medium">Total Spending</p>
          <TrendingUp size={20} className="text-blue-100" />
        </div>
        <p className="text-3xl font-bold">{formatCurrency(totalSpending)}</p>
        <p className="text-blue-100 text-xs mt-2">All time</p>
      </div>

      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-md p-6 text-white">
        <div className="flex items-center justify-between mb-2">
          <p className="text-green-100 text-sm font-medium">This Month</p>
          <Calendar size={20} className="text-green-100" />
        </div>
        <p className="text-3xl font-bold">{formatCurrency(monthlySpending)}</p>
        <p className="text-green-100 text-xs mt-2">{formatMonthYear(new Date())}</p>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-md p-6 text-white">
        <div className="flex items-center justify-between mb-2">
          <p className="text-purple-100 text-sm font-medium">Top Category</p>
          <Tag size={20} className="text-purple-100" />
        </div>
        <p className="text-3xl font-bold">{topCategory ? topCategory[0] : 'N/A'}</p>
        <p className="text-purple-100 text-xs mt-2">
          {topCategory ? formatCurrency(topCategory[1]) : 'No data'}
        </p>
      </div>
    </div>
  );
}
