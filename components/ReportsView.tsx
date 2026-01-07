
import React from 'react';
import { FileBarChart, Download, Calendar, Filter, FileText, PieChart, ShieldCheck, ChevronRight, HardHat, Truck, Users } from 'lucide-react';

const ReportsView: React.FC = () => {
  const reportCategories = [
    {
      title: 'Statutory Compliance',
      description: 'Form X, Muster Rolls, and Labor Welfare reports for audit compliance.',
      icon: ShieldCheck,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      reports: ['Muster Roll (Monthly)', 'Wage Register', 'Labor Welfare Fund', 'Accident Register']
    },
    {
      title: 'Operational (DPR)',
      description: 'Detailed Site Progress, Task Completion, and Material consumption analysis.',
      icon: HardHat,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
      reports: ['Daily Progress Summary', 'Site-wise Variance', 'Task Delay Analysis', 'Quality Check Logs']
    },
    {
      title: 'Financial & Inventory',
      description: 'Material Indents, Purchase Orders, GST reports, and Cost summaries.',
      icon: Truck,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      reports: ['GST Invoice Summary', 'Material Reconciliation', 'PO History', 'Vendor Performance']
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Report Intelligence Center</h3>
          <p className="text-slate-500 font-medium">Generate audit-ready documentation and project telemetry.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-indigo-700 transition-all font-black shadow-lg shadow-indigo-100 active:scale-95">
            <Download size={18} />
            Bulk Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {reportCategories.map((cat, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm hover:border-indigo-200 transition-all hover:shadow-md group">
            <div className={`w-14 h-14 rounded-2xl ${cat.bg} ${cat.color} flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-500`}>
              <cat.icon size={28} />
            </div>
            <h4 className="text-xl font-black text-slate-900 mb-3">{cat.title}</h4>
            <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">{cat.description}</p>
            
            <div className="space-y-2 mb-8">
              {cat.reports.map((report, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 cursor-pointer group/item">
                  <span className="text-sm font-bold text-slate-700 group-hover/item:text-indigo-600 transition-colors">{report}</span>
                  <ChevronRight size={14} className="text-slate-300 group-hover/item:text-indigo-400 group-hover/item:translate-x-1 transition-all" />
                </div>
              ))}
            </div>

            <button className="w-full py-4 bg-slate-50 border border-slate-200 text-slate-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 rounded-2xl font-black text-xs uppercase tracking-widest transition-all">
               Initialize Generation
            </button>
          </div>
        ))}
      </div>

      {/* Generated Reports History */}
      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-900 rounded-lg text-white">
              <Calendar size={18} />
            </div>
            <h4 className="font-black text-slate-800 uppercase tracking-widest text-xs">Recent Generation Logs</h4>
          </div>
          <button className="text-xs font-black text-indigo-600 uppercase tracking-widest hover:underline">Clear History</button>
        </div>
        <div className="divide-y divide-slate-50">
          {[
            { name: 'Monthly Muster Roll - Ganga Ph 1', date: 'Today, 10:45 AM', type: 'PDF', status: 'Completed', size: '2.4 MB' },
            { name: 'Material Recon - Metropark Hub', date: 'Yesterday, 04:20 PM', type: 'XLSX', status: 'Completed', size: '1.1 MB' },
            { name: 'Site-wise GST Invoice Summary', date: '22 May, 11:30 AM', type: 'PDF', status: 'Archive', size: '4.8 MB' }
          ].map((log, i) => (
            <div key={i} className="px-6 py-5 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs ${log.type === 'PDF' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
                  {log.type}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{log.name}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{log.date} • {log.size}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className={`text-[10px] font-black uppercase tracking-widest ${log.status === 'Completed' ? 'text-emerald-500' : 'text-slate-400'}`}>
                  {log.status}
                </span>
                <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                  <Download size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Analytics Teaser */}
      <div className="bg-indigo-900 rounded-[2rem] p-8 text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="relative z-10 flex-1">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-emerald-400 text-emerald-950 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest">New Feature</span>
            <h4 className="text-xl font-bold">Predictive Delay Forecasting</h4>
          </div>
          <p className="text-indigo-200 text-sm font-medium leading-relaxed max-w-xl">
            Our AI engine now analyzes your DPR and Muster history to predict potential slab delays up to 14 days in advance. Automatically included in "Task Delay Analysis" reports.
          </p>
        </div>
        <button className="relative z-10 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 px-8 py-4 rounded-2xl font-black transition-all shadow-xl shadow-black/20">
          Try Forecasting
        </button>
      </div>
    </div>
  );
};

export default ReportsView;
