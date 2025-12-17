
import React, { useState, useMemo } from 'react';
import { BrandProfile } from '../types';

interface BrandDashboardProps {
  profile: BrandProfile;
  setProfile: (profile: BrandProfile) => void;
  onAnalyze: (data?: BrandProfile) => void;
  isAnalyzing: boolean;
}

type Workflow = 'selection' | 'manual' | 'ai-form' | 'loading';

interface Creator {
  id: string;
  name: string;
  niche: string;
  platforms: string[];
  followers: string;
  engagement: string;
  style: string;
  audience: string;
  budget: string;
}

const MOCK_CREATORS: Creator[] = [
  { id: '1', name: 'Sophia Vision', niche: 'Luxury Travel', platforms: ['Instagram', 'YouTube'], followers: '850k', engagement: '4.8%', style: 'Cinematic, High-Contrast', audience: '25-40, Global', budget: '$$$' },
  { id: '2', name: 'Tech Titan', niche: 'Consumer Tech', platforms: ['TikTok', 'YouTube'], followers: '1.2M', engagement: '6.2%', style: 'Minimalist, Fast-Paced', audience: '18-30, USA', budget: '$$$$' },
  { id: '3', name: 'Green Life', niche: 'Sustainability', platforms: ['Instagram', 'TikTok'], followers: '240k', engagement: '7.5%', style: 'Organic, Warm', audience: '20-35, Europe', budget: '$$' },
  { id: '4', name: 'Elite Athlete', niche: 'Performance Fitness', platforms: ['Instagram', 'YouTube'], followers: '500k', engagement: '5.1%', style: 'Bold, Energetic', audience: '18-45, Global', budget: '$$$' },
  { id: '5', name: 'The Minimalist', niche: 'Interior Design', platforms: ['Pinterest', 'Instagram'], followers: '150k', engagement: '3.9%', style: 'Clean, Architectural', audience: '25-50, USA', budget: '$' },
  { id: '6', name: 'Street Pulse', niche: 'Streetwear', platforms: ['TikTok', 'Instagram'], followers: '2.1M', engagement: '8.4%', style: 'Urban, Gritty', audience: '16-24, USA', budget: '$$$$' },
];

const BrandDashboard: React.FC<BrandDashboardProps> = ({ profile, setProfile, onAnalyze, isAnalyzing }) => {
  const [workflow, setWorkflow] = useState<Workflow>('selection');
  const [step, setStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [shortlist, setShortlist] = useState<Set<string>>(new Set());

  // Manual Discovery logic
  const filteredCreators = useMemo(() => {
    return MOCK_CREATORS.filter(c => {
      const matchesQuery = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.niche.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPlatform = selectedPlatforms.length === 0 || selectedPlatforms.some(p => c.platforms.includes(p));
      return matchesQuery && matchesPlatform;
    });
  }, [searchQuery, selectedPlatforms]);

  const toggleShortlist = (id: string) => {
    setShortlist(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  const toggleTargetPlatform = (platform: string) => {
    const current = profile.platforms;
    const next = current.includes(platform) ? current.filter(p => p !== platform) : [...current, platform];
    setProfile({ ...profile, platforms: next });
  };

  if (isAnalyzing || workflow === 'loading') {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center animate-fade-in">
        <div className="relative w-48 h-48 mb-8 border-2 border-blue-900/20 rounded-[2.5rem] flex items-center justify-center overflow-hidden">
          <div className="scan-line"></div>
          <svg className="w-20 h-20 text-blue-600 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.022.547l-2.387 2.387a2 2 0 002.828 2.828l2.387-2.387a2 2 0 00.547-1.022l.477-2.387a6 6 0 01.517-3.86l.158-.318a6 6 0 00.517-3.86L8.79 6.05a2 2 0 01.547-1.022l2.387-2.387a2 2 0 012.828 2.828l-2.387 2.387a2 2 0 01-1.022.547l-2.387.477a6 6 0 01-3.86-.517l-.318-.158a6 6 0 00-3.86-.517L6.05 8.79a2 2 0 01-1.022-.547l-2.387-2.387a2 2 0 112.828-2.828l2.387 2.387z" />
          </svg>
        </div>
        <h3 className="text-3xl font-extrabold text-white mb-2">Analyzing Strategic Alignment</h3>
        <p className="text-slate-400">Our AI is filtering 2M+ data points for brand harmony...</p>
      </div>
    );
  }

  if (workflow === 'selection') {
    return (
      <div className="space-y-16 animate-fade-in">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-6xl font-black text-white tracking-tight mb-4">Discovery Engine</h2>
          <p className="text-xl text-slate-400 font-medium">Select your preferred path to enterprise partnerships.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          <div onClick={() => setWorkflow('manual')} className="selection-card p-12 rounded-[2.5rem] text-center flex flex-col items-center">
            <div className="card-icon w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center mb-8 transition-all duration-300">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
            </div>
            <h3 className="text-3xl font-bold mb-4">Manual Selection</h3>
            <p className="text-slate-500 font-medium leading-relaxed">Browse our curated database and apply custom filters to find creators manually.</p>
          </div>

          <div onClick={() => setWorkflow('ai-form')} className="selection-card p-12 rounded-[2.5rem] text-center flex flex-col items-center border-blue-500/20">
            <div className="card-icon w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mb-8 transition-all duration-300">
              <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h3 className="text-3xl font-bold mb-4">AI-Powered Scout</h3>
            <p className="text-slate-500 font-medium leading-relaxed">Let our proprietary intelligence model identify and rank creators based on brand DNA.</p>
          </div>
        </div>
      </div>
    );
  }

  if (workflow === 'manual') {
    return (
      <div className="space-y-10 animate-fade-in">
        <header className="flex justify-between items-center bg-blue-900/10 p-8 rounded-[2.5rem] border border-white/5">
          <div>
            <h2 className="text-4xl font-extrabold text-white">Creator Discovery</h2>
            <p className="text-slate-400 mt-1">Exploring {MOCK_CREATORS.length} verified creators</p>
          </div>
          <button onClick={() => setWorkflow('selection')} className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all font-bold">Back to Engine</button>
        </header>

        <div className="flex flex-col lg:flex-row gap-10">
          <aside className="lg:w-72 space-y-6">
            <div className="premium-card p-8">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Discovery Filters</h4>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-2">Search Handle</label>
                  <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full input-premium py-2 text-sm" placeholder="e.g. Vision" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-3">Platform Focus</label>
                  <div className="space-y-2">
                    {['Instagram', 'TikTok', 'YouTube'].map(p => (
                      <label key={p} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" className="hidden" onChange={() => {
                          setSelectedPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
                        }} />
                        <div className={`w-5 h-5 rounded border-2 transition-all ${selectedPlatforms.includes(p) ? 'bg-blue-600 border-blue-600' : 'border-slate-300'}`}></div>
                        <span className="text-sm font-semibold text-slate-600">{p}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase">
                    <span>Shortlisted</span>
                    <span className="bg-blue-600 text-white px-2 py-0.5 rounded-full">{shortlist.size}</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Fixed: changed filteredMatches to filteredCreators */}
            {filteredCreators.map(creator => (
              <div key={creator.id} className="premium-card p-8 flex flex-col group relative">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-white text-xl font-black">
                      {creator.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900">{creator.name}</h4>
                      <p className="text-sm text-blue-600 font-bold">{creator.niche}</p>
                    </div>
                  </div>
                  <button onClick={() => toggleShortlist(creator.id)} className={`w-10 h-10 rounded-xl transition-all flex items-center justify-center ${shortlist.has(creator.id) ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" /></svg>
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                  <div className="bg-slate-50 p-2 rounded-xl">
                    <p className="text-[10px] font-black text-slate-400 uppercase">Reach</p>
                    <p className="text-sm font-bold text-slate-900">{creator.followers}</p>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-xl">
                    <p className="text-[10px] font-black text-slate-400 uppercase">Eng.</p>
                    <p className="text-sm font-bold text-slate-900">{creator.engagement}</p>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-xl">
                    <p className="text-[10px] font-black text-slate-400 uppercase">Cost</p>
                    <p className="text-sm font-bold text-slate-900">{creator.budget}</p>
                  </div>
                </div>

                <div className="mb-6 space-y-2">
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">
                    <span className="font-bold text-slate-900">Aesthetic:</span> {creator.style}
                  </p>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">
                    <span className="font-bold text-slate-900">Platforms:</span> {creator.platforms.join(', ')}
                  </p>
                </div>

                <button className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-black transition-all">Send Request</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // AI Form workflow
  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <header className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <button onClick={() => setWorkflow('selection')} className="text-slate-400 hover:text-white font-bold text-sm flex items-center gap-2 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Cancel Scout
          </button>
          <div className="text-sm font-black text-blue-400 uppercase tracking-widest">Stage {step} / 3</div>
        </div>
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: `${(step / 3) * 100}%` }}></div>
        </div>
      </header>

      {step === 1 && (
        <section className="premium-card p-12 space-y-10">
          <div>
            <h3 className="text-4xl font-extrabold text-slate-900">Brand Identity</h3>
            <p className="text-slate-500 font-medium mt-2">Map your core organizational values.</p>
          </div>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Entity Name</label>
                <input name="name" value={profile.name} onChange={handleChange} className="w-full input-premium font-semibold" placeholder="e.g. Zenith Athletics" />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Sector</label>
                <input name="industry" value={profile.industry} onChange={handleChange} className="w-full input-premium font-semibold" placeholder="e.g. Luxury Tech" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Brand Vision</label>
              <textarea name="values" value={profile.values} onChange={handleChange} rows={4} className="w-full input-premium font-semibold resize-none" placeholder="Describe your brand voice..." />
            </div>
          </div>
          <button onClick={() => setStep(2)} className="w-full btn-blue py-5 rounded-2xl font-bold text-lg">Next: Campaign Scope</button>
        </section>
      )}

      {step === 2 && (
        <section className="premium-card p-12 space-y-10">
          <div>
            <h3 className="text-4xl font-extrabold text-slate-900">Campaign Scope</h3>
            <p className="text-slate-500 font-medium mt-2">Define your discovery parameters.</p>
          </div>
          <div className="space-y-8">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Ecosystem Focus</label>
              <div className="flex flex-wrap gap-3">
                {['Instagram', 'TikTok', 'YouTube', 'LinkedIn'].map(p => (
                  <button key={p} onClick={() => toggleTargetPlatform(p)} className={`px-6 py-3 rounded-xl text-xs font-bold transition-all ${profile.platforms.includes(p) ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-100 text-slate-500'}`}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Budget Target</label>
                <input name="budgetRange" value={profile.budgetRange} onChange={handleChange} className="w-full input-premium font-semibold" placeholder="$10k - $50k" />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Window</label>
                <input name="timeline" value={profile.timeline} onChange={handleChange} className="w-full input-premium font-semibold" placeholder="Q1 2025" />
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button onClick={() => setStep(1)} className="flex-1 bg-slate-100 py-5 rounded-2xl font-bold text-slate-600">Back</button>
            <button onClick={() => setStep(3)} className="flex-[2] btn-blue py-5 rounded-2xl font-bold text-lg">Next: AI Calibration</button>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="premium-card p-12 space-y-10">
          <div>
            <h3 className="text-4xl font-extrabold text-slate-900">Calibration</h3>
            <p className="text-slate-500 font-medium mt-2">Enhance model accuracy with history.</p>
          </div>
          <div className="space-y-6">
            <textarea name="collabHistory" value={profile.collabHistory} onChange={handleChange} rows={6} className="w-full input-premium font-semibold resize-none" placeholder="Past collaboration insights..." />
          </div>
          <div className="flex gap-4">
            <button onClick={() => setStep(2)} className="flex-1 bg-slate-100 py-5 rounded-2xl font-bold text-slate-600">Back</button>
            <button onClick={() => { setWorkflow('loading'); onAnalyze(profile); }} className="flex-[2] btn-blue py-5 rounded-2xl font-bold text-lg">Launch AI Intelligence</button>
          </div>
        </section>
      )}
    </div>
  );
};

export default BrandDashboard;
