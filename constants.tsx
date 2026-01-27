
import React from 'react';
import { 
  LayoutDashboard, 
  HeartPulse, 
  BrainCircuit, 
  PlaneTakeoff, 
  DollarSign, 
  Beer, 
  Grid, 
  Dumbbell, 
  ShoppingBag, 
  Briefcase 
} from 'lucide-react';

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const getDaysInMonth = (month: number, year: number) => {
  return new Date(year, month + 1, 0).getDate();
};

export const HABIT_LABELS: Record<string, string> = {
  wake5am: "Wake at 5 AM",
  gym: "Gym (1hr)",
  water: "Water (4-5L)",
  noOutsideFood: "No Outside Food",
  eatBefore8pm: "Eat < 8 PM",
  bedBefore9pm: "Bed < 9 PM",
  noSocialMedia: "No Social Media",
  dietNoMat: "Diet & No Mat"
};

export const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'healthcare', label: 'Health', icon: <HeartPulse size={20} /> },
  { id: 'skills', label: 'Skills', icon: <BrainCircuit size={20} /> },
  { id: 'trips', label: 'Trips', icon: <PlaneTakeoff size={20} /> },
  { id: 'expenses', label: 'Expenses', icon: <DollarSign size={20} /> },
  { id: 'drinks', label: 'Drinks', icon: <Beer size={20} /> },
  { id: 'mat', label: 'Mat Log', icon: <Grid size={20} /> },
  { id: 'exercise', label: 'Exercise', icon: <Dumbbell size={20} /> },
  { id: 'shopping', label: 'Shopping', icon: <ShoppingBag size={20} /> },
  { id: 'packing', label: 'Packing', icon: <Briefcase size={20} /> },
];

export const DEFAULT_TRIPS = [
  { id: '1', name: 'Arunachalam & Tirupathi', status: 'Planned', year: 2026 },
  { id: '2', name: 'Maharashtra (Lalbagcha Raja & Siddhivinayak)', status: 'Planned', year: 2026 },
  { id: '3', name: 'Singapore & Malaysia Temples', status: 'Planned', year: 2026 },
  { id: '4', name: 'Goa & Pondicherry', status: 'Planned', year: 2026 },
  { id: '5', name: 'Kerala', status: 'Planned', year: 2026 },
  { id: '6', name: 'Kashi', status: 'Planned', year: 2026 },
  { id: '7', name: 'Manali', status: 'Planned', year: 2026 },
];

export const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
