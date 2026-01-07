
import React from 'react';
import { MOCK_MATERIAL_REQUESTS } from '../constants';
import { Check, X, Clock, FileText, Package, Plus, ClipboardList, TrendingDown, TrendingUp, AlertCircle, ShoppingCart, Loader2 } from 'lucide-react';

const MaterialsView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">Procurement & Store Room</h3>
          <p className="text-slate-500 font-medium">Monitor indents, track deliveries, and manage critical stock levels.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white text-slate-700 border border-slate-200 px-5 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm">
            <ClipboardList size={18} />
            Stock Ledger
          </button>
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-indigo-700 transition-all font-black shadow-lg shadow-indigo-100 active:scale-95">
            <Plus size={18} />
            New Purchase Order
          </button>
        </div>
      </div>

      {/* Real-time Inventory Levels */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { item: 'OPC Cement', level: '1,240 Bags', status: 'Healthy', trend: '+12%', color: 'emerald' },
          { item: 'TMT Steel 12mm', level: '4.2 Tons', status: 'Low Stock', trend: '-8%', color: 'rose' },
          { item: 'Coarse Sand', level: '850 Cu.ft', status: 'Healthy', trend: '+2%', color: 'emerald' },
          { item: 'Red Bricks', level: '2,400 Pcs', status: 'Reorder', trend: '-15%', color: 'amber' },
        ].map((stock, i) => (
          <div key={i} className="bg-white p-5 rounded-[1.5rem] border border-slate-200 shadow-sm relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-16 h-16 bg-${stock.color}-50 rounded-full -mr-8 -mt-8 opacity-50`}></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stock.item}</p>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  stock.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' : 
                  stock.color === 'rose' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                }`}>
                  {stock.status}
                </span>
              </div>
              <h4 className="text-xl font-black text-slate-900">{stock.level}</h4>
              <div className="flex items-center gap-1 mt-1">
                {stock.trend.startsWith('+') ? <TrendingUp size={12} className="text-emerald-500" /> : <TrendingDown size={12} className="text-rose-500" />}
                <span className={`text-xs font-bold ${stock.trend.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'}`}>{stock.trend} this week</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Active Indents & Requests */}
        <div className="xl:col-span-8 space-y-4">
          <div className="flex items-center justify-between mb-2 px-1">
            <h4 className="font-black text-slate-800 uppercase tracking-widest text-xs">Active Site Indents</h4>
            <span className="text-[10px] font-bold text-indigo-600 hover:underline cursor-pointer">View Indent Archive</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {MOCK_MATERIAL_REQUESTS.map((req) => (
              <div key={req.id} className="bg-white border border-slate-200 rounded-3xl shadow-sm p-6 relative overflow-hidden group hover:border-indigo-200 transition-all hover:shadow-md">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-50 rounded-2xl text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors border border-slate-100">
                      <Package size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{req.itemName}</h4>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{req.id} • Indent</p>
                    </div>
                  </div>
                  <div className={`px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                    req.status === 'Pending' ? 'bg-amber-50 text-amber-700 border border-amber-100' : 
                    req.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-rose-50 text-rose-700'
                  }`}>
                    {req.status}
                  </div>
                </div>

                <div className="bg-slate-50/50 rounded-2xl p-4 mb-6 border border-slate-100">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1">Site Delivery</p>
                      <p className="text-sm font-bold text-slate-800 truncate">{req.siteName}</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1">Quantity</p>
                      <p className="text-sm font-bold text-slate-800">{req.quantity} {req.unit}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img src={`https://picsum.photos/seed/${req.requestedBy}/32/32`} className="w-6 h-6 rounded-full border border-white shadow-sm" alt="" />
                    <span className="text-[10px] font-bold text-slate-500">{req.requestedBy.split(' ')[0]} requested 2h ago</span>
                  </div>
                  <div className="flex gap-2">
                    {req.status === 'Pending' ? (
                      <>
                        <button className="p-2.5 bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all border border-rose-100 shadow-sm">
                          <X size={16} />
                        </button>
                        <button className="p-2.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white rounded-xl transition-all border border-emerald-100 shadow-sm">
                          <Check size={16} />
                        </button>
                      </>
                    ) : (
                      <button className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-black uppercase hover:bg-indigo-100 transition-all">Track Order</button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Procurement Insights Sidebar */}
        <div className="xl:col-span-4 space-y-6">
          <div className="bg-indigo-950 rounded-3xl p-6 text-white relative overflow-hidden shadow-xl shadow-indigo-900/10">
            <div className="relative z-10">
              <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                <ShoppingCart className="text-indigo-400" size={20} />
                Market Trends (Cement)
              </h4>
              <p className="text-indigo-200 text-xs font-medium mb-6 leading-relaxed">
                OPC prices are expected to rise by 4-6% next week due to logistics disruption. We recommend advancing bulk purchase orders.
              </p>
              <div className="space-y-3">
                <div className="bg-white/5 border border-white/10 p-3 rounded-2xl flex justify-between items-center">
                  <span className="text-xs font-bold">UltraTech (53G)</span>
                  <span className="text-xs font-black text-rose-400">↑ ₹425/bag</span>
                </div>
                <div className="bg-white/5 border border-white/10 p-3 rounded-2xl flex justify-between items-center">
                  <span className="text-xs font-bold">ACC Suraksha</span>
                  <span className="text-xs font-black text-emerald-400">↓ ₹410/bag</span>
                </div>
              </div>
              <button className="w-full mt-6 py-3 bg-indigo-500 hover:bg-indigo-400 rounded-2xl font-black text-xs uppercase tracking-widest transition-all">
                View Price Index
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <h4 className="font-black text-slate-800 text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
              <Loader2 className="animate-spin text-indigo-500" size={16} />
              Incoming Deliveries
            </h4>
            <div className="space-y-4">
              {[
                { item: 'Course Aggregates', site: 'Ganga Phase 1', eta: '45 mins', qty: '2 Trucks' },
                { item: 'Structural Steel', site: 'Metropark', eta: 'Tomorrow', qty: '12 Tons' }
              ].map((delivery, i) => (
                <div key={i} className="flex gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                    <Package size={18} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900">{delivery.item}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">{delivery.site}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-black text-indigo-600 uppercase tracking-tighter">{delivery.eta}</p>
                    <p className="text-[10px] text-slate-400 font-bold">{delivery.qty}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaterialsView;
