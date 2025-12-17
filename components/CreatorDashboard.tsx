
import React from 'react';
import { CreatorProfile } from '../types';

interface CreatorDashboardProps {
  profile: CreatorProfile;
  setProfile: (profile: CreatorProfile) => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
}

const CreatorDashboard: React.FC<CreatorDashboardProps> = ({ profile, setProfile, onAnalyze, isAnalyzing }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  const togglePlatform = (platform: string) => {
    const current = profile.platforms;
    const next = current.includes(platform) 
      ? current.filter(p => p !== platform) 
      : [...current, platform];
    setProfile({ ...profile, platforms: next });
  };

  return (
    <div className="space-y-12 animate-entrance">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="max-w-2xl">
          <h2 className="text-5xl font-extrabold text-white tracking-tight mb-3">Portfolio Intel</h2>
          <p className="text-slate-400 text-lg font-medium leading-relaxed">Refine your creator profile to attract premium enterprise partnerships.</p>
        </div>
        <button
          onClick={onAnalyze}
          disabled={isAnalyzing}
          className="btn-action px-10 py-4 rounded-2xl font-bold flex items-center gap-3 disabled:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isAnalyzing ? (
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
            </svg>
          ) : (
            <svg className="w-5 h-5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          )}
          <span>{isAnalyzing ? 'Mapping Potential...' : 'Discovery Partners'}</span>
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <section className="saas-card group">
          <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3">
            <span className="w-2 h-6 bg-blue-600 rounded-full"></span>
            Creator Identity
          </h3>
          <div className="space-y-6">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Professional Handle</label>
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                placeholder="e.g. Alex Creative"
                className="w-full input-field font-semibold"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Core Niche</label>
              <input
                type="text"
                name="niche"
                value={profile.niche}
                onChange={handleChange}
                placeholder="e.g. Digital Nomads & Tech"
                className="w-full input-field font-semibold"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Visual Style & Ethos</label>
              <textarea
                name="style"
                value={profile.style}
                onChange={handleChange}
                rows={4}
                placeholder="Describe your storytelling aesthetic..."
                className="w-full input-field font-semibold resize-none"
              />
            </div>
          </div>
        </section>

        <section className="saas-card group">
          <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3">
            <span className="w-2 h-6 bg-cyan-500 rounded-full"></span>
            Audience Metrics
          </h3>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Verified Reach</label>
                <input
                  type="text"
                  name="followers"
                  value={profile.followers}
                  onChange={handleChange}
                  placeholder="e.g. 150k+"
                  className="w-full input-field font-semibold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Engagement Factor</label>
                <input
                  type="text"
                  name="engagement"
                  value={profile.engagement}
                  onChange={handleChange}
                  placeholder="e.g. 4.2%"
                  className="w-full input-field font-semibold"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Demographic Profile</label>
              <input
                type="text"
                name="audienceDemographics"
                value={profile.audienceDemographics}
                onChange={handleChange}
                placeholder="e.g. 70% Female, 18-35, Global"
                className="w-full input-field font-semibold"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Active Platforms</label>
              <div className="flex flex-wrap gap-2 mt-2">
                {['TikTok', 'Instagram', 'YouTube', 'Twitch'].map(plat => (
                  <button
                    key={plat}
                    onClick={() => togglePlatform(plat)}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${
                      profile.platforms.includes(plat)
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 scale-105'
                        : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                    }`}
                  >
                    {plat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="saas-card lg:col-span-2 group">
          <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3">
            <span className="w-2 h-6 bg-indigo-600 rounded-full"></span>
            Alignment Preferences
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Rate Expectations</label>
                <input
                  type="text"
                  name="budgetExpectation"
                  value={profile.budgetExpectation}
                  onChange={handleChange}
                  placeholder="e.g. $2k - $10k per Integration"
                  className="w-full input-field font-semibold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Ideal Brand Ecosystems</label>
                <input
                  type="text"
                  name="interestedIn"
                  value={profile.interestedIn}
                  onChange={handleChange}
                  placeholder="e.g. Luxury Travel, Premium Auto"
                  className="w-full input-field font-semibold"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Partnership Logic & Terms</label>
              <textarea
                name="preferences"
                value={profile.preferences}
                onChange={handleChange}
                rows={5}
                placeholder="Mention specific alignment needs or long-term interest..."
                className="w-full input-field font-semibold resize-none"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CreatorDashboard;
