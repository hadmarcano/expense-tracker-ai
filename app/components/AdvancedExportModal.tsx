'use client';

import { useState, useMemo } from 'react';
import { Expense, ExpenseCategory } from '@/app/types/expense';
import { X, Download, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { exportAsCSV, exportAsJSON, exportAsPDF } from '@/app/lib/exportFormats';
import DataPreviewTable from './DataPreviewTable';

const CATEGORIES: ExpenseCategory[] = [
  'Food',
  'Transportation',
  'Entertainment',
  'Shopping',
  'Bills',
  'Other',
];

type ExportFormat = 'csv' | 'json' | 'pdf';

interface AdvancedExportModalProps {
  expenses: Expense[];
  isOpen: boolean;
  onClose: () => void;
}

export default function AdvancedExportModal({
  expenses,
  isOpen,
  onClose,
}: AdvancedExportModalProps) {
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>('csv');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<ExpenseCategory[]>([]);
  const [customFilename, setCustomFilename] = useState('expenses');
  const [showPreview, setShowPreview] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const filteredExpenses = useMemo(() => {
    let filtered = expenses;

    if (startDate) {
      filtered = filtered.filter((e) => new Date(e.date) >= new Date(startDate));
    }

    if (endDate) {
      filtered = filtered.filter((e) => new Date(e.date) <= new Date(endDate));
    }

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((e) => selectedCategories.includes(e.category));
    }

    return filtered;
  }, [expenses, startDate, endDate, selectedCategories]);

  const handleCategoryToggle = (category: ExpenseCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const handleSelectAllCategories = () => {
    if (selectedCategories.length === CATEGORIES.length) {
      setSelectedCategories([]);
    } else {
      setSelectedCategories([...CATEGORIES]);
    }
  };

  const handleClearFilters = () => {
    setStartDate('');
    setEndDate('');
    setSelectedCategories([]);
  };

  const handleExport = async () => {
    if (filteredExpenses.length === 0) {
      toast.error('No expenses to export with current filters');
      return;
    }

    setIsExporting(true);
    try {
      const filename = customFilename || 'expenses';

      switch (selectedFormat) {
        case 'csv':
          exportAsCSV(filteredExpenses, filename);
          break;
        case 'json':
          exportAsJSON(filteredExpenses, filename);
          break;
        case 'pdf':
          await exportAsPDF(filteredExpenses, filename);
          break;
      }

      toast.success(
        `Exported ${filteredExpenses.length} expense(s) as ${selectedFormat.toUpperCase()}`
      );
      onClose();
    } catch (error) {
      toast.error('Failed to export data');
      console.error('Export error:', error);
    } finally {
      setIsExporting(false);
    }
  };

  if (!isOpen) return null;

  const hasActiveFilters = startDate || endDate || selectedCategories.length > 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200 sticky top-0 bg-white">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Advanced Export</h2>
            <p className="text-sm text-gray-600 mt-1">
              Export {filteredExpenses.length} of {expenses.length} expenses
            </p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Format Selection */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Export Format</h3>
            <div className="grid grid-cols-3 gap-3">
              {(['csv', 'json', 'pdf'] as const).map((format) => (
                <button
                  key={format}
                  onClick={() => setSelectedFormat(format)}
                  className={`p-3 rounded-lg border-2 font-medium transition-all ${
                    selectedFormat === format
                      ? 'border-blue-600 bg-blue-50 text-blue-900'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                  }`}
                >
                  {format.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Filters Section */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
              {hasActiveFilters && (
                <button
                  onClick={handleClearFilters}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Clear Filters
                </button>
              )}
            </div>

            {/* Date Range */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Category Selection */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="block text-sm font-medium text-gray-700">
                  Categories
                </label>
                <button
                  onClick={handleSelectAllCategories}
                  className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                >
                  {selectedCategories.length === CATEGORIES.length ? 'Deselect All' : 'Select All'}
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {CATEGORIES.map((category) => (
                  <label
                    key={category}
                    className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.length === 0 || selectedCategories.includes(category)}
                      onChange={() => handleCategoryToggle(category)}
                      className="rounded"
                    />
                    <span className="text-sm text-gray-700">{category}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Filename Configuration */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Filename</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Custom Filename (without extension)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customFilename}
                  onChange={(e) => setCustomFilename(e.target.value)}
                  placeholder="expenses"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="px-3 py-2 bg-gray-100 rounded-lg text-sm text-gray-600 whitespace-nowrap">
                  .{selectedFormat}
                </div>
              </div>
            </div>
          </div>

          {/* Export Summary */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2">Export Summary</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-blue-700">Total Records</p>
                <p className="text-2xl font-bold text-blue-900">{filteredExpenses.length}</p>
              </div>
              <div>
                <p className="text-blue-700">Total Amount</p>
                <p className="text-2xl font-bold text-blue-900">
                  ${filteredExpenses.reduce((sum, e) => sum + e.amount, 0).toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          {/* Data Preview */}
          <div className="border-t border-gray-200 pt-6">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-4"
            >
              {showPreview ? (
                <>
                  <EyeOff size={18} />
                  Hide Preview
                </>
              ) : (
                <>
                  <Eye size={18} />
                  Show Preview ({filteredExpenses.length} rows)
                </>
              )}
            </button>

            {showPreview && filteredExpenses.length > 0 && (
              <DataPreviewTable expenses={filteredExpenses} />
            )}
          </div>

          {/* Action Buttons */}
          <div className="border-t border-gray-200 pt-6 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleExport}
              disabled={isExporting || filteredExpenses.length === 0}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors"
            >
              {isExporting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Exporting...
                </>
              ) : (
                <>
                  <Download size={18} />
                  Export {filteredExpenses.length} Records
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
