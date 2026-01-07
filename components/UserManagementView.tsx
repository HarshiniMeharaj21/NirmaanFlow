
import React, { useState } from 'react';
import { UserPlus, Search, MoreVertical, Shield, UserCheck, Mail, Phone, Lock, Trash2, Edit, ChevronRight } from 'lucide-react';
import { UserRole } from '../types';

const UserManagementView: React.FC = () => {
  const [users] = useState([
    { id: 'U1', name: 'Suresh Varma', role: UserRole.MANAGER, email: 'suresh@nirmaan.flow', status: 'Active', sites: 3, lastLogin: '10 mins ago' },
    { id: 'U2', name: 'Amit Singh', role: UserRole.MANAGER, email: 'amit@nirmaan.flow', status: 'Active', sites: 1, lastLogin: '2 days ago' },
    { id: 'U3', name: 'Rajesh Kumar', role: UserRole.VIEWER, email: 'rajesh@nirmaan.flow', status: 'Inactive', sites: 0, lastLogin: '1 month ago' },
  ]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Identity & Access Control</h3>
          <p className="text-slate-500 font-medium">Manage organization structure, project custodians, and access hierarchies.</p>
        </div>
        <button className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100">
          <UserPlus size={20} />
          Create New Identity
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="relative flex-1 w-full max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name, role or UID..." 
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-bold text-slate-700 placeholder:text-slate-400"
            />
          </div>
          <div className="flex gap-4">
            <button className="px-5 py-3 border border-slate-200 rounded-xl font-bold text-sm text-slate-600 hover:bg-slate-50 transition-colors">Role Templates</button>
            <button className="px-5 py-3 border border-slate-200 rounded-xl font-bold text-sm text-slate-600 hover:bg-slate-50 transition-colors">Audit History</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Identity / UID</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Role Level</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Assigned Sites</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Account Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Last Access</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-center">Control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {users.map((user) => (
                <tr key={user.id} className="group hover:bg-slate-50/50 transition-colors cursor-pointer">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 border border-indigo-100 font-black text-sm">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-slate-900 leading-none mb-1">{user.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <Shield size={14} className={user.role === UserRole.ADMIN ? 'text-rose-500' : 'text-indigo-500'} />
                      <span className={`text-[10px] font-black uppercase tracking-widest ${user.role === UserRole.ADMIN ? 'text-rose-600' : 'text-indigo-600'}`}>{user.role}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-sm font-black text-slate-700">{user.sites} Projects</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${user.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-100 text-slate-400 border-slate-200'}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs font-bold text-slate-500">{user.lastLogin}</span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all shadow-sm">
                         <Edit size={16} />
                       </button>
                       <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-rose-600 hover:border-rose-200 transition-all shadow-sm">
                         <Trash2 size={16} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-950 p-10 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl shadow-slate-950/20">
           <div className="absolute inset-0 opacity-5 pointer-events-none">
             <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(#fff 1px, transparent 1px)`, backgroundSize: '40px 40px' }}></div>
           </div>
           <div className="relative z-10">
              <h4 className="text-2xl font-black mb-4">Site Engineer Access</h4>
              <p className="text-slate-400 font-medium leading-relaxed mb-8">Site Engineers use the Mobile Application for field data entry. You can generate one-time pairing codes for quick onboarding of site supervisors.</p>
              <div className="flex gap-4">
                <button className="flex-1 py-4 bg-indigo-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20">Generate Pairing Code</button>
                <button className="flex-1 py-4 bg-white/5 border border-white/10 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all">Mobile Device Logs</button>
              </div>
           </div>
        </div>
        
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col justify-between">
           <div>
              <h4 className="text-2xl font-black text-slate-900 mb-2">Role Permissions Matrix</h4>
              <p className="text-slate-500 font-medium mb-6">Review system-wide capability mapping for all user levels.</p>
              <div className="space-y-3">
                 {[
                   { role: 'Admin', permission: 'Full system write/delete access' },
                   { role: 'Manager', permission: 'Assigned site approvals only' },
                   { role: 'Viewer', permission: 'Global read-only tele-monitoring' }
                 ].map((p, i) => (
                   <div key={i} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                     <span className="text-[10px] font-black uppercase text-indigo-600 tracking-widest">{p.role}</span>
                     <span className="text-xs font-bold text-slate-600">{p.permission}</span>
                   </div>
                 ))}
              </div>
           </div>
           <button className="mt-8 text-xs font-black text-slate-400 uppercase tracking-widest hover:text-indigo-600 transition-colors text-center w-full">Edit Access Hierarchy Manifest</button>
        </div>
      </div>
    </div>
  );
};

export default UserManagementView;
