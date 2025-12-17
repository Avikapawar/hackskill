
import React, { useState } from 'react';
import { UserRole, AppState, BrandProfile, CreatorProfile } from './types';
import Sidebar from './components/Sidebar';
import Onboarding from './components/Onboarding';
import BrandDashboard from './components/BrandDashboard';
import CreatorDashboard from './components/CreatorDashboard';
import AnalysisView from './components/AnalysisView';
import { getMatches } from './services/geminiService';

const INITIAL_BRAND: BrandProfile = {
  name: '',
  industry: '',
  values: '',
  targetAudience: '',
  platforms: [],
  contentFormat: '',
  goals: '',
  budgetRange: '',
  timeline: '',
  creatorPreferences: '',
  collabHistory: ''
};

const INITIAL_CREATOR: CreatorProfile = {
  name: '',
  niche: '',
  style: '',
  platforms: [],
  followers: '',
  engagement: '',
  audienceDemographics: '',
  preferences: '',
  budgetExpectation: '',
  interestedIn: ''
};

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    role: UserRole.UNSET,
    brandProfile: INITIAL_BRAND,
    creatorProfile: INITIAL_CREATOR,
    matches: [],
    isAnalyzing: false,
    history: []
  });

  const [activeTab, setActiveTab] = useState('profile');

  const setRole = (role: UserRole) => {
    setState(prev => ({ ...prev, role }));
    setActiveTab('profile');
  };

  const handleAnalyze = async () => {
    setState(prev => ({ ...prev, isAnalyzing: true }));
    
    try {
      const results = await getMatches(
        state.role,
        state.role === UserRole.BRAND ? state.brandProfile : state.creatorProfile
      );
      setState(prev => ({ ...prev, matches: results, isAnalyzing: false }));
      setActiveTab('matches');
    } catch (error) {
      console.error("Analysis failed:", error);
      setState(prev => ({ ...prev, isAnalyzing: false }));
    }
  };

  if (state.role === UserRole.UNSET) {
    return <Onboarding onSelect={setRole} />;
  }

  return (
    <div className="min-h-screen bg-[#0B1C2D] flex selection:bg-blue-500/30">
      <Sidebar 
        role={state.role} 
        setRole={setRole} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      <main className="flex-1 ml-72 p-10 h-screen overflow-y-auto custom-scroll relative">
        {/* Subtle background gradients for depth */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[120px] -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[100px] -z-10"></div>
        
        <div className="max-w-6xl mx-auto pb-20">
          {activeTab === 'profile' && (
            state.role === UserRole.BRAND ? (
              <BrandDashboard 
                profile={state.brandProfile} 
                setProfile={(p) => setState(prev => ({ ...prev, brandProfile: p }))}
                onAnalyze={handleAnalyze}
                isAnalyzing={state.isAnalyzing}
              />
            ) : (
              <CreatorDashboard 
                profile={state.creatorProfile} 
                setProfile={(p) => setState(prev => ({ ...prev, creatorProfile: p }))}
                onAnalyze={handleAnalyze}
                isAnalyzing={state.isAnalyzing}
              />
            )
          )}

          {activeTab === 'matches' && (
            <AnalysisView 
              matches={state.matches} 
              role={state.role}
              onReset={() => setActiveTab('profile')}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
