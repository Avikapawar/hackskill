
export enum UserRole {
  BRAND = 'BRAND',
  CREATOR = 'CREATOR',
  UNSET = 'UNSET'
}

export interface BrandProfile {
  name: string;
  industry: string;
  values: string;
  targetAudience: string;
  platforms: string[];
  contentFormat: string;
  goals: string;
  budgetRange: string;
  timeline: string;
  creatorPreferences: string;
  collabHistory: string;
}

export interface CreatorProfile {
  name: string;
  niche: string;
  style: string;
  platforms: string[];
  followers: string;
  engagement: string;
  audienceDemographics: string;
  preferences: string;
  budgetExpectation: string;
  interestedIn: string;
  avatar?: string;
}

export interface MatchResult {
  id: string;
  name: string;
  matchScore: number;
  explanation: string;
  captions: string[];
  outreachMessage: string;
  visualStrategy: string;
  role: 'CREATOR' | 'BRAND';
}

export interface AppState {
  role: UserRole;
  brandProfile: BrandProfile;
  creatorProfile: CreatorProfile;
  matches: MatchResult[];
  isAnalyzing: boolean;
  history: string[];
}
