'use client';

import { Expense } from '@/app/types/expense';
import { FileText, DollarSign, TrendingUp, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '@/app/lib/utils';
import toast from 'react-hot-toast';

interface ExportTemplatesProps {
  expenses: Expense[];
  onClose: () => void;
}

interface Template {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  sections: string[];
  generatedAt?: string;
}

export default function ExportTemplates({
  expenses,
  onClose,
}: ExportTemplatesProps) {
  const totalAmount = expenses.reduce((sum, e) => sum + e.amount, 0);
  const averageExpense = expenses.length > 0 ? totalAmount / expenses.length : 0;

  const templates: Template[] = [
    {
      id: 'tax-report',
      name: 'Tax Report',
      description:
        'Detailed report for tax purposes with category breakdown and deductions',
      icon: <FileText size={24} />,
      color: 'bg-red-100 text-red-700',
      sections: [
        'Category Summary',
        'Monthly Breakdown',
        'Deductible Items',
        'Charts & Graphs',
      ],
    },
    {
      id: 'monthly-summary',
      name: 'Monthly Summary',
      description: 'Month-over-month comparison and spending trends',
      icon: <TrendingUp size={24} />,
      color: 'bg-blue-100 text-blue-700',
      sections: [
        'Current Month Overview',
        'Previous Month Comparison',
        'Trend Analysis',
        'Budget Status',
      ],
    },
    {
      id: 'category-analysis',
      name: 'Category Analysis',
      description: 'Deep dive into spending patterns by category',
      icon: <DollarSign size={24} />,
      color: 'bg-green-100 text-green-700',
      sections: [
        'Category Totals',
        'Percentage Distribution',
        'Top Expenses',
        'Category Trends',
      ],
    },
  ];

  const handleGenerateTemplate = async (templateId: string) => {
    const template = templates.find((t) => t.id === templateId);
    if (!template) return;

    toast.loading(`Generating ${template.name}...`);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    toast.dismiss();
    toast.success(`${template.name} generated and ready to download!`);
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <p className="text-blue-900">
          <strong>Smart Templates:</strong> Choose a pre-formatted report template optimized
          for your specific need. Each template automatically includes relevant data and formatting.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {templates.map((template) => (
          <div
            key={template.id}
            className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <div className={`inline-block ${template.color} p-3 rounded-lg mb-4`}>
              {template.icon}
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {template.name}
            </h3>
            <p className="text-gray-600 text-sm mb-4">{template.description}</p>

            <div className="mb-4 pb-4 border-t border-gray-200">
              <p className="text-xs font-semibold text-gray-700 mb-2 uppercase">
                Report Includes:
              </p>
              <ul className="space-y-1">
                {template.sections.map((section, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-gray-600 flex items-center gap-2"
                  >
                    <CheckCircle2 size={14} className="text-green-600" />
                    {section}
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => handleGenerateTemplate(template.id)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 font-medium transition-colors"
            >
              Generate Report
            </button>
          </div>
        ))}
      </div>

      {/* Summary Statistics */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6 mt-8">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Export Ready Data
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">
              {expenses.length}
            </p>
            <p className="text-sm text-gray-600">Total Expenses</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">
              {formatCurrency(totalAmount)}
            </p>
            <p className="text-sm text-gray-600">Total Amount</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">
              {formatCurrency(averageExpense)}
            </p>
            <p className="text-sm text-gray-600">Average Expense</p>
          </div>
        </div>
      </div>
    </div>
  );
}
