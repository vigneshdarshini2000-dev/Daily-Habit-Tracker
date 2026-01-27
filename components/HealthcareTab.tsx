
import React from 'react';
import { DailyHabitRecord } from '../types';
import { HABIT_LABELS } from '../constants';
import { Check, X } from 'lucide-react';

interface HealthcareTabProps {
  habits: Record<number, DailyHabitRecord>;
  numDays: number;
  onToggle: (day: number, habit: string) => void;
}

const HealthcareTab: React.FC<HealthcareTabProps> = ({ habits, numDays, onToggle }) => {
  const days = Array.from({ length: numDays }, (_, i) => i + 1);
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-4 border-b bg-slate-50 flex justify-between items-center">
        <h2 className="font-bold text-slate-800">Healthcare Daily Habits</h2>
        <div className="text-xs text-slate-500 italic">Click cells to toggle achievement</div>
      </div>
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="sticky left-0 bg-slate-100 p-3 text-left text-xs font-bold text-slate-600 border-r border-b z-10 w-40">Day</th>
              {Object.entries(HABIT_LABELS).map(([key, label]) => (
                <th key={key} className="p-3 text-xs font-bold text-slate-600 border-b min-w-[100px] bg-slate-50 text-center">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((day) => (
              <tr key={day} className="hover:bg-slate-50 transition-colors">
                <td className="sticky left-0 bg-white p-2 text-sm font-medium text-slate-700 border-r border-b z-10 text-center font-mono">
                  Day {day.toString().padStart(2, '0')}
                </td>
                {Object.keys(HABIT_LABELS).map((habit) => {
                  const isDone = habits[day]?.[habit];
                  return (
                    <td 
                      key={habit} 
                      className="p-1 border-b text-center cursor-pointer"
                      onClick={() => onToggle(day, habit)}
                    >
                      <div className={`mx-auto w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                        isDone 
                          ? 'bg-emerald-100 text-emerald-600 border border-emerald-200' 
                          : 'bg-slate-50 text-slate-300 border border-slate-100 hover:border-slate-300'
                      }`}>
                        {isDone ? <Check size={16} strokeWidth={3} /> : <X size={12} className="opacity-20" />}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HealthcareTab;
