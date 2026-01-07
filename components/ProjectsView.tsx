
import React, { useState } from 'react';
import { MOCK_PROJECTS } from '../constants';
import { Project, SiteStatus, UserRole } from '../types';
import { 
  MapPin, 
  User, 
  Calendar, 
  TrendingUp, 
  Info, 
  HardHat, 
  FileDown, 
  Layers, 
  Activity, 
  Users, 
  AlertCircle,
  ChevronRight,
  Maximize2,
  Plus,
  Search
} from 'lucide-react';
import { generateProjectSummary } from '../services/geminiService';
import TaskModule from './TaskModule';

interface ProjectsViewProps {
  role?: UserRole;
}

const StatusBadge: React.FC<{ status: SiteStatus }> = ({ status }) => {
  const colors = {
    'On Track': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Delayed': 'bg-amber-100 text-amber-700 border-amber-200',
    'Critical': 'bg-rose-100 text-rose-700 border-rose-200',
    'Completed': 'bg-indigo-100 text-indigo-700 border-indigo-200',
  };
  return <span className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${colors[status]}`}>{status}</span>;
};

const ProjectListItem: React.FC<{ 
  project: Project; 
  isSelected: boolean; 
  onClick: () => void 
}> = ({ project, isSelected, onClick }) => (
  <div 
    onClick={onClick}
    className={`group cursor-pointer p-5 rounded-[1.5rem] border transition-all duration-300 relative overflow-hidden ${
      isSelected 
        ? 'bg-white border-indigo-500 shadow-xl shadow-indigo-100 ring-1 ring-indigo-500/10' 
        : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-lg hover:shadow-slate-200/50'
    }`}
  >
    <div className="flex justify-between items-start mb-4">
      <StatusBadge status={project.status} />
      <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{project.id}</span>
    </div>
    <h4 className={`text-lg font-black tracking-tight leading-tight transition-colors ${isSelected ? 'text-indigo-600' : 'text-slate-900'} line-clamp-2`}>
      {project.name}
    </h4>
    <p className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-2 font-bold uppercase tracking-tight">
      <MapPin size={12} className="text-indigo-500" /> {project.location.split(',')[1] || project.location}
    </p>
    
    <div className="mt-6 flex items-center gap-3">
      <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
        <div 
          className={`h-full rounded-full transition-all duration-1000 shadow-sm ${
            project.status === 'Critical' ? 'bg-rose-500' : 
            project.status === 'Delayed' ? 'bg-amber-500' : 'bg-emerald-500'
          }`} 
          style={{ width: `${project.progress}%` }}
        ></div>
      </div>
      <span className="text-xs font-black text-slate-900">{project.progress}%</span>
    </div>
  </div>
);

const ProjectsView: React.FC<ProjectsViewProps> = ({ role = UserRole.ADMIN }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [aiSummary, setAiSummary] = useState<string>('');
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const isAdmin = role === UserRole.ADMIN;
  
  // Simulation: Manager sees only first 2 projects they are "assigned" to
  const visibleProjects = isAdmin 
    ? MOCK_PROJECTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : MOCK_PROJECTS.slice(0, 2).filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleProjectClick = async (project: Project) => {
    setSelectedProject(project);
    setIsSummaryLoading(true);
    setAiSummary('');
    
    const summary = await generateProjectSummary(project, [
      { id: '1', projectId: project.id, date: '2024-05-20', activities: ['Slab Casting', 'Electrical Conduit'], issues: 'Labor shortage', photos: [], manpowerCount: 45 }
    ]);
    setAiSummary(summary);
    setIsSummaryLoading(false);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-full max-h-[calc(100vh-140px)] animate-in fade-in duration-500">
      {/* Left Sidebar: Project List */}
      <div className="w-full lg:w-96 flex flex-col gap-6 overflow-hidden">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="font-black text-slate-900 text-2xl tracking-tight">Site Manifest</h3>
            <span className="text-[10px] font-black bg-slate-200 text-slate-600 px-3 py-1 rounded-full uppercase tracking-widest">{visibleProjects.length} Active</span>
          </div>
          
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Filter sites..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-bold text-slate-700 placeholder:text-slate-400 shadow-sm"
            />
          </div>

          {isAdmin && (
            <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-3 group">
               <Plus size={20} className="group-hover:rotate-90 transition-transform" />
               Register New Site
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar pb-8">
          {visibleProjects.map((p) => (
            <ProjectListItem 
              key={p.id} 
              project={p} 
              isSelected={selectedProject?.id === p.id} 
              onClick={() => handleProjectClick(p)} 
            />
          ))}
          {visibleProjects.length === 0 && (
            <div className="py-12 text-center bg-slate-100/50 rounded-3xl border border-dashed border-slate-200">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">No matching sites</p>
            </div>
          )}
        </div>
      </div>

      {/* Main Panel: Details */}
      <div className="flex-1 bg-white rounded-[2.5rem] border border-slate-200 shadow-xl flex flex-col overflow-hidden">
        {selectedProject ? (
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {/* Header Section */}
            <div className="p-10 border-b border-slate-100 bg-slate-50/30">
              <div className="flex flex-col md:flex-row justify-between items-start gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <StatusBadge status={selectedProject.status} />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Telemetry Ref: {selectedProject.id}</span>
                  </div>
                  <h2 className="text-4xl font-black text-slate-900 tracking-tighter leading-tight">{selectedProject.name}</h2>
                  <div className="flex flex-wrap items-center gap-6 mt-6">
                    <p className="text-slate-500 text-sm flex items-center gap-2 font-bold uppercase tracking-tight">
                      <MapPin size={18} className="text-indigo-500" /> {selectedProject.location}
                    </p>
                    <div className="h-5 w-px bg-slate-200 hidden sm:block"></div>
                    <p className="text-slate-500 text-sm flex items-center gap-2 font-bold uppercase tracking-tight">
                      <Calendar size={18} className="text-indigo-500" /> Commenced {selectedProject.startDate}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button className="p-4 bg-white border border-slate-200 text-slate-600 rounded-2xl hover:bg-slate-50 transition-colors shadow-sm">
                    <Maximize2 size={20} />
                  </button>
                  <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-600 transition-all flex items-center gap-3 shadow-xl shadow-slate-200 active:scale-95">
                    <FileDown size={20} />
                    Export Dossier
                  </button>
                </div>
              </div>

              {/* Quick KPI Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
                {[
                  { label: 'Capital Utilized', value: `₹${(selectedProject.spent / 10000000).toFixed(1)} Cr`, icon: TrendingUp, color: 'text-indigo-600' },
                  { label: 'Site Custodian', value: selectedProject.engineer, icon: User, color: 'text-blue-600' },
                  { label: 'Tele-Progress', value: `${selectedProject.progress}%`, icon: Activity, color: 'text-emerald-600' },
                  { label: 'Live Manpower', value: '42 Active', icon: Users, color: 'text-violet-600' }
                ].map((kpi, i) => (
                  <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex items-center gap-4 hover:border-indigo-200 transition-colors group">
                    <div className={`p-3 rounded-xl bg-slate-50 ${kpi.color} group-hover:scale-110 transition-transform`}>
                      <kpi.icon size={22} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.1em] mb-0.5">{kpi.label}</p>
                      <p className="text-base font-black text-slate-900">{kpi.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-10">
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
                {/* Insights and Visuals (Col 7) */}
                <div className="xl:col-span-7 space-y-10">
                  {/* AI Summary Card */}
                  <div className="bg-slate-950 text-white p-8 rounded-[2rem] relative overflow-hidden shadow-2xl shadow-slate-950/20 group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="font-black text-xl flex items-center gap-3">
                          <div className="p-2 bg-indigo-600 rounded-xl">
                            <Info size={20} className="text-white" />
                          </div>
                          Site Health Intelligence
                        </h3>
                        <span className="text-[10px] font-black bg-white/10 px-3 py-1.5 rounded-full uppercase tracking-[0.2em] text-indigo-400 border border-white/5">Neural Analysis</span>
                      </div>
                      {isSummaryLoading ? (
                        <div className="flex items-center gap-4 py-4">
                          <div className="animate-spin h-6 w-6 border-[3px] border-indigo-500 border-t-white rounded-full"></div>
                          <p className="text-indigo-400 text-sm font-black uppercase tracking-widest animate-pulse">Running advanced diagnostic kernels...</p>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          <p className="text-slate-300 text-lg leading-relaxed font-medium">
                            {aiSummary}
                          </p>
                          <div className="flex flex-col gap-3 pt-4 border-t border-white/5">
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                               <span className="text-indigo-400">Site Efficiency Index</span>
                               <span className="text-emerald-400">8.5 / 10.0</span>
                            </div>
                            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(52,211,153,0.5)] w-[85%]"></div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Site Visuals */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-black text-slate-900 flex items-center gap-3">
                        <Layers size={22} className="text-indigo-600" />
                        Logistics Visual Logs
                      </h3>
                      <button className="text-xs font-black text-indigo-600 uppercase tracking-widest hover:underline decoration-2 underline-offset-4">Browse Archive</button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className="group relative aspect-[4/3] rounded-3xl overflow-hidden border-4 border-white cursor-pointer shadow-lg">
                          <img 
                            src={`https://picsum.photos/seed/site-log-${selectedProject.id}-${i}/400/300`} 
                            alt="Site log"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                            <p className="text-white text-[10px] font-black uppercase tracking-widest mb-1">DPR Snap: Sector 4</p>
                            <p className="text-indigo-400 text-[9px] font-bold">22 May • 11:45 AM</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tasks and Operations (Col 5) */}
                <div className="xl:col-span-5 space-y-10">
                  <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm p-8">
                    <TaskModule projectId={selectedProject.id} />
                  </div>

                  {/* Site Issues / Critical Alerts */}
                  <div className="bg-rose-50/50 rounded-[2rem] border-2 border-rose-100 p-8">
                    <h3 className="font-black text-rose-950 mb-6 flex items-center gap-3 uppercase text-xs tracking-[0.2em]">
                      <AlertCircle size={20} className="text-rose-500" />
                      Critical Site Obstructions
                    </h3>
                    <div className="space-y-4">
                      <div className="bg-white p-5 rounded-2xl border border-rose-200 shadow-sm flex gap-4 items-start group hover:border-rose-400 transition-colors">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500 mt-2 shrink-0 animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.6)]"></div>
                        <p className="text-sm text-slate-800 font-bold leading-relaxed">Labor count is 15% below target for structural works. Impacting slab schedule by approx 48h.</p>
                      </div>
                      <div className="bg-white/50 p-4 rounded-2xl border border-rose-100 flex gap-4 items-start opacity-60">
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-300 mt-2 shrink-0"></div>
                        <p className="text-xs text-slate-500 font-bold italic">Resolved: Power backup failure during night shift corrected by GenSet 2.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-16 text-center bg-slate-50/10">
            <div className="relative mb-10">
              <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-3xl opacity-50 scale-150 animate-pulse"></div>
              <div className="relative w-32 h-32 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-2xl flex items-center justify-center text-indigo-600">
                <HardHat size={56} strokeWidth={1.5} />
              </div>
            </div>
            <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Site Intelligence Manifest</h3>
            <p className="text-base max-w-md mt-4 text-slate-500 font-medium leading-relaxed">
              Select a construction project from the registry to initialize neural telemetry analysis, real-time site synchronization, and automated health forecasting.
            </p>
            {isAdmin && (
               <button className="mt-10 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100">
                 Create Project Entry
               </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsView;
