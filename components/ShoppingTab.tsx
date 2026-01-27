
import React, { useState } from 'react';
import { ShoppingItem } from '../types';
import { ShoppingBag, Plus, CheckCircle2, Circle, Filter } from 'lucide-react';

interface ShoppingTabProps {
  items: ShoppingItem[];
  onToggle: (id: string) => void;
  onAdd: (name: string, category: ShoppingItem['category']) => void;
}

const ShoppingTab: React.FC<ShoppingTabProps> = ({ items, onToggle, onAdd }) => {
  const [newItem, setNewItem] = useState('');
  const [category, setCategory] = useState<ShoppingItem['category']>('Healthcare');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    onAdd(newItem, category);
    setNewItem('');
  };

  const categories = ['Clothes', 'Healthcare', 'Food'] as const;

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
          <ShoppingBag className="text-amber-500" /> Necessary Items To Buy
        </h2>
        
        <form onSubmit={handleAdd} className="flex flex-col md:flex-row gap-4 mb-10">
          <input 
            type="text" 
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            placeholder="What do you need to buy?"
            className="flex-1 px-4 py-3 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <select 
            value={category}
            onChange={(e) => setCategory(e.target.value as ShoppingItem['category'])}
            className="px-4 py-3 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <button className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-3 rounded-xl transition-all shadow-lg shadow-amber-100 flex items-center justify-center gap-2">
            <Plus size={18} /> Add Item
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <div key={cat} className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest">{cat}</h3>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">
                  {items.filter(i => i.category === cat && !i.purchased).length} LEFT
                </span>
              </div>
              <div className="space-y-2">
                {items.filter(i => i.category === cat).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onToggle(item.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all ${
                      item.purchased 
                        ? 'bg-slate-50 border-transparent opacity-60' 
                        : 'bg-white border-slate-100 hover:border-amber-200'
                    }`}
                  >
                    {item.purchased ? (
                      <CheckCircle2 size={18} className="text-emerald-500" />
                    ) : (
                      <Circle size={18} className="text-slate-300" />
                    )}
                    <span className={`text-sm ${item.purchased ? 'line-through text-slate-400' : 'text-slate-700 font-medium'}`}>
                      {item.name}
                    </span>
                  </button>
                ))}
                {items.filter(i => i.category === cat).length === 0 && (
                  <p className="text-xs text-slate-400 italic py-4 text-center">No items listed.</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShoppingTab;
