
import React, { useState, useEffect } from 'react';
import { HardHat, Lock, Mail, Eye, EyeOff, ArrowRight, ShieldCheck, Zap, BarChart3, Globe } from 'lucide-react';
import { UserRole } from '../types';

interface LoginProps {
  onLogin: (role: UserRole) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    { icon: Zap, text: "AI-Powered Site Insights", sub: "Automated DPR summaries & health scores" },
    { icon: Globe, text: "Offline-First Workflow", sub: "Seamless data sync for remote locations" },
    { icon: ShieldCheck, text: "GST & Compliance Ready", sub: "Audit-ready reports in one click" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      let role = UserRole.ADMIN;
      if (email.includes('manager')) role = UserRole.MANAGER;
      if (email.includes('viewer')) role = UserRole.VIEWER;
      onLogin(role);
      setIsLoading(false);
    }, 1200);
  };

  const handleQuickLogin = (role: UserRole) => {
    setEmail(role.toLowerCase() + '@nirmaan.flow');
    setPassword('demo1234');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 md:p-8 relative overflow-hidden font-sans">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Blueprint Grid */}
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: `radial-gradient(#fff 1px, transparent 1px), linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)`, 
                     backgroundSize: '40px 40px, 40px 40px, 40px 40px' }}></div>
        
        {/* Animated Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600 rounded-full blur-[140px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600 rounded-full blur-[120px] opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="w-full max-w-5xl z-10 grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/20">
        
        {/* Left Side: Brand & Feature Showcase */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-slate-900 text-white relative">
          <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
            <BarChart3 size={400} className="absolute -bottom-20 -right-20 text-white rotate-12" />
          </div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-3 mb-12">
              <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <HardHat size={20} className="text-white" />
              </div>
              <span className="text-2xl font-black tracking-tighter">NirmaanFlow</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-4xl font-black leading-tight tracking-tight">
                Modern Intelligence for <br />
                <span className="text-indigo-400">Indian Construction.</span>
              </h2>
              <p className="text-slate-400 text-lg font-medium max-w-sm">
                Scale your project visibility with the industry's most advanced field management platform.
              </p>
            </div>
          </div>

          <div className="relative z-10">
            <div className="h-24">
              {features.map((feature, idx) => (
                <div 
                  key={idx}
                  className={`flex items-start gap-4 transition-all duration-700 absolute inset-0 ${idx === activeFeature ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
                >
                  <div className="p-3 bg-white/5 rounded-2xl text-indigo-400 border border-white/10">
                    <feature.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{feature.text}</h4>
                    <p className="text-slate-400 text-sm">{feature.sub}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex gap-2 mt-8">
              {features.map((_, idx) => (
                <div key={idx} className={`h-1.5 rounded-full transition-all duration-500 ${idx === activeFeature ? 'w-8 bg-indigo-500' : 'w-2 bg-white/10'}`}></div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-white">
          <div className="mb-10 lg:hidden flex flex-col items-center">
             <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-200 mb-4">
                <HardHat size={24} className="text-white" />
             </div>
             <h1 className="text-2xl font-black text-slate-900 tracking-tighter">NirmaanFlow</h1>
          </div>

          <div className="mb-10">
            <h3 className="text-2xl font-bold text-slate-900">Welcome Back</h3>
            <p className="text-slate-500 font-medium">Please sign in to manage your sites</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Organization Email</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                  <Mail size={20} />
                </div>
                <input 
                  required
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.in"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-semibold text-slate-700 placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Secret Key</label>
                <button type="button" className="text-xs font-black text-indigo-600 hover:text-indigo-700">Trouble Signing In?</button>
              </div>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                  <Lock size={20} />
                </div>
                <input 
                  required
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-semibold text-slate-700 placeholder:text-slate-400"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button 
              disabled={isLoading}
              type="submit" 
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-lg hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-3 group disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-[3px] border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  Access Dashboard
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Access */}
          <div className="mt-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1 h-px bg-slate-100"></div>
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Quick Access Demo</span>
              <div className="flex-1 h-px bg-slate-100"></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => handleQuickLogin(UserRole.ADMIN)}
                className="py-3 px-4 rounded-xl border border-slate-100 text-slate-600 hover:border-indigo-500 hover:text-indigo-600 transition-all font-bold text-xs flex items-center justify-center gap-2 bg-slate-50/50"
              >
                <ShieldCheck size={14} /> Admin
              </button>
              <button 
                onClick={() => handleQuickLogin(UserRole.MANAGER)}
                className="py-3 px-4 rounded-xl border border-slate-100 text-slate-600 hover:border-indigo-500 hover:text-indigo-600 transition-all font-bold text-xs flex items-center justify-center gap-2 bg-slate-50/50"
              >
                <Zap size={14} /> Manager
              </button>
            </div>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6 text-slate-300">
            <span className="text-[10px] font-bold uppercase tracking-widest">ISO 27001 Certified</span>
            <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest">v1.2.0 stable</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
