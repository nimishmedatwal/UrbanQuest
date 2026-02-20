import type { 
  User, 
  City, 
  ExplorationData, 
  Achievement, 
  Badge, 
  Stats,
  TimelineEvent,
  Friend,
  DailyChallenge
} from '@/types';

// Mock User
export const mockUser: User = {
  id: 'user-001',
  email: 'explorer@cityquest.app',
  name: 'Alex Explorer',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  googleId: 'google-123',
  createdAt: '2024-01-15T00:00:00Z',
  lastLoginAt: '2024-02-16T08:30:00Z',
};

// Mock Cities
export const mockCities: City[] = [
  {
    id: 'nyc',
    name: 'New York City',
    country: 'USA',
    centerLat: 40.7128,
    centerLng: -74.0060,
    bounds: {
      north: 40.9176,
      south: 40.4774,
      east: -73.7004,
      west: -74.2591,
    },
    totalArea: 783.8,
    gridSize: 400,
    imageUrl: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1920&q=80',
  },
  {
    id: 'sf',
    name: 'San Francisco',
    country: 'USA',
    centerLat: 37.7749,
    centerLng: -122.4194,
    bounds: {
      north: 37.8324,
      south: 37.6040,
      east: -122.3549,
      west: -122.5149,
    },
    totalArea: 600.6,
    gridSize: 300,
    imageUrl: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1920&q=80',
  },
  {
    id: 'london',
    name: 'London',
    country: 'UK',
    centerLat: 51.5074,
    centerLng: -0.1278,
    bounds: {
      north: 51.6919,
      south: 51.2868,
      east: 0.3340,
      west: -0.5104,
    },
    totalArea: 1572,
    gridSize: 500,
    imageUrl: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1920&q=80',
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    centerLat: 35.6762,
    centerLng: 139.6503,
    bounds: {
      north: 35.8985,
      south: 35.5013,
      east: 139.9290,
      west: 139.2816,
    },
    totalArea: 2194,
    gridSize: 600,
    imageUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1920&q=80',
  },
];

// Generate exploration cells for a city
export function generateExplorationCells(city: City, exploredPercentage: number): ExplorationData {
  const cells: ExplorationData['cells'] = [];
  const gridDimension = Math.sqrt(city.gridSize);
  const latStep = (city.bounds.north - city.bounds.south) / gridDimension;
  const lngStep = (city.bounds.east - city.bounds.west) / gridDimension;
  
  let exploredCount = 0;
  const targetExplored = Math.floor(city.gridSize * (exploredPercentage / 100));
  
  for (let i = 0; i < gridDimension; i++) {
    for (let j = 0; j < gridDimension; j++) {
      const id = `cell-${i}-${j}`;
      const lat = city.bounds.south + (i + 0.5) * latStep;
      const lng = city.bounds.west + (j + 0.5) * lngStep;
      
      // Create clusters of explored areas (more realistic)
      const shouldExplore = exploredCount < targetExplored && Math.random() < (exploredPercentage / 100) * 1.5;
      
      if (shouldExplore) {
        exploredCount++;
      }
      
      cells.push({
        id,
        lat,
        lng,
        explored: shouldExplore,
        exploredAt: shouldExplore ? new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString() : undefined,
        visitCount: shouldExplore ? Math.floor(Math.random() * 20) + 1 : 0,
        lastVisitedAt: shouldExplore ? new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString() : undefined,
      });
    }
  }
  
  return {
    cityId: city.id,
    cells,
    exploredPercentage,
    totalCells: city.gridSize,
    exploredCells: exploredCount,
    lastUpdated: new Date().toISOString(),
  };
}

// Mock Exploration Data
export const mockExplorationData: Record<string, ExplorationData> = {
  nyc: generateExplorationCells(mockCities[0], 12),
  sf: generateExplorationCells(mockCities[1], 28),
  london: generateExplorationCells(mockCities[2], 8),
  tokyo: generateExplorationCells(mockCities[3], 15),
};

// Mock Achievements
export const mockAchievements: Achievement[] = [
  {
    id: 'ach-001',
    name: 'First Steps',
    description: 'Explore your first area',
    icon: 'Footprints',
    category: 'exploration',
    requirement: { type: 'areas', value: 1 },
    xpReward: 100,
    unlockedAt: '2024-01-20T10:00:00Z',
    progress: 100,
  },
  {
    id: 'ach-002',
    name: 'Neighborhood Wanderer',
    description: 'Explore 10 different areas',
    icon: 'MapPin',
    category: 'exploration',
    requirement: { type: 'areas', value: 10 },
    xpReward: 250,
    unlockedAt: '2024-01-25T14:30:00Z',
    progress: 100,
  },
  {
    id: 'ach-003',
    name: 'City Explorer',
    description: 'Explore 50 different areas',
    icon: 'Compass',
    category: 'exploration',
    requirement: { type: 'areas', value: 50 },
    xpReward: 500,
    unlockedAt: '2024-02-05T09:15:00Z',
    progress: 100,
  },
  {
    id: 'ach-004',
    name: 'Marathon Walker',
    description: 'Travel 100km total distance',
    icon: 'Trophy',
    category: 'exploration',
    requirement: { type: 'distance', value: 100 },
    xpReward: 750,
    progress: 68,
  },
  {
    id: 'ach-005',
    name: 'Week Warrior',
    description: 'Maintain a 7-day exploration streak',
    icon: 'Flame',
    category: 'streak',
    requirement: { type: 'streak', value: 7 },
    xpReward: 300,
    unlockedAt: '2024-02-10T08:00:00Z',
    progress: 100,
  },
  {
    id: 'ach-006',
    name: 'Level 5 Pioneer',
    description: 'Reach level 5',
    icon: 'Star',
    category: 'special',
    requirement: { type: 'level', value: 5 },
    xpReward: 1000,
    progress: 80,
  },
];

// Mock Badges
export const mockBadges: Badge[] = [
  {
    id: 'badge-001',
    name: 'Explorer',
    description: 'Awarded for exploring 10+ areas',
    icon: 'Compass',
    rarity: 'common',
    earnedAt: '2024-01-25T14:30:00Z',
  },
  {
    id: 'badge-002',
    name: 'Night Owl',
    description: 'Explore after midnight',
    icon: 'Moon',
    rarity: 'rare',
    earnedAt: '2024-02-01T00:45:00Z',
  },
  {
    id: 'badge-003',
    name: 'Streak Master',
    description: '7-day exploration streak',
    icon: 'Zap',
    rarity: 'rare',
    earnedAt: '2024-02-10T08:00:00Z',
  },
  {
    id: 'badge-004',
    name: 'Early Bird',
    description: 'Explore before 6 AM',
    icon: 'Sunrise',
    rarity: 'epic',
    earnedAt: '2024-02-12T05:30:00Z',
  },
  {
    id: 'badge-005',
    name: 'City Conqueror',
    description: 'Explore 50%+ of a city',
    icon: 'Crown',
    rarity: 'legendary',
  },
];

// Mock Stats
export const mockStats: Stats = {
  totalDistance: 68.5,
  totalAreas: 124,
  exploredAreas: 89,
  explorationPercentage: 12,
  currentStreak: 8,
  longestStreak: 14,
  level: 4,
  xp: 2420,
  xpToNextLevel: 3000,
  totalTimeExplored: 3420,
  favoriteArea: 'Manhattan',
};

// Mock Timeline Events
export const mockTimelineEvents: TimelineEvent[] = [
  {
    id: 'evt-001',
    type: 'exploration',
    title: 'Explored Midtown',
    description: 'Discovered 3 new areas in Manhattan',
    timestamp: '2024-02-16T10:30:00Z',
    data: { areas: 3, xp: 50 },
  },
  {
    id: 'evt-002',
    type: 'achievement',
    title: 'Achievement Unlocked: Week Warrior',
    description: 'Maintained a 7-day exploration streak',
    timestamp: '2024-02-10T08:00:00Z',
    data: { achievementId: 'ach-005', xp: 300 },
  },
  {
    id: 'evt-003',
    type: 'badge',
    title: 'Badge Earned: Night Owl',
    description: 'Explored the city after midnight',
    timestamp: '2024-02-01T00:45:00Z',
    data: { badgeId: 'badge-002' },
  },
  {
    id: 'evt-004',
    type: 'level_up',
    title: 'Level Up!',
    description: 'Reached Level 4',
    timestamp: '2024-01-28T16:20:00Z',
    data: { level: 4 },
  },
  {
    id: 'evt-005',
    type: 'exploration',
    title: 'Explored Brooklyn Bridge Area',
    description: 'Discovered 5 new areas',
    timestamp: '2024-01-25T14:30:00Z',
    data: { areas: 5, xp: 100 },
  },
];

// Mock Friends
export const mockFriends: Friend[] = [
  {
    id: 'friend-001',
    name: 'Sarah Chen',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    level: 7,
    explorationPercentage: 34,
    city: 'San Francisco',
  },
  {
    id: 'friend-002',
    name: 'Mike Johnson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    level: 5,
    explorationPercentage: 21,
    city: 'New York City',
  },
  {
    id: 'friend-003',
    name: 'Emma Wilson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    level: 9,
    explorationPercentage: 45,
    city: 'London',
  },
  {
    id: 'friend-004',
    name: 'David Kim',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    level: 3,
    explorationPercentage: 15,
    city: 'Tokyo',
  },
];

// Mock Daily Challenges
export const mockDailyChallenges: DailyChallenge[] = [
  {
    id: 'chal-001',
    name: 'Morning Explorer',
    description: 'Explore 2 new areas before noon',
    type: 'explore',
    target: 2,
    progress: 1,
    completed: false,
    xpReward: 150,
  },
  {
    id: 'chal-002',
    name: 'Distance Walker',
    description: 'Walk 5km today',
    type: 'distance',
    target: 5,
    progress: 3.2,
    completed: false,
    xpReward: 200,
  },
  {
    id: 'chal-003',
    name: 'Streak Keeper',
    description: 'Maintain your daily streak',
    type: 'streak',
    target: 1,
    progress: 1,
    completed: true,
    xpReward: 100,
  },
];

// Heatmap data generator
export function generateHeatmapData(city: City, count: number = 100) {
  const points: { lat: number; lng: number; weight: number }[] = [];
  
  for (let i = 0; i < count; i++) {
    const lat = city.bounds.south + Math.random() * (city.bounds.north - city.bounds.south);
    const lng = city.bounds.west + Math.random() * (city.bounds.east - city.bounds.west);
    const weight = Math.random();
    
    points.push({ lat, lng, weight });
  }
  
  return points;
}

// Export all mock data
export const mockData = {
  user: mockUser,
  cities: mockCities,
  explorationData: mockExplorationData,
  achievements: mockAchievements,
  badges: mockBadges,
  stats: mockStats,
  timelineEvents: mockTimelineEvents,
  friends: mockFriends,
  dailyChallenges: mockDailyChallenges,
};

export default mockData;
