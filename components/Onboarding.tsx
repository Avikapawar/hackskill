
import React from 'react';
import { UserRole } from '../types';

interface OnboardingProps {
  onSelect: (role: UserRole) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onSelect }) => {
  return (
    <div className="min-h-screen bg-[#0B1C2D] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Dynamic Background Effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[140px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/10 rounded-full blur-[120px]"></div>

      <div className="max-w-4xl w-full relative z-10 text-center animate-entrance">
        <header className="mb-20">
          <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-blue-500/10 rounded-full border border-blue-500/20 mb-8">
            <span className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]"></span>
            <span className="text-[10px] font-black text-blue-400 tracking-[0.3em] uppercase">Enterprise Strategic Network</span>
          </div>
          <h1 className="text-7xl font-extrabold text-white mb-8 tracking-tighter leading-[0.95]">
            Alliance <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">AI</span>
          </h1>
          <p className="text-2xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
            Proprietary alignment logic for high-fidelity partnerships between brands and the world's best creators.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-10 px-6">
          <button
            onClick={() => onSelect(UserRole.BRAND)}
            className="group relative bg-[#0F2A44]/50 backdrop-blur-xl p-14 rounded-[3rem] text-left transition-all duration-500 hover:scale-[1.05] hover:bg-[#153a5e] border border-white/5 hover:border-blue-500/40 shadow-2xl"
          >
            <div className="bg-blue-600/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-10 border border-blue-500/30 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-lg">
              <svg className="w-8 h-8 text-blue-400 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">Enterprise Brand</h2>
            <p className="text-slate-400 text-lg leading-relaxed">Scale your reach with AI-filtered partners aligned with your core values and ROI targets.</p>
            <div className="mt-8 flex items-center gap-2 text-blue-400 font-bold group-hover:translate-x-2 transition-transform">
              <span>Enter Portal</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 7l5 5m0 0l-5 5m5-5H6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </button>

          <button
            onClick={() => onSelect(UserRole.CREATOR)}
            className="group relative bg-[#0F2A44]/50 backdrop-blur-xl p-14 rounded-[3rem] text-left transition-all duration-500 hover:scale-[1.05] hover:bg-[#153a5e] border border-white/5 hover:border-cyan-500/40 shadow-2xl"
          >
            <div className="bg-cyan-600/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-10 border border-cyan-500/30 group-hover:bg-cyan-600 group-hover:text-white transition-all duration-500 shadow-lg">
              <svg className="w-8 h-8 text-cyan-400 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">Verified Creator</h2>
            <p className="text-slate-400 text-lg leading-relaxed">Unlock premium sponsorship opportunities tailored to your niche and audience DNA.</p>
            <div className="mt-8 flex items-center gap-2 text-cyan-400 font-bold group-hover:translate-x-2 transition-transform">
              <span>Enter Studio</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 7l5 5m0 0l-5 5m5-5H6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
