
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Wallet, Users, HardHat, TrendingUp, AlertTriangle, Clock, Building, UserCheck } from 'lucide-react';
import { MOCK_PROJECTS } from '../constants';
import { UserRole } from '../types';

interface DashboardProps {
  role?: UserRole;
}

const attendanceData = [
  { name: 'Mon', attendance: 45, progress: 10 },
  { name: 'Tue', attendance: 52, progress: 12 },
  { name: 'Wed', attendance: 48, progress: 15 },
  { name: 'Thu', attendance: 61, progress: 18 },
  { name: 'Fri', attendance: 55, progress: 22 },
  { name: 'Sat', attendance: 42, progress: 25 },
  { name: 'Sun', attendance: 12, progress: 26 },
];

const Dashboard: React.FC<DashboardProps> = ({ role = UserRole.ADMIN }) => {
  const isAdmin = role === UserRole.ADMIN;

  const adminStats = [
    { label: 'Total Projects', value: '12', icon: Building, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Avg Attendance', value: '84%', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Total Spend (Cr)', value: '₹4.2', icon: Wallet, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Global Workforce', value: '1,420', icon: HardHat, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  const managerStats = [
    { label: 'My Projects', value: '03', icon: Building, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'My Team', value: '142', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Pending Approvals', value: '08', icon: UserCheck, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Today Delays', value: '02', icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  const stats = isAdmin ? adminStats : managerStats;

  // Formatter for large currency values in Indian numbering system
  const formatYAxis = (value: number) => {
    if (value === 0) return '0';
    if (value >= 10000000) return `${(value / 10000000).toFixed(1)} Cr`;
    if (value >= 100000) return `${(value / 100000).toFixed(1)} L`;
    return value.toString();
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Role Header Info */}
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-black text-slate-900 tracking-tight">
             {isAdmin ? 'System-Wide Intelligence' : 'Project Operations Center'}
           </h2>
           <p className="text-slate-500 font-medium">
             {isAdmin ? 'Monitoring enterprise construction health and user activity.' : 'Managing your assigned site progress and pending indents.'}
           </p>
        </div>
        {isAdmin && (
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">Audit Logs</button>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">New System Snapshot</button>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 transition-all group">
            <div className={`w-14 h-14 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
              <stat.icon size={28} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{stat.label}</p>
              <p className="text-2xl font-black text-slate-900 leading-none">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Charts Section */}
        <div className="lg:col-span-2 space-y-8">
          {/* Weekly Attendance vs Progress */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
              <div>
                <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs">Activity Telemetry</h3>
                <p className="text-slate-500 text-sm font-medium">Real-time attendance & work progress curves</p>
              </div>
              <div className="flex gap-4 text-[10px] font-black uppercase tracking-widest text-slate-500 bg-slate-50 px-5 py-2.5 rounded-2xl border border-slate-100">
                <span className="flex items-center gap-2"><div className="w-2.5 h-2.5 bg-indigo-500 rounded-full"></div> Attendance</span>
                <span className="flex items-center gap-2"><div className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></div> Progress</span>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }} 
                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '16px' }} 
                  />
                  <Bar dataKey="attendance" fill="#4f46e5" radius={[8, 8, 0, 0]} barSize={28} />
                  <Bar dataKey="progress" fill="#10b981" radius={[8, 8, 0, 0]} barSize={28} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Expense Distribution - Only detailed for Admin */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
              <div>
                <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs">Financial Distribution</h3>
                <p className="text-slate-500 text-sm font-medium">Expense curve across active construction sites</p>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={isAdmin ? MOCK_PROJECTS : MOCK_PROJECTS.slice(0, 2)} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }}
                    tickFormatter={(val) => val.length > 12 ? `${val.substring(0, 10)}...` : val}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }}
                    tickFormatter={formatYAxis}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '16px' }}
                    formatter={(value: number) => [`₹${(value / 10000000).toFixed(2)} Cr`, 'Spent']}
                  />
                  <Area type="monotone" dataKey="spent" stroke="#4f46e5" fillOpacity={1} fill="url(#colorSpent)" strokeWidth={4} />
                </AreaChart>
              </ResponsiveContainer>
             </div>
          </div>
        </div>

        {/* Alerts & Context Column */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
            <h3 className="font-black text-slate-900 text-xs uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
              <AlertTriangle className="text-rose-500" size={18} />
              Operational Flags
            </h3>
            <div className="space-y-5">
              <div className="group border-l-4 border-rose-500 bg-rose-50/50 p-5 rounded-r-3xl hover:bg-rose-50 transition-all cursor-pointer">
                <p className="text-[10px] font-black text-rose-700 uppercase tracking-[0.2em] mb-2">Critical Block</p>
                <p className="text-sm text-slate-900 font-bold leading-relaxed">Delayed Cement Supply at Ganga Residency.</p>
                <div className="flex items-center gap-2 mt-3 text-[10px] text-slate-400 font-black uppercase tracking-widest">
                  <Clock size={12} /> 2 hours ago
                </div>
              </div>
              <div className="group border-l-4 border-amber-500 bg-amber-50/50 p-5 rounded-r-3xl hover:bg-amber-50 transition-all cursor-pointer">
                <p className="text-[10px] font-black text-amber-700 uppercase tracking-[0.2em] mb-2">Warning</p>
                <p className="text-sm text-slate-900 font-bold leading-relaxed">Low Attendance (40%) at Metropark Hub.</p>
                <div className="flex items-center gap-2 mt-3 text-[10px] text-slate-400 font-black uppercase tracking-widest">
                  <Clock size={12} /> 5 hours ago
                </div>
              </div>
              {!isAdmin && (
                <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100 mt-4">
                  <p className="text-xs font-bold text-indigo-700">You have 8 material requests awaiting approval for Metropark project.</p>
                  <button className="mt-2 text-[10px] font-black uppercase text-indigo-600 hover:underline">Go to approvals →</button>
                </div>
              )}
            </div>
          </div>

          <div className="bg-slate-950 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-slate-950/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-600/20 rounded-full -mr-24 -mt-24 blur-3xl"></div>
            <h3 className="font-black text-xl mb-3 flex items-center gap-2 relative z-10">
              <TrendingUp className="text-emerald-400" size={24} />
              Site Health Score
            </h3>
            <p className="text-slate-400 text-sm mb-8 relative z-10 font-medium leading-relaxed">System-wide efficiency calculated via real-time DPR submission consistency.</p>
            <div className="flex items-end gap-4 mb-8 relative z-10">
               <span className="text-5xl font-black text-emerald-400 leading-none">92</span>
               <div className="flex flex-col">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Efficiency index</span>
                  <span className="text-[10px] font-bold text-emerald-500">+4% from last week</span>
               </div>
            </div>
            <div className="w-full bg-white/5 rounded-full h-3 mb-8 relative z-10">
              <div className="bg-emerald-400 h-3 rounded-full shadow-[0_0_15px_rgba(52,211,153,0.4)]" style={{ width: '92%' }}></div>
            </div>
            <button className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all relative z-10">
              Detailed Analytics Manifest
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
