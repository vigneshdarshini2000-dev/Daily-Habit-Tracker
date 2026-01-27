
import React, { useState } from 'react';
import { TravelPackingItem } from '../types';
import { Briefcase, Plus, CheckCircle2, Circle, ListTodo } from 'lucide-react';

interface PackingTabProps {
  items: TravelPackingItem[];
  onToggle: (id: string) => void;
  onAdd: (name: string) => void;
}

const PackingTab: React.FC<PackingTabProps> = ({ items, onToggle, onAdd }) => {
  const [newItem, setNewItem] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    onAdd(newItem);
    setNewItem('');
  };

  const progress = items.length > 0 
    ? Math.round((items.filter(i => i.packed).length / items.length) * 100) 
    : 0;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-indigo-600 p-8 rounded-2xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-[-20px] top-[-20px] opacity-10 rotate-12">
          <Briefcase size={200} />
        </div>
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2">Travel Packing List</h2>
          <p className="opacity-80 mb-6 italic">"Necessary things to carry whenever you are travelling"</p>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="flex justify-between items-center mb-2 text-xs font-bold uppercase tracking-wider">
              <span>Packing Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-400 transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <form onSubmit={handleAdd} className="flex gap-2 mb-8">
          <input 
            type="text" 
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            placeholder="Add essential travel item..."
            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold p-3 rounded-xl transition-all shadow-lg shadow-indigo-100">
            <Plus size={24} />
          </button>
        </form>

        <div className="space-y-2">
          {items.length === 0 ? (
            <div className="py-20 flex flex-col items-center justify-center text-slate-300 space-y-4">
              <ListTodo size={48} strokeWidth={1} />
              <p className="font-medium">Your packing list is empty.</p>
            </div>
          ) : (
            items.map((item) => (
              <button
                key={item.id}
                onClick={() => onToggle(item.id)}
                className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                  item.packed 
                    ? 'bg-emerald-50 border-emerald-100' 
                    : 'bg-white border-slate-100 hover:border-indigo-100 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.packed ? (
                    <CheckCircle2 className="text-emerald-500" />
                  ) : (
                    <Circle className="text-slate-300" />
                  )}
                  <span className={`font-medium ${item.packed ? 'text-emerald-800 line-through' : 'text-slate-700'}`}>
                    {item.name}
                  </span>
                </div>
                {item.packed && <span className="text-[10px] font-bold text-emerald-600 uppercase">Ready</span>}
              </button>
            ))
          )}
        </div>
      </div>
      
      <div className="text-center text-xs text-slate-400">
        Always double-check medications and identification before leaving.
      </div>
    </div>
  );
};

export default PackingTab;
