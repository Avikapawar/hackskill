
import React from 'react';
import { UserRole } from '../types';

interface SidebarProps {
  role: UserRole;
  setRole: (role: UserRole) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ role, setRole, activeTab, setActiveTab }) => {
  const navItems = role === UserRole.BRAND 
    ? [
        { id: 'profile', name: 'Brand Intelligence', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1' },
        { id: 'matches', name: 'Partner Discovery', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' },
      ]
    : [
        { id: 'profile', name: 'Creator Profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
        { id: 'matches', name: 'Deal Discovery', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
      ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-[#071421] flex flex-col z-50 border-r border-white/5">
      <div className="p-10 mb-8">
        <div className="flex items-center gap-3 group cursor-default">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 transition-transform duration-500 group-hover:rotate-12">
            <span className="font-black text-lg">A</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight leading-none">Alliance <span className="text-blue-400">AI</span></h1>
            <p className="text-[10px] text-slate-500 font-black tracking-[0.2em] uppercase mt-1">Partnership Hub</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        <p className="px-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Workspace</p>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-4 px-6 py-3.5 rounded-xl transition-all duration-300 group ${
              activeTab === item.id 
                ? 'bg-blue-600/10 text-white border border-blue-500/20 shadow-sm shadow-blue-500/5' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <svg className={`w-5 h-5 transition-colors ${activeTab === item.id ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
            </svg>
            <span className="font-semibold text-sm tracking-tight">{item.name}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-white/5">
        <div className="px-6 py-4 bg-white/5 rounded-2xl border border-white/5 mb-6">
          <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-2">Portal Access</p>
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${role === UserRole.BRAND ? 'bg-blue-500' : 'bg-cyan-500'} animate-pulse`}></div>
            <span className="text-sm font-bold text-slate-200">{role === UserRole.BRAND ? 'Enterprise Brand' : 'Verified Creator'}</span>
          </div>
        </div>
        
        <button 
          onClick={() => setRole(UserRole.UNSET)}
          className="w-full flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-300 font-bold text-sm border border-transparent hover:border-red-500/20"
        >
          <span>Logout Portfolio</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7" />
          </svg>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
