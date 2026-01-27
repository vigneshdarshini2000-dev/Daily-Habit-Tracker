
import React, { useState } from 'react';
import { AppState, ExpenseRecord } from '../types';
import { Plus, Trash2, Search, Filter, DollarSign } from 'lucide-react';

interface ExpensesTabProps {
  state: AppState;
  onAdd: (expense: Omit<ExpenseRecord, 'id'>) => void;
  onDelete: (id: string) => void;
}

const ExpensesTab: React.FC<ExpensesTabProps> = ({ state, onAdd, onDelete }) => {
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('General');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc || !amount) return;
    onAdd({
      description: desc,
      amount: parseFloat(amount),
      category,
      date: Date.now()
    });
    setDesc('');
    setAmount('');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm sticky top-6">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Plus size={18} className="text-blue-500" /> Add New Expense
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Description</label>
                <input 
                  type="text" 
                  value={desc}
                  onChange={e => setDesc(e.target.value)}
                  placeholder="e.g. Grocery shopping"
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Amount ($)</label>
                <input 
                  type="number" 
                  step="0.01"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Category</label>
                <select 
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>General</option>
                  <option>Food</option>
                  <option>Health</option>
                  <option>Skills</option>
                  <option>Trip Savings</option>
                  <option>Drinks</option>
                </select>
              </div>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-blue-200">
                Record Expense
              </button>
            </form>
          </div>
        </div>

        {/* List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-50 border-b flex justify-between items-center">
              <h3 className="font-bold text-slate-800">Expense Ledger</h3>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="text" placeholder="Search..." className="pl-8 pr-3 py-1 bg-white border border-slate-200 rounded-full text-xs" />
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b text-xs font-bold text-slate-500 uppercase">
                    <th className="p-4 text-left">Date</th>
                    <th className="p-4 text-left">Description</th>
                    <th className="p-4 text-left">Category</th>
                    <th className="p-4 text-right">Amount</th>
                    <th className="p-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {state.expenses.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-12 text-center text-slate-400 italic">No expenses recorded yet.</td>
                    </tr>
                  ) : (
                    state.expenses.slice().reverse().map(expense => (
                      <tr key={expense.id} className="hover:bg-slate-50">
                        <td className="p-4 text-xs text-slate-500 font-mono">
                          {new Date(expense.date).toLocaleDateString()}
                        </td>
                        <td className="p-4 text-sm font-medium text-slate-700">{expense.description}</td>
                        <td className="p-4">
                          <span className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded uppercase">
                            {expense.category}
                          </span>
                        </td>
                        <td className="p-4 text-sm font-bold text-slate-800 text-right">
                          ${expense.amount.toFixed(2)}
                        </td>
                        <td className="p-4 text-center">
                          <button 
                            onClick={() => onDelete(expense.id)}
                            className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            {state.expenses.length > 0 && (
              <div className="p-4 bg-slate-50 border-t flex justify-between items-center">
                <span className="text-sm text-slate-500">Total Expenditure</span>
                <span className="text-lg font-bold text-slate-800 flex items-center gap-1">
                  <DollarSign size={18} className="text-emerald-500" />
                  {state.expenses.reduce((acc, e) => acc + e.amount, 0).toFixed(2)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpensesTab;
