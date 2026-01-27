
export type HabitKey = 
  | 'wake5am' 
  | 'gym' 
  | 'water' 
  | 'noOutsideFood' 
  | 'eatBefore8pm' 
  | 'bedBefore9pm' 
  | 'noSocialMedia' 
  | 'dietNoMat';

export interface DailyHabitRecord {
  [key: string]: boolean;
}

export interface SkillProgress {
  toolHour: boolean;
  aiRoadmapHour: boolean;
  links: string[];
}

export interface ExpenseRecord {
  id: string;
  date: number;
  description: string;
  amount: number;
  category: string;
}

export interface Trip {
  id: string;
  name: string;
  status: 'Planned' | 'In Progress' | 'Completed';
  year: number;
}

export interface ShoppingItem {
  id: string;
  name: string;
  category: 'Clothes' | 'Healthcare' | 'Food';
  purchased: boolean;
}

export interface TravelPackingItem {
  id: string;
  name: string;
  packed: boolean;
}

export interface MonthData {
  habits: Record<number, DailyHabitRecord>;
  skills: Record<number, SkillProgress>;
  alcoholDays: number[];
  matDays: number[];
}

export interface AppState {
  year: number;
  monthly: Record<number, MonthData>; // key is month index 0-11
  expenses: ExpenseRecord[];
  trips: Trip[];
  shoppingList: ShoppingItem[];
  packingList: TravelPackingItem[];
  exerciseLog: Record<string, string>; // e.g. "Monday": "Chest/Legs"
}
