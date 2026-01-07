
import React from 'react';
import { 
  LayoutDashboard, 
  HardHat, 
  Users, 
  Truck, 
  FileBarChart, 
  Bell, 
  Settings, 
  Menu,
  LogOut,
  Wifi,
  WifiOff,
  ShieldCheck,
  UserCheck,
  ChevronRight
} from 'lucide-react';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: string;
  setActiveView: (view: string) => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  isOnline: boolean;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setActiveView, role, setRole, isOnline, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.VIEWER] },
    { id: 'projects', label: 'Projects', icon: HardHat, roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.VIEWER] },
    { id: 'attendance', label: 'Attendance', icon: Users, roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.VIEWER] },
    { id: 'materials', label: 'Materials', icon: Truck, roles: [UserRole.ADMIN, UserRole.MANAGER] },
    { id: 'reports', label: 'Reports', icon: FileBarChart, roles: [UserRole.ADMIN, UserRole.MANAGER] },
    { id: 'users', label: 'User Management', icon: UserCheck, roles: [UserRole.ADMIN] },
    { id: 'settings', label: 'System Settings', icon: Settings, roles: [UserRole.ADMIN] },
  ];

  const filteredMenu = menuItems.filter(item => item.roles.includes(role));

  return (
    <div className="flex h-screen overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className={`bg-slate-950 text-white transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} flex flex-col relative z-30`}>
        <div className="p-6 flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-black text-white shadow-lg shadow-indigo-500/30">N</div>
          {isSidebarOpen && <span className="font-black text-xl tracking-tighter">NirmaanFlow</span>}
        </div>

        {/* Navigation Area with Scroll */}
        <nav className="flex-1 mt-6 px-3 space-y-1 overflow-y-auto custom-scrollbar">
          {filteredMenu.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all relative group ${activeView === item.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <item.icon size={20} className={activeView === item.id ? 'text-white' : 'group-hover:text-indigo-400'} />
              {isSidebarOpen && <span className="text-sm font-bold">{item.label}</span>}
              {!isSidebarOpen && <div className="absolute left-full ml-4 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">{item.label}</div>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5 space-y-2 shrink-0">
           <button 
            className="w-full flex items-center gap-4 px-3 py-3 text-slate-500 hover:text-white transition-colors"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <Menu size={20} />
            {isSidebarOpen && <span className="text-sm font-bold">Collapse Menu</span>}
          </button>
          
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-4 px-3 py-3 text-rose-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors font-black"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="text-sm font-bold">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
               <h2 className="text-xl font-black text-slate-900 capitalize tracking-tight">{activeView.replace('-', ' ')}</h2>
               <div className="flex items-center gap-2">
                {!isOnline ? (
                  <span className="flex items-center gap-1 text-[10px] text-rose-600 font-black uppercase tracking-widest">
                    <WifiOff size={10} /> Offline Mode
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-black uppercase tracking-widest">
                    <Wifi size={10} /> Live & Secure
                  </span>
                )}
               </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className={`hidden lg:flex items-center gap-3 px-4 py-2 rounded-2xl border ${role === UserRole.ADMIN ? 'bg-indigo-50 border-indigo-100' : 'bg-slate-50 border-slate-100'}`}>
              <div className={`p-1.5 rounded-lg ${role === UserRole.ADMIN ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-white'}`}>
                <ShieldCheck size={14} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-400 uppercase leading-none mb-0.5">Logged as</span>
                <span className={`text-xs font-black uppercase tracking-tighter ${role === UserRole.ADMIN ? 'text-indigo-600' : 'text-slate-900'}`}>{role}</span>
              </div>
              <ChevronRight size={14} className="text-slate-300" />
            </div>
            
            <button className="p-3 text-slate-400 hover:text-slate-600 relative bg-slate-50 rounded-xl border border-slate-100 transition-colors">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>

            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-black text-slate-900">Arjun Sharma</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Site Controller</p>
              </div>
              <div className="relative group cursor-pointer flex items-center gap-2">
                <img 
                  src="https://picsum.photos/seed/user1/40/40" 
                  className="w-11 h-11 rounded-2xl bg-slate-200 border-2 border-white shadow-md group-hover:border-indigo-500 transition-all" 
                  alt="Profile" 
                />
                {/* Secondary Header Logout */}
                <button 
                  onClick={onLogout}
                  className="ml-2 p-2.5 text-rose-500 bg-rose-50 hover:bg-rose-500 hover:text-white rounded-xl transition-all border border-rose-100 group-hover:shadow-lg"
                  title="Log Out Now"
                >
                  <LogOut size={18} />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-[1600px] mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
