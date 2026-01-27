
import React, { useState } from 'react';
import { AppState } from '../types';
import { WEEK_DAYS } from '../constants';
import { Dumbbell, Save, Clock, Info } from 'lucide-react';

interface ExerciseTabProps {
  state: AppState;
  onUpdate: (day: string, routine: string) => void;
}

const ExerciseTab: React.FC<ExerciseTabProps> = ({ state, onUpdate }) => {
  const [editingDay, setEditingDay] = useState<string | null>(null);
  const [tempRoutine, setTempRoutine] = useState('');

  const handleEdit = (day: string) => {
    setEditingDay(day);
    setTempRoutine(state.exerciseLog[day] || '');
  };

  const handleSave = () => {
    if (editingDay) {
      onUpdate(editingDay, tempRoutine);
      setEditingDay(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Gym & Exercise Routine</h2>
          <p className="text-slate-500">1 hour daily minimum target</p>
        </div>
        <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-lg font-bold flex items-center gap-2">
          <Clock size={18} />
          Active Program
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {WEEK_DAYS.map((day) => (
          <div 
            key={day} 
            className={`bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm transition-all ${
              editingDay === day ? 'ring-2 ring-blue-500' : ''
            }`}
          >
            <div className="px-5 py-3 bg-slate-50 border-b flex justify-between items-center">
              <span className="font-bold text-slate-700">{day}</span>
              <Dumbbell size={16} className="text-slate-400" />
            </div>
            <div className="p-5">
              {editingDay === day ? (
                <div className="space-y-3">
                  <textarea
                    value={tempRoutine}
                    onChange={(e) => setTempRoutine(e.target.value)}
                    className="w-full p-3 bg-slate-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm h-24"
                    placeholder="Enter routine details..."
                  />
                  <button 
                    onClick={handleSave}
                    className="w-full bg-blue-600 text-white font-bold py-2 rounded-lg text-sm flex items-center justify-center gap-2"
                  >
                    <Save size={14} /> Save Routine
                  </button>
                </div>
              ) : (
                <div 
                  onClick={() => handleEdit(day)}
                  className="group cursor-pointer min-h-[100px]"
                >
                  <p className="text-sm text-slate-600 whitespace-pre-line leading-relaxed">
                    {state.exerciseLog[day] || 'No routine specified. Click to add.'}
                  </p>
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 text-[10px] font-bold text-blue-500 uppercase">
                    Click to update
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-100 p-6 rounded-xl flex gap-4">
        <Info className="text-blue-500 shrink-0" size={24} />
        <div>
          <h4 className="font-bold text-blue-900 mb-1">Training Principle</h4>
          <p className="text-sm text-blue-800 leading-relaxed">
            Ensure you follow a consistent split. Monday through Saturday is dedicated training, targeting different muscle groups each day. Sunday is reserved for active recovery or complete rest to prevent burnout and injury.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExerciseTab;
