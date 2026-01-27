
import React from 'react';
import { CheckCircle2, CircleDashed } from 'lucide-react';

interface BinaryTrackerTabProps {
  title: string;
  type: string;
  days: number[];
  numDays: number;
  onToggle: (day: number) => void;
  color: 'indigo' | 'rose' | 'emerald' | 'amber';
}

const BinaryTrackerTab: React.FC<BinaryTrackerTabProps> = ({ title, days, numDays, onToggle, color }) => {
  const monthDaysArray = Array.from({ length: numDays }, (_, i) => i + 1);
  
  const colorMap = {
    rose: 'bg-rose-500 border-rose-600 text-rose-500',
    indigo: 'bg-indigo-500 border-indigo-600 text-indigo-500',
    emerald: 'bg-emerald-500 border-emerald-600 text-emerald-500',
    amber: 'bg-amber-500 border-amber-600 text-amber-500'
  };

  const lightColorMap = {
    rose: 'bg-rose-50 text-rose-700 border-rose-200',
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200'
  };

  return (
    <div className="space-y-6">
      <div className={`p-8 rounded-2xl shadow-sm border ${lightColorMap[color]} flex justify-between items-center`}>
        <div>
          <h2 className="text-2xl font-bold mb-1">{title}</h2>
          <p className="opacity-80">Track every occurrence this month by clicking the days.</p>
        </div>
        <div className="text-center">
          <div className="text-3xl font-black">{days.length}</div>
          <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">Total Hits</div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-4">
          {monthDaysArray.map(day => {
            const isSet = days.includes(day);
            return (
              <button
                key={day}
                onClick={() => onToggle(day)}
                className={`group relative flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200 ${
                  isSet 
                    ? `border-transparent ${colorMap[color].split(' ')[0]} text-white shadow-lg scale-105 z-10` 
                    : 'border-slate-100 bg-slate-50 hover:bg-white hover:border-slate-300'
                }`}
              >
                <span className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${isSet ? 'text-white/70' : 'text-slate-400'}`}>
                  Day
                </span>
                <span className="text-xl font-bold">{day}</span>
                <div className={`mt-2 ${isSet ? 'text-white' : 'text-slate-200'}`}>
                  {isSet ? <CheckCircle2 size={18} /> : <CircleDashed size={18} />}
                </div>
              </button>
            );
          })}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center gap-4">
          <div className={`p-3 rounded-lg ${lightColorMap[color]}`}>
            <span className="font-bold">7d</span>
          </div>
          <div>
            <div className="text-xs text-slate-500 uppercase font-bold">Last 7 Days</div>
            <div className="font-bold text-slate-800">{days.filter(d => d > numDays - 7).length} recorded</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center gap-4">
          <div className={`p-3 rounded-lg ${lightColorMap[color]}`}>
            <span className="font-bold">Avg</span>
          </div>
          <div>
            <div className="text-xs text-slate-500 uppercase font-bold">Monthly Average</div>
            <div className="font-bold text-slate-800">{(days.length / (numDays / 7)).toFixed(1)} per week</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center gap-4">
          <div className={`p-3 rounded-lg ${lightColorMap[color]}`}>
            <span className="font-bold">%</span>
          </div>
          <div>
            <div className="text-xs text-slate-500 uppercase font-bold">Occurrence Rate</div>
            <div className="font-bold text-slate-800">{((days.length / numDays) * 100).toFixed(0)}% of days</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BinaryTrackerTab;
