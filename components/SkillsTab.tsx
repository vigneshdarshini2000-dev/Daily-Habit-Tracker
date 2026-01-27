
import React from 'react';
import { SkillProgress } from '../types';
import { BookOpen, Cpu, Target } from 'lucide-react';

interface SkillsTabProps {
  skills: Record<number, SkillProgress>;
  numDays: number;
  onToggle: (day: number, skillType: 'toolHour' | 'aiRoadmapHour') => void;
}

const SkillsTab: React.FC<SkillsTabProps> = ({ skills, numDays, onToggle }) => {
  const days = Array.from({ length: numDays }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-600 text-white p-6 rounded-xl shadow-lg flex items-center gap-4">
          <div className="p-3 bg-white/20 rounded-lg">
            <Cpu size={24} />
          </div>
          <div>
            <h3 className="font-bold">AI Engineer Roadmap</h3>
            <p className="text-blue-100 text-sm">1 hour dedicated daily focus</p>
          </div>
        </div>
        <div className="bg-indigo-600 text-white p-6 rounded-xl shadow-lg flex items-center gap-4">
          <div className="p-3 bg-white/20 rounded-lg">
            <BookOpen size={24} />
          </div>
          <div>
            <h3 className="font-bold">New Tools & Links</h3>
            <p className="text-indigo-100 text-sm">Expand your technical stack</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 bg-slate-50 border-b flex items-center gap-2">
          <Target className="text-blue-500" size={20} />
          <h2 className="font-bold text-slate-800">Skills Progression Sheet</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="p-4 text-left text-xs font-bold text-slate-500 border-b w-24">Date</th>
                <th className="p-4 text-center text-xs font-bold text-slate-500 border-b">1hr New Tools</th>
                <th className="p-4 text-center text-xs font-bold text-slate-500 border-b">1hr AI Roadmap</th>
                <th className="p-4 text-left text-xs font-bold text-slate-500 border-b">Weekend Focus</th>
              </tr>
            </thead>
            <tbody>
              {days.map(day => {
                const isWeekend = day % 7 === 6 || day % 7 === 0;
                return (
                  <tr key={day} className="border-b hover:bg-slate-50 group">
                    <td className="p-4 text-sm font-mono text-slate-600">Day {day}</td>
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => onToggle(day, 'toolHour')}
                        className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 flex items-center mx-auto ${
                          skills[day]?.toolHour ? 'bg-emerald-500 justify-end' : 'bg-slate-200 justify-start'
                        }`}
                      >
                        <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                      </button>
                    </td>
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => onToggle(day, 'aiRoadmapHour')}
                        className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 flex items-center mx-auto ${
                          skills[day]?.aiRoadmapHour ? 'bg-blue-500 justify-end' : 'bg-slate-200 justify-start'
                        }`}
                      >
                        <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                      </button>
                    </td>
                    <td className="p-4">
                      {isWeekend ? (
                        <div className="flex gap-2">
                          <span className="px-2 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold rounded uppercase">Active</span>
                          <span className="text-xs text-slate-500">Boxing, Swimming, or Driving</span>
                        </div>
                      ) : (
                        <span className="text-slate-300 text-xs italic">-</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SkillsTab;
