
import React from 'react';
import { MOCK_ATTENDANCE } from '../constants';
import { CheckCircle, XCircle, MapPin, Search, Filter, AlertTriangle, Users, Clock, ArrowUpRight, ShieldCheck } from 'lucide-react';

const AttendanceView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Muster Summary Header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Muster', value: '142', sub: 'Active Today', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'On Time', value: '128', sub: 'Before 08:30', icon: Clock, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Late In', value: '09', sub: 'Needs Review', icon: ArrowUpRight, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Flags', value: '05', sub: 'Geo-mismatch', icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={22} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-slate-900">{stat.value}</span>
                <span className="text-[10px] font-bold text-slate-400">{stat.sub}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex gap-4 flex-1 w-full md:w-auto">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name, role or site ID..." 
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium text-slate-700"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors font-bold text-sm shadow-sm">
            <Filter size={18} />
            Filters
          </button>
        </div>
        <div className="flex gap-2">
           <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95">
             Export Muster Sheet
           </button>
        </div>
      </div>

      {/* Main Muster Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
          <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.15em]">Daily Muster Roll • 24 May 2024</h4>
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-100">
            <ShieldCheck size={12} /> Encrypted & Verified
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Worker / Role</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Shift Timing</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Site Assignment</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Geo-Fence Status</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MOCK_ATTENDANCE.map((record) => (
                <tr key={record.id} className="group hover:bg-slate-50/50 transition-all cursor-pointer">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img src={`https://picsum.photos/seed/${record.id}/40/40`} className="w-10 h-10 rounded-xl border border-slate-200" alt="" />
                        {record.isGeoVerified && <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center"><CheckCircle size={8} className="text-white" /></div>}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-sm">{record.workerName}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">{record.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-700">{record.checkIn}</span>
                      <span className="text-[10px] font-medium text-slate-400">In-Punch: Mobile App</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-indigo-400"></div>
                      <span className="text-sm font-bold text-slate-600">Ganga Residency</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {record.isGeoVerified ? (
                      <div className="flex items-center gap-1.5 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1.5 rounded-xl w-fit uppercase border border-emerald-100">
                         Inside Fence (24m)
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-[10px] font-black text-rose-600 bg-rose-50 px-2.5 py-1.5 rounded-xl w-fit uppercase border border-rose-100">
                        Out of Range (1.2km)
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all shadow-sm">
                        <MapPin size={16} />
                      </button>
                      <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-rose-600 hover:border-rose-200 transition-all shadow-sm">
                        <AlertTriangle size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Geofence Map Context Card */}
      <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-xl shadow-slate-900/20">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(#fff 1px, transparent 1px)`, backgroundSize: '30px 30px' }}></div>
        </div>
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="max-w-md">
            <h3 className="text-2xl font-black mb-3">Site Perimeter Monitoring</h3>
            <p className="text-slate-400 font-medium leading-relaxed">
              Your sites are currently protected by dynamic geofencing. Any attendance marked outside the 500m mandatory radius is automatically flagged for HR audit.
            </p>
            <div className="flex gap-6 mt-6">
              <div>
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mb-1">Active Perimeters</p>
                <p className="text-xl font-bold">12 Active</p>
              </div>
              <div className="w-px h-10 bg-white/10"></div>
              <div>
                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-1">Total Verified</p>
                <p className="text-xl font-bold">1,402 / week</p>
              </div>
            </div>
          </div>
          <button className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-black hover:bg-slate-100 transition-all shadow-xl shadow-black/20 flex items-center gap-3">
             Configure Radius
             <MapPin size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AttendanceView;
