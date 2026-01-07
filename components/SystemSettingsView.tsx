
import React from 'react';
import { Save, Shield, Map, Clock, Bell, Database, Globe, Sliders, Smartphone, Check } from 'lucide-react';

const SystemSettingsView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">System Configuration</h3>
          <p className="text-slate-500 font-medium">Fine-tune global operational parameters and system-wide constraints.</p>
        </div>
        <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-3 hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200">
          <Save size={20} />
          Save Global Config
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-2">
           {[
             { label: 'Security & Access', icon: Shield, active: true },
             { label: 'Geofencing Rules', icon: Map },
             { label: 'Shift Timings', icon: Clock },
             { label: 'Notifications', icon: Bell },
             { label: 'Data & Sync', icon: Database },
             { label: 'API & Integrations', icon: Globe }
           ].map((item, i) => (
             <button key={i} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-sm transition-all ${item.active ? 'bg-white text-indigo-600 shadow-md shadow-indigo-500/5' : 'text-slate-400 hover:bg-white hover:text-slate-600'}`}>
                <item.icon size={18} />
                {item.label}
             </button>
           ))}
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-9 bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-10">
           <div className="max-w-3xl space-y-10">
              <section>
                 <h4 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-3">
                    <Map className="text-indigo-500" size={20} />
                    Geofencing & Site Perimeters
                 </h4>
                 <div className="space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                       <div>
                          <p className="font-bold text-slate-900">Attendance Radius</p>
                          <p className="text-xs text-slate-500 font-medium">Mandatory distance from site center to mark attendance.</p>
                       </div>
                       <div className="flex items-center gap-3">
                          <input type="number" defaultValue={250} className="w-24 px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500" />
                          <span className="text-xs font-black text-slate-400 uppercase">Meters</span>
                       </div>
                    </div>
                    <div className="flex items-center gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                       <input type="checkbox" defaultChecked className="w-5 h-5 accent-indigo-600" />
                       <div>
                          <p className="font-bold text-slate-900">Enforce Hard-Geofencing</p>
                          <p className="text-xs text-slate-500 font-medium">Block attendance marking if user is outside the radius.</p>
                       </div>
                    </div>
                 </div>
              </section>

              <section>
                 <h4 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-3">
                    <Clock className="text-indigo-500" size={20} />
                    Global Operational Hours
                 </h4>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Standard Shift Start</p>
                       <input type="time" defaultValue="08:00" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 outline-none" />
                    </div>
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Grace Period (Minutes)</p>
                       <input type="number" defaultValue={15} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 outline-none" />
                    </div>
                 </div>
              </section>

              <section>
                 <h4 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-3">
                    <Smartphone className="text-indigo-500" size={20} />
                    Field App Sync Rules
                 </h4>
                 <div className="space-y-4">
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex items-center justify-between">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
                             <Check size={20} />
                          </div>
                          <div>
                             <p className="font-bold text-slate-900">Compress Site Photos</p>
                             <p className="text-xs text-slate-500 font-medium">Enable for 2G/3G optimized environments.</p>
                          </div>
                       </div>
                       <button className="w-14 h-8 bg-indigo-600 rounded-full relative p-1 transition-all">
                          <div className="w-6 h-6 bg-white rounded-full ml-auto shadow-sm"></div>
                       </button>
                    </div>
                 </div>
              </section>

              <div className="pt-10 border-t border-slate-100 flex justify-end">
                 <button className="px-8 py-4 text-xs font-black uppercase text-slate-400 hover:text-rose-600 transition-colors tracking-widest">Restore Defaults</button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettingsView;
