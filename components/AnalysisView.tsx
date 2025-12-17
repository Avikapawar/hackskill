
import React, { useState } from 'react';
import { MatchResult, UserRole } from '../types';

interface AnalysisViewProps {
  matches: MatchResult[];
  role: UserRole;
  onReset: () => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ matches, role, onReset }) => {
  const [appliedIds, setAppliedIds] = useState<Set<string>>(new Set());

  const handleApply = (id: string) => {
    setAppliedIds(prev => new Set([...prev, id]));
  };

  return (
    <div className="space-y-12 animate-fade-in">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-blue-600/10 rounded-full border border-blue-500/20 mb-6">
            <span className="w-2 h-2 bg-blue-600 rounded-full shadow-[0_0_8px_rgba(37,99,235,0.8)]"></span>
            <span className="text-[10px] font-black text-blue-400 tracking-[0.3em] uppercase">Strategic Alignment Report</span>
          </div>
          <h2 className="text-5xl font-extrabold text-white tracking-tighter leading-none mb-3">
            {role === UserRole.BRAND ? 'Tier-1 Alliances' : 'Enterprise Deals'}
          </h2>
          <p className="text-slate-400 text-lg font-medium">
            Intelligence-filtered partners prioritized by brand DNA harmony.
          </p>
        </div>
        <button onClick={onReset} className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-bold hover:bg-white/10 transition-all flex items-center gap-2 group">
          <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10 19l-7-7m0 0l7-7m-7 7h18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          New Strategy
        </button>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        {matches.map((match, idx) => (
          <div 
            key={match.id} 
            className="premium-card p-10 flex flex-col gap-10 group relative overflow-hidden"
            style={{ animationDelay: `${idx * 150}ms` }}
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-3xl bg-slate-900 shadow-xl flex items-center justify-center text-white text-4xl font-black group-hover:scale-110 transition-transform duration-500">
                  {match.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">{match.name}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Optimized Partnership</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="relative w-20 h-20 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="40" cy="40" r="34" stroke="#F1F5F9" strokeWidth="6" fill="transparent" />
                    <circle
                      cx="40" cy="40" r="34"
                      stroke="#2563EB" strokeWidth="6" fill="transparent"
                      strokeDasharray={213.62}
                      strokeDashoffset={213.62 - (213.62 * match.matchScore) / 100}
                      className="transition-all duration-1000 ease-out delay-500"
                    />
                  </svg>
                  <span className="absolute text-base font-black text-slate-900">{match.matchScore}%</span>
                </div>
                <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mt-2">Alignment</p>
              </div>
            </div>

            <div className="space-y-10">
              <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  Strategic Rationale
                </h4>
                <p className="text-slate-800 leading-relaxed font-bold text-xl">{match.explanation}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-slate-100 pt-10">
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Visual DNA</h4>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed italic">{match.visualStrategy}</p>
                </div>
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Campaign Hooks</h4>
                  <ul className="space-y-3">
                    {match.captions.slice(0, 2).map((cap, i) => (
                      <li key={i} className="flex gap-3">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></div>
                        <p className="text-sm text-slate-700 font-medium italic">"{cap}"</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-5">Draft Proposal</h4>
                <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm text-sm text-slate-700 leading-relaxed font-mono">
                  {match.outreachMessage}
                </div>
              </div>
            </div>

            <button
              onClick={() => handleApply(match.id)}
              disabled={appliedIds.has(match.id)}
              className={`w-full py-5 rounded-2xl font-black text-xl tracking-tight transition-all duration-300 shadow-xl ${
                appliedIds.has(match.id)
                  ? 'bg-blue-900 text-white shadow-none opacity-50'
                  : 'bg-slate-900 hover:bg-black text-white'
              }`}
            >
              {appliedIds.has(match.id) ? 'Alliance Transmitted' : role === UserRole.BRAND ? 'Initiate Strategic Alliance' : 'Secure Enterprise Deal'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnalysisView;
