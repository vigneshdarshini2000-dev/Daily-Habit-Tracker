
import React from 'react';
import { Trip } from '../types';
import { MapPin, Calendar, CheckCircle2, Circle } from 'lucide-react';

interface TripsTabProps {
  state: { trips: Trip[] };
  onUpdate: (id: string, status: Trip['status']) => void;
}

const TripsTab: React.FC<TripsTabProps> = ({ state, onUpdate }) => {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 rounded-2xl text-white shadow-xl">
        <h2 className="text-2xl font-bold mb-2">Trip Visit Roadmap 2026</h2>
        <p className="opacity-90">Plan and track your travel goals for the upcoming year.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {state.trips.map((trip) => (
          <div key={trip.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
            <div className="h-2 bg-indigo-500" />
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                  <MapPin size={20} />
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${
                  trip.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 
                  trip.status === 'In Progress' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'
                }`}>
                  {trip.status}
                </span>
              </div>
              <h3 className="font-bold text-slate-800 text-lg mb-2">{trip.name}</h3>
              <div className="flex items-center gap-2 text-slate-500 text-sm mb-6">
                <Calendar size={14} />
                <span>Target Year: {trip.year}</span>
              </div>
              
              <div className="flex flex-col gap-2">
                {(['Planned', 'In Progress', 'Completed'] as Trip['status'][]).map((status) => (
                  <button
                    key={status}
                    onClick={() => onUpdate(trip.id, status)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                      trip.status === status 
                        ? 'bg-indigo-600 text-white' 
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span>{status}</span>
                    {trip.status === status ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TripsTab;
