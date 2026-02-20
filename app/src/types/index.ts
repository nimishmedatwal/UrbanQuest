// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  googleId?: string;
  createdAt: string;
  lastLoginAt: string;
}

// City Types
export interface City {
  id: string;
  name: string;
  country: string;
  centerLat: number;
  centerLng: number;
  bounds: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
  totalArea: number; // in square km
  gridSize: number; // number of cells
  imageUrl?: string;
}

// Exploration Cell Types
export interface ExplorationCell {
  id: string;
  lat: number;
  lng: number;
  explored: boolean;
  exploredAt?: string;
  visitCount: number;
  lastVisitedAt?: string;
}

export interface ExplorationData {
  cityId: string;
  cells: ExplorationCell[];
  exploredPercentage: number;
  totalCells: number;
  exploredCells: number;
  lastUpdated: string;
}

// Achievement Types
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'exploration' | 'streak' | 'social' | 'special';
  requirement: {
    type: 'areas' | 'distance' | 'streak' | 'level' | 'time';
    value: number;
  };
  xpReward: number;
  unlockedAt?: string;
  progress?: number;
}

// Badge Types
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  earnedAt?: string;
}

// Stats Types
export interface Stats {
  totalDistance: number; // in km
  totalAreas: number;
  exploredAreas: number;
  explorationPercentage: number;
  currentStreak: number; // in days
  longestStreak: number;
  level: number;
  xp: number;
  xpToNextLevel: number;
  totalTimeExplored: number; // in minutes
  favoriteArea?: string;
}

// Map Types
export interface MapViewport {
  center: { lat: number; lng: number };
  zoom: number;
  bounds?: google.maps.LatLngBounds;
}

export interface HeatmapPoint {
  lat: number;
  lng: number;
  weight: number;
}

// Gamification Types
export interface Level {
  level: number;
  name: string;
  xpRequired: number;
  rewards: string[];
}

export interface DailyChallenge {
  id: string;
  name: string;
  description: string;
  type: 'explore' | 'distance' | 'streak';
  target: number;
  progress: number;
  completed: boolean;
  xpReward: number;
}

// Timeline Types
export interface TimelineEvent {
  id: string;
  type: 'exploration' | 'achievement' | 'badge' | 'level_up';
  title: string;
  description: string;
  timestamp: string;
  data?: Record<string, unknown>;
}

// Social Types
export interface Friend {
  id: string;
  name: string;
  avatar?: string;
  level: number;
  explorationPercentage: number;
  city?: string;
}

// Settings Types
export interface UserSettings {
  notifications: boolean;
  emailUpdates: boolean;
  privacyMode: 'public' | 'friends' | 'private';
  autoSync: boolean;
  theme: 'dark' | 'light' | 'auto';
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ImportProgress {
  status: 'idle' | 'processing' | 'completed' | 'error';
  progress: number;
  totalLocations: number;
  processedLocations: number;
  message?: string;
}
