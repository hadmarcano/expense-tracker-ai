'use client';

import { useState, useEffect } from 'react';
import { Expense, ExpenseCategory } from '@/app/types/expense';
import { getExpenses, saveExpenses, deleteExpense, updateExpense } from '@/app/lib/storage';
import { filterExpensesByDateRange, formatDate } from '@/app/lib/utils';
import ExpenseForm from '@/app/components/ExpenseForm';
import ExpenseList from '@/app/components/ExpenseList';
import SummaryCards from '@/app/components/SummaryCards';
import Charts from '@/app/components/Charts';
import Filters from '@/app/components/Filters';
import CloudExportHub from '@/app/components/CloudExportHub';
import { Wallet, Menu, X, Cloud } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ExpenseCategory | 'All'>('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [cloudExportOpen, setCloudExportOpen] = useState(false);

  useEffect(() => {
    const loadedExpenses = getExpenses();
    setExpenses(loadedExpenses);
  }, []);

  const handleAddExpense = (expense: Expense) => {
    const updated = [...expenses, expense];
    setExpenses(updated);
    saveExpenses(updated);
    setShowForm(false);
  };

  const handleUpdateExpense = (expense: Expense) => {
    const updated = updateExpense(expense.id, expense);
    setExpenses(updated);
    setIsEditing(false);
    setEditingExpense(null);
  };

  const handleDeleteExpense = (id: string) => {
    const updated = deleteExpense(id);
    setExpenses(updated);
  };

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingExpense(null);
    setShowForm(false);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setStartDate('');
    setEndDate('');
  };

  let filteredExpenses = expenses;

  if (searchTerm) {
    filteredExpenses = filteredExpenses.filter((e) =>
      e.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  if (selectedCategory !== 'All') {
    filteredExpenses = filteredExpenses.filter((e) => e.category === selectedCategory);
  }

  if (startDate && endDate) {
    filteredExpenses = filterExpensesByDateRange(filteredExpenses, startDate, endDate);
  }

  const chartExpenses = filteredExpenses.length > 0 ? filteredExpenses : expenses;

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Header for mobile */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-white border-b border-gray-200 p-4 z-30 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Wallet className="text-blue-600" size={28} />
          <h1 className="text-xl font-bold text-gray-900">Expense Tracker</h1>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar for Actions */}
      <div
        className={`fixed md:static inset-y-0 left-0 w-64 bg-white border-r border-gray-200 p-6 z-20 transform transition-transform md:transform-none overflow-y-auto pt-20 md:pt-6 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="hidden md:flex items-center gap-2 mb-8">
          <Wallet className="text-blue-600" size={32} />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Expense</h1>
            <p className="text-sm text-gray-600">Tracker</p>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => {
              setShowForm(true);
              setIsEditing(false);
              setEditingExpense(null);
              setSidebarOpen(false);
            }}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-3 font-medium transition-colors"
          >
            + Add Expense
          </button>

          {expenses.length > 0 && (
            <button
              onClick={() => {
                setCloudExportOpen(true);
                setSidebarOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg px-4 py-3 font-medium transition-colors"
            >
              <Cloud size={18} />
              Cloud Export Hub
            </button>
          )}

          {expenses.length > 0 && (
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to clear all expenses? This cannot be undone.')) {
                  setExpenses([]);
                  const { clearAllExpenses } = require('@/app/lib/storage');
                  clearAllExpenses();
                  toast.success('All expenses cleared');
                }
              }}
              className="w-full bg-red-600 hover:bg-red-700 text-white rounded-lg px-4 py-3 font-medium transition-colors"
            >
              Clear All
            </button>
          )}
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-gray-700">
            <strong>Total Expenses:</strong> {expenses.length}
          </p>
          <p className="text-sm text-gray-700 mt-2">
            All your data is stored locally in your browser.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto md:ml-0 mt-20 md:mt-0">
        <div className="max-w-6xl mx-auto p-4 md:p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h2>
            <p className="text-gray-600">Manage and track your expenses</p>
          </div>

          {expenses.length > 0 && (
            <>
              <SummaryCards expenses={expenses} />

              <Filters
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                startDate={startDate}
                endDate={endDate}
                onStartDateChange={setStartDate}
                onEndDateChange={setEndDate}
                onReset={handleResetFilters}
              />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Expenses</h3>
                    <ExpenseList
                      expenses={filteredExpenses}
                      onDelete={handleDeleteExpense}
                      onEdit={handleEdit}
                      searchTerm={searchTerm}
                    />
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Stats</h3>
                  <div className="space-y-4">
                    {filteredExpenses.length > 0 && (
                      <>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-600">Filtered Results</p>
                          <p className="text-2xl font-bold text-gray-900">
                            {filteredExpenses.length}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">expenses</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-600">Filtered Total</p>
                          <p className="text-2xl font-bold text-gray-900">
                            $
                            {filteredExpenses
                              .reduce((sum, e) => sum + e.amount, 0)
                              .toFixed(2)}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {chartExpenses.length > 0 && <Charts expenses={chartExpenses} />}
            </>
          )}

          {expenses.length === 0 && (
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <Wallet size={48} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No expenses yet
              </h3>
              <p className="text-gray-600 mb-6">
                Start tracking your expenses by adding your first one.
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 py-3 font-medium"
              >
                Add Your First Expense
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Forms */}
      {showForm && (
        isEditing && editingExpense ? (
          <ExpenseForm
            onAdd={handleAddExpense}
            onUpdate={handleUpdateExpense}
            initialExpense={editingExpense}
            isEditing={true}
            onCancel={handleCancelEdit}
          />
        ) : (
          <ExpenseForm
            onAdd={handleAddExpense}
            onCancel={() => setShowForm(false)}
          />
        )
      )}

      {/* Cloud Export Hub */}
      <CloudExportHub
        expenses={expenses}
        isOpen={cloudExportOpen}
        onClose={() => setCloudExportOpen(false)}
      />
    </div>
  );
}
