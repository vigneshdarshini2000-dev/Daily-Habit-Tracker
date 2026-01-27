
import React, { useState, useEffect, useRef } from 'react';
import { AppState, ExpenseRecord, Trip, ShoppingItem, TravelPackingItem, MonthData } from './types';
import { TABS, MONTH_NAMES, getDaysInMonth, DEFAULT_TRIPS, HABIT_LABELS } from './constants';
import { Download, Upload, Trash2, FileSpreadsheet } from 'lucide-react';
import Dashboard from './components/Dashboard';
import HealthcareTab from './components/HealthcareTab';
import SkillsTab from './components/SkillsTab';
import TripsTab from './components/TripsTab';
import ExpensesTab from './components/ExpensesTab';
import BinaryTrackerTab from './components/BinaryTrackerTab';
import ExerciseTab from './components/ExerciseTab';
import ShoppingTab from './components/ShoppingTab';
import PackingTab from './components/PackingTab';
import * as XLSX from 'xlsx';

const STORAGE_KEY = 'LIFE_TRACKER_DATA_2026_V1';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    
    const monthly: Record<number, MonthData> = {};
    for (let i = 0; i < 12; i++) {
      monthly[i] = {
        habits: {},
        skills: {},
        alcoholDays: [],
        matDays: [],
      };
    }

    return {
      year: 2026,
      monthly,
      expenses: [],
      trips: DEFAULT_TRIPS as Trip[],
      shoppingList: [],
      packingList: [],
      exerciseLog: {
        'Monday': 'Chest',
        'Tuesday': 'Back',
        'Wednesday': 'Legs',
        'Thursday': 'Shoulders',
        'Friday': 'Arms',
        'Saturday': 'Cardio/Full Body',
        'Sunday': 'Rest'
      }
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const currentMonthData = state.monthly[selectedMonth];
  const numDays = getDaysInMonth(selectedMonth, state.year);

  // Excel Generation Logic
  const downloadExcel = () => {
    const wb = XLSX.utils.book_new();

    // 1. Healthcare Sheet
    const healthcareRows = Array.from({ length: numDays }, (_, i) => {
      const day = i + 1;
      const dayData: any = { Day: `Day ${day}` };
      Object.entries(HABIT_LABELS).forEach(([key, label]) => {
        dayData[label] = currentMonthData.habits[day]?.[key] ? 'DONE' : '-';
      });
      return dayData;
    });
    const wsHealthcare = XLSX.utils.json_to_sheet(healthcareRows);
    XLSX.utils.book_append_sheet(wb, wsHealthcare, "Healthcare");

    // 2. Skills Sheet
    const skillRows = Array.from({ length: numDays }, (_, i) => {
      const day = i + 1;
      return {
        Day: `Day ${day}`,
        'New Tools Hour': currentMonthData.skills[day]?.toolHour ? 'YES' : 'NO',
        'AI Roadmap Hour': currentMonthData.skills[day]?.aiRoadmapHour ? 'YES' : 'NO',
        'Weekend Activities': (day % 7 === 6 || day % 7 === 0) ? 'Weekend Focus' : '-'
      };
    });
    const wsSkills = XLSX.utils.json_to_sheet(skillRows);
    XLSX.utils.book_append_sheet(wb, wsSkills, "Skills");

    // 3. Trip Sheet
    const tripRows = state.trips.map(t => ({
      'Trip Name': t.name,
      'Target Year': t.year,
      'Status': t.status
    }));
    const wsTrips = XLSX.utils.json_to_sheet(tripRows);
    XLSX.utils.book_append_sheet(wb, wsTrips, "Trips 2026");

    // 4. Expenses Sheet
    const expenseRows = state.expenses.map(e => ({
      Date: new Date(e.date).toLocaleDateString(),
      Description: e.description,
      Category: e.category,
      Amount: e.amount
    }));
    const wsExpenses = XLSX.utils.json_to_sheet(expenseRows);
    XLSX.utils.book_append_sheet(wb, wsExpenses, "Expenses");

    // 5. Alcohol & Mat Sheets
    const drinksRows = Array.from({ length: numDays }, (_, i) => ({
      Day: i + 1,
      'Alcohol Drank': currentMonthData.alcoholDays.includes(i + 1) ? 'YES' : 'NO'
    }));
    const wsDrinks = XLSX.utils.json_to_sheet(drinksRows);
    XLSX.utils.book_append_sheet(wb, wsDrinks, "Drinks Log");

    const matRows = Array.from({ length: numDays }, (_, i) => ({
      Day: i + 1,
      'Mat Session': currentMonthData.matDays.includes(i + 1) ? 'YES' : 'NO'
    }));
    const wsMat = XLSX.utils.json_to_sheet(matRows);
    XLSX.utils.book_append_sheet(wb, wsMat, "Mat Log");

    // 6. Shopping & Packing Sheets
    const shoppingRows = state.shoppingList.map(s => ({
      Item: s.name,
      Category: s.category,
      Status: s.purchased ? 'Purchased' : 'Pending'
    }));
    const wsShopping = XLSX.utils.json_to_sheet(shoppingRows);
    XLSX.utils.book_append_sheet(wb, wsShopping, "Shopping List");

    const packingRows = state.packingList.map(p => ({
      Item: p.name,
      Status: p.packed ? 'Packed' : 'Missing'
    }));
    const wsPacking = XLSX.utils.json_to_sheet(packingRows);
    XLSX.utils.book_append_sheet(wb, wsPacking, "Packing List");

    // 7. Exercise Sheet
    const exerciseRows = Object.entries(state.exerciseLog).map(([day, routine]) => ({
      Day: day,
      Routine: routine
    }));
    const wsExercise = XLSX.utils.json_to_sheet(exerciseRows);
    XLSX.utils.book_append_sheet(wb, wsExercise, "Exercise Routine");

    // Save File
    XLSX.writeFile(wb, `LifeTracker_2026_${MONTH_NAMES[selectedMonth]}.xlsx`);
  };

  const exportData = () => {
    const dataStr = JSON.stringify(state, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `LifeTracker_Backup_2026_${MONTH_NAMES[selectedMonth]}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    const files = event.target.files;
    if (!files || files.length === 0) return;

    fileReader.onload = (e) => {
      try {
        const content = e.target?.result;
        if (typeof content === 'string') {
          const parsedData = JSON.parse(content);
          if (parsedData.year === 2026 && parsedData.monthly) {
            setState(parsedData);
            alert("Data imported successfully!");
          } else {
            alert("Invalid backup file format.");
          }
        }
      } catch (err) {
        alert("Failed to parse JSON file.");
      }
    };
    fileReader.readAsText(files[0]);
  };

  const resetData = () => {
    if (window.confirm("Are you sure you want to reset ALL data for 2026? This cannot be undone.")) {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    }
  };

  const updateMonthlyData = (updater: (prev: MonthData) => MonthData) => {
    setState(prev => ({
      ...prev,
      monthly: {
        ...prev.monthly,
        [selectedMonth]: updater(prev.monthly[selectedMonth])
      }
    }));
  };

  const toggleHabit = (day: number, habit: string) => {
    updateMonthlyData(prev => ({
      ...prev,
      habits: {
        ...prev.habits,
        [day]: {
          ...(prev.habits[day] || {}),
          [habit]: !(prev.habits[day]?.[habit])
        }
      }
    }));
  };

  const toggleSkill = (day: number, skillType: 'toolHour' | 'aiRoadmapHour') => {
    updateMonthlyData(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [day]: {
          ...(prev.skills[day] || { toolHour: false, aiRoadmapHour: false, links: [] }),
          [skillType]: !(prev.skills[day]?.[skillType])
        }
      }
    }));
  };

  const toggleBinaryDay = (day: number, type: 'alcohol' | 'mat') => {
    const key = type === 'alcohol' ? 'alcoholDays' : 'matDays';
    updateMonthlyData(prev => {
      const currentDays = prev[key];
      const nextDays = currentDays.includes(day)
        ? currentDays.filter(d => d !== day)
        : [...currentDays, day];
      return { ...prev, [key]: nextDays };
    });
  };

  const addExpense = (expense: Omit<ExpenseRecord, 'id'>) => {
    setState(prev => ({
      ...prev,
      expenses: [...prev.expenses, { ...expense, id: Math.random().toString(36).substr(2, 9) }]
    }));
  };

  const deleteExpense = (id: string) => {
    setState(prev => ({
      ...prev,
      expenses: prev.expenses.filter(e => e.id !== id)
    }));
  };

  const updateTripStatus = (id: string, status: Trip['status']) => {
    setState(prev => ({
      ...prev,
      trips: prev.trips.map(t => t.id === id ? { ...t, status } : t)
    }));
  };

  const toggleShopping = (id: string) => {
    setState(prev => ({
      ...prev,
      shoppingList: prev.shoppingList.map(item => item.id === id ? { ...item, purchased: !item.purchased } : item)
    }));
  };

  const addShoppingItem = (name: string, category: ShoppingItem['category']) => {
    setState(prev => ({
      ...prev,
      shoppingList: [...prev.shoppingList, { id: Date.now().toString(), name, category, purchased: false }]
    }));
  };

  const togglePacking = (id: string) => {
    setState(prev => ({
      ...prev,
      packingList: prev.packingList.map(item => item.id === id ? { ...item, packed: !item.packed } : item)
    }));
  };

  const addPackingItem = (name: string) => {
    setState(prev => ({
      ...prev,
      packingList: [...prev.packingList, { id: Date.now().toString(), name, packed: false }]
    }));
  };

  const updateExercise = (day: string, routine: string) => {
    setState(prev => ({
      ...prev,
      exerciseLog: { ...prev.exerciseLog, [day]: routine }
    }));
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard state={state} selectedMonth={selectedMonth} />;
      case 'healthcare':
        return <HealthcareTab habits={currentMonthData.habits} numDays={numDays} onToggle={toggleHabit} />;
      case 'skills':
        return <SkillsTab skills={currentMonthData.skills} numDays={numDays} onToggle={toggleSkill} />;
      case 'trips':
        return <TripsTab state={{ trips: state.trips }} onUpdate={updateTripStatus} />;
      case 'expenses':
        return <ExpensesTab state={state} onAdd={addExpense} onDelete={deleteExpense} />;
      case 'drinks':
        return <BinaryTrackerTab title="Alcohol Tracking" type="alcohol" days={currentMonthData.alcoholDays} numDays={numDays} onToggle={(d) => toggleBinaryDay(d, 'alcohol')} color="rose" />;
      case 'mat':
        return <BinaryTrackerTab title="Mat Tracking" type="mat" days={currentMonthData.matDays} numDays={numDays} onToggle={(d) => toggleBinaryDay(d, 'mat')} color="indigo" />;
      case 'exercise':
        return <ExerciseTab state={state} onUpdate={updateExercise} />;
      case 'shopping':
        return <ShoppingTab items={state.shoppingList} onToggle={toggleShopping} onAdd={addShoppingItem} />;
      case 'packing':
        return <PackingTab items={state.packingList} onToggle={togglePacking} onAdd={addPackingItem} />;
      default:
        return <Dashboard state={state} selectedMonth={selectedMonth} />;
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b px-6 py-3 flex flex-col md:flex-row justify-between items-center shadow-sm z-20 gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Life Tracker 2026</h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Ultimate Yearly Performance</p>
        </div>
        
        {/* Month Selector */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto max-w-full custom-scrollbar">
          {MONTH_NAMES.map((name, idx) => (
            <button
              key={name}
              onClick={() => setSelectedMonth(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                selectedMonth === idx 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-200'
              }`}
            >
              {name.substring(0, 3)}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          <button 
            onClick={downloadExcel}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-all shadow-md shadow-emerald-100"
          >
            <FileSpreadsheet size={16} /> Excel Download
          </button>
          <span className="text-sm font-bold text-blue-600 px-3 py-1 bg-blue-50 rounded-full border border-blue-100">
            {MONTH_NAMES[selectedMonth]} {state.year}
          </span>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Navigation Sidebar */}
        <nav className="w-64 bg-white border-r flex flex-col overflow-y-auto custom-scrollbar shrink-0">
          <div className="p-4 space-y-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-blue-50 text-blue-600 shadow-sm border border-blue-100'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className={activeTab === tab.id ? 'text-blue-600' : 'text-slate-400'}>
                  {tab.icon}
                </span>
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-auto p-4 border-t bg-slate-50 space-y-4">
            <div>
              <div className="text-[10px] text-slate-400 font-bold uppercase mb-2">Month Completion</div>
              <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 transition-all duration-500" 
                  style={{ width: `${Math.min(100, (Object.keys(currentMonthData.habits).length / numDays) * 100)}%` }}
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 space-y-2">
              <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">Data Management</div>
              <div className="flex flex-col gap-1">
                <button 
                  onClick={downloadExcel}
                  className="flex md:hidden items-center gap-2 w-full text-left px-3 py-2 text-xs font-medium text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors border border-transparent"
                >
                  <FileSpreadsheet size={14} /> Download Excel
                </button>
                <button 
                  onClick={exportData}
                  className="flex items-center gap-2 w-full text-left px-3 py-2 text-xs font-medium text-slate-600 hover:bg-white hover:text-blue-600 rounded-lg transition-colors border border-transparent hover:border-blue-100"
                >
                  <Download size={14} /> Export Backup
                </button>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 w-full text-left px-3 py-2 text-xs font-medium text-slate-600 hover:bg-white hover:text-blue-600 rounded-lg transition-colors border border-transparent hover:border-blue-100"
                >
                  <Upload size={14} /> Import Backup
                </button>
                <button 
                  onClick={resetData}
                  className="flex items-center gap-2 w-full text-left px-3 py-2 text-xs font-medium text-slate-400 hover:bg-rose-50 hover:text-rose-600 rounded-lg transition-colors"
                >
                  <Trash2 size={14} /> Reset 2026
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={importData} 
                  accept=".json" 
                  className="hidden" 
                />
              </div>
            </div>
          </div>
        </nav>

        {/* Tab Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-slate-50 custom-scrollbar">
          <div className="max-w-7xl mx-auto space-y-6">
            {renderActiveTab()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
