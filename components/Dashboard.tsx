
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import { AppState, DailyHabitRecord, SkillProgress } from '../types';
import { HABIT_LABELS, MONTH_NAMES, getDaysInMonth } from '../constants';
import { TrendingUp, Activity, Target, Wallet } from 'lucide-react';

interface DashboardProps {
  state: AppState;
  selectedMonth: number;
}

const Dashboard: React.FC<DashboardProps> = ({ state, selectedMonth }) => {
  const currentMonthData = state.monthly[selectedMonth];
  const numDays = getDaysInMonth(selectedMonth, state.year);
  
  // Stats for the selected month
  const habitsDone = (Object.values(currentMonthData.habits) as DailyHabitRecord[]).reduce((acc: number, day: DailyHabitRecord) => {
    return acc + Object.values(day).filter(Boolean).length;
  }, 0);
  const totalPossibleHabits = numDays * 8;
  const habitCompletionRate = Math.round((habitsDone / totalPossibleHabits) * 100) || 0;

  // Filter expenses by selected month
  const monthExpenses = state.expenses.filter(e => {
    const d = new Date(e.date);
    return d.getMonth() === selectedMonth && d.getFullYear() === state.year;
  });
  const totalExpense = monthExpenses.reduce((acc, e) => acc + e.amount, 0);

  // Chart data for Habit Performance in active month
  const habitsData = Object.keys(HABIT_LABELS).map(key => {
    const count = (Object.values(currentMonthData.habits) as DailyHabitRecord[]).filter(day => day[key]).length;
    return { name: HABIT_LABELS[key], value: count };
  });

  // Daily Spending data for the selected month
  const dailyExpenseData = Array.from({ length: numDays }, (_, i) => i + 1).map(day => {
    const dayAmount = monthExpenses
      .filter(e => new Date(e.date).getDate() === day)
      .reduce((acc, e) => acc + e.amount, 0);
    return { day, amount: dayAmount };
  });

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#475569'];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white p-4 rounded-xl border border-blue-100 flex items-center justify-between shadow-sm">
        <h2 className="text-lg font-bold text-slate-800">
          Showing stats for {MONTH_NAMES[selectedMonth]} {state.year}
        </h2>
        <div className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
          Full Year 2026 Tracking Enabled
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={<TrendingUp className="text-blue-500" />} 
          label="Month Habit Score" 
          value={`${habitCompletionRate}%`} 
          subtext={`Progress for ${MONTH_NAMES[selectedMonth]}`}
        />
        <StatCard 
          icon={<Activity className="text-rose-500" />} 
          label="Alcohol Days" 
          value={currentMonthData.alcoholDays.length.toString()} 
          subtext="Specific to this month"
        />
        <StatCard 
          icon={<Target className="text-purple-500" />} 
          label="Skill Progress" 
          value={((Object.values(currentMonthData.skills) as SkillProgress[]).reduce((acc: number, s: SkillProgress) => acc + (s.toolHour ? 1 : 0) + (s.aiRoadmapHour ? 1 : 0), 0)).toString()} 
          subtext="Focus hours this month"
        />
        <StatCard 
          icon={<Wallet className="text-amber-500" />} 
          label="Monthly Spend" 
          value={`$${totalExpense.toFixed(2)}`} 
          subtext="Expenses recorded"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Habit Performance Breakdown</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={habitsData} layout="vertical" margin={{ left: 40, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" width={100} fontSize={10} stroke="#64748b" />
                <Tooltip 
                  cursor={{ fill: 'rgba(241, 245, 249, 0.4)' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Spending Pattern</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyExpenseData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" fontSize={10} stroke="#64748b" />
                <YAxis fontSize={10} stroke="#64748b" />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="amount" stroke="#f59e0b" strokeWidth={3} dot={{ fill: '#f59e0b' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Habit Consistency (Pie)</h3>
          <div className="h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={habitsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {habitsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Focus Comparison</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg">
              <span className="text-indigo-900 font-medium">Alcohol Free Days</span>
              <span className="text-indigo-900 font-bold">{numDays - currentMonthData.alcoholDays.length} / {numDays}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg">
              <span className="text-emerald-900 font-medium">Gym Sessions</span>
              <span className="text-emerald-900 font-bold">{(Object.values(currentMonthData.habits) as DailyHabitRecord[]).filter(d => d.gym).length}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-amber-50 rounded-lg">
              <span className="text-amber-900 font-medium">Mat Sessions</span>
              <span className="text-amber-900 font-bold">{currentMonthData.matDays.length}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
              <span className="text-blue-900 font-medium">Total Spending ($)</span>
              <span className="text-blue-900 font-bold">{totalExpense.toFixed(0)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, subtext }: { icon: React.ReactNode, label: string, value: string, subtext: string }) => (
  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center gap-3 mb-3">
      <div className="p-2 bg-slate-50 rounded-lg">{icon}</div>
      <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{label}</span>
    </div>
    <div className="text-2xl font-bold text-slate-800 mb-1">{value}</div>
    <div className="text-xs text-slate-400">{subtext}</div>
  </div>
);

export default Dashboard;
