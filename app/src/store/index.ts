import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { 
  User, 
  City, 
  ExplorationData, 
  Achievement, 
  Badge,
  Stats
} from '@/types';

// UI State Interface
interface UIState {
  sidebarOpen: boolean;
  activePanel: 'map' | 'stats' | 'achievements' | 'settings';
  theme: 'dark' | 'light';
  isLoading: boolean;
  modalOpen: string | null;
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
}

// Map State Interface
interface MapState {
  center: { lat: number; lng: number };
  zoom: number;
  selectedCity: string | null;
  heatmapVisible: boolean;
  gridVisible: boolean;
  fogOfWarVisible: boolean;
  hoveredCell: string | null;
}

// Main Store Interface
interface AppState {
  // User
  user: User | null;
  isAuthenticated: boolean;
  
  // Cities & Exploration
  cities: City[];
  selectedCityId: string | null;
  explorationData: Record<string, ExplorationData>;
  
  // Gamification
  achievements: Achievement[];
  badges: Badge[];
  stats: Stats;
  
  // UI & Map
  ui: UIState;
  map: MapState;
}

// Default States
const defaultUIState: UIState = {
  sidebarOpen: true,
  activePanel: 'map',
  theme: 'dark',
  isLoading: false,
  modalOpen: null,
  toast: null,
};

const defaultMapState: MapState = {
  center: { lat: 40.7128, lng: -74.0060 }, // NYC default
  zoom: 12,
  selectedCity: null,
  heatmapVisible: true,
  gridVisible: true,
  fogOfWarVisible: true,
  hoveredCell: null,
};

const defaultStats: Stats = {
  totalDistance: 0,
  totalAreas: 0,
  exploredAreas: 0,
  explorationPercentage: 0,
  currentStreak: 0,
  longestStreak: 0,
  level: 1,
  xp: 0,
  xpToNextLevel: 1000,
  totalTimeExplored: 0,
  favoriteArea: undefined,
};

// Create Store
export const useAppStore = create<AppState & {
  // Actions
  setUser: (user: User | null) => void;
  setAuthenticated: (value: boolean) => void;
  setCities: (cities: City[]) => void;
  selectCity: (cityId: string) => void;
  setExplorationData: (cityId: string, data: ExplorationData) => void;
  exploreCell: (cityId: string, cellId: string) => void;
  addAchievement: (achievement: Achievement) => void;
  addBadge: (badge: Badge) => void;
  addXP: (amount: number) => void;
  updateStats: (updates: Partial<Stats>) => void;
  toggleSidebar: () => void;
  setActivePanel: (panel: UIState['activePanel']) => void;
  setMapCenter: (center: { lat: number; lng: number }) => void;
  setMapZoom: (zoom: number) => void;
  toggleHeatmap: () => void;
  toggleGrid: () => void;
  toggleFogOfWar: () => void;
  setHoveredCell: (cellId: string | null) => void;
  setLoading: (value: boolean) => void;
  openModal: (modal: string) => void;
  closeModal: () => void;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
  clearToast: () => void;
  reset: () => void;
}>()(
  persist(
    (set, get) => ({
      // Initial State
      user: null,
      isAuthenticated: false,
      cities: [],
      selectedCityId: null,
      explorationData: {},
      achievements: [],
      badges: [],
      stats: defaultStats,
      ui: defaultUIState,
      map: defaultMapState,

      // Actions
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      
      setAuthenticated: (value) => set({ isAuthenticated: value }),
      
      setCities: (cities) => set({ cities }),
      
      selectCity: (cityId) => {
        const city = get().cities.find(c => c.id === cityId);
        set({ 
          selectedCityId: cityId,
          map: {
            ...get().map,
            center: city ? { lat: city.centerLat, lng: city.centerLng } : get().map.center,
            selectedCity: cityId,
          }
        });
      },
      
      setExplorationData: (cityId, data) => set((state) => ({
        explorationData: { ...state.explorationData, [cityId]: data }
      })),
      
      exploreCell: (cityId, cellId) => set((state) => {
        const cityData = state.explorationData[cityId];
        if (!cityData) return state;
        
        const cell = cityData.cells.find(c => c.id === cellId);
        if (!cell || cell.explored) return state;
        
        const updatedCells = cityData.cells.map(c => 
          c.id === cellId ? { ...c, explored: true, exploredAt: new Date().toISOString() } : c
        );
        
        const exploredCount = updatedCells.filter(c => c.explored).length;
        const percentage = Math.round((exploredCount / updatedCells.length) * 100);
        
        return {
          explorationData: {
            ...state.explorationData,
            [cityId]: { ...cityData, cells: updatedCells, exploredPercentage: percentage }
          },
          stats: {
            ...state.stats,
            exploredAreas: exploredCount,
            explorationPercentage: percentage,
          }
        };
      }),
      
      addAchievement: (achievement) => set((state) => ({
        achievements: [...state.achievements, { ...achievement, unlockedAt: new Date().toISOString() }]
      })),
      
      addBadge: (badge) => set((state) => ({
        badges: [...state.badges, { ...badge, earnedAt: new Date().toISOString() }]
      })),
      
      addXP: (amount) => set((state) => {
        let newXP = state.stats.xp + amount;
        let newLevel = state.stats.level;
        let xpToNext = state.stats.xpToNextLevel;
        
        while (newXP >= xpToNext) {
          newXP -= xpToNext;
          newLevel++;
          xpToNext = Math.round(xpToNext * 1.5);
        }
        
        return {
          stats: {
            ...state.stats,
            xp: newXP,
            level: newLevel,
            xpToNextLevel: xpToNext,
          }
        };
      }),
      
      updateStats: (updates) => set((state) => ({
        stats: { ...state.stats, ...updates }
      })),
      
      toggleSidebar: () => set((state) => ({
        ui: { ...state.ui, sidebarOpen: !state.ui.sidebarOpen }
      })),
      
      setActivePanel: (panel) => set((state) => ({
        ui: { ...state.ui, activePanel: panel }
      })),
      
      setMapCenter: (center) => set((state) => ({
        map: { ...state.map, center }
      })),
      
      setMapZoom: (zoom) => set((state) => ({
        map: { ...state.map, zoom }
      })),
      
      toggleHeatmap: () => set((state) => ({
        map: { ...state.map, heatmapVisible: !state.map.heatmapVisible }
      })),
      
      toggleGrid: () => set((state) => ({
        map: { ...state.map, gridVisible: !state.map.gridVisible }
      })),
      
      toggleFogOfWar: () => set((state) => ({
        map: { ...state.map, fogOfWarVisible: !state.map.fogOfWarVisible }
      })),
      
      setHoveredCell: (cellId) => set((state) => ({
        map: { ...state.map, hoveredCell: cellId }
      })),
      
      setLoading: (value) => set((state) => ({
        ui: { ...state.ui, isLoading: value }
      })),
      
      openModal: (modal) => set((state) => ({
        ui: { ...state.ui, modalOpen: modal }
      })),
      
      closeModal: () => set((state) => ({
        ui: { ...state.ui, modalOpen: null }
      })),
      
      showToast: (message, type) => set((state) => ({
        ui: { ...state.ui, toast: { message, type } }
      })),
      
      clearToast: () => set((state) => ({
        ui: { ...state.ui, toast: null }
      })),
      
      reset: () => set({
        user: null,
        isAuthenticated: false,
        cities: [],
        selectedCityId: null,
        explorationData: {},
        achievements: [],
        badges: [],
        stats: defaultStats,
        ui: defaultUIState,
        map: defaultMapState,
      }),
    }),
    {
      name: 'cityquest-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        cities: state.cities,
        selectedCityId: state.selectedCityId,
        explorationData: state.explorationData,
        achievements: state.achievements,
        badges: state.badges,
        stats: state.stats,
        ui: { ...state.ui, isLoading: false, modalOpen: null, toast: null },
        map: state.map,
      }),
    }
  )
);

// Selector hooks for better performance
export const useUser = () => useAppStore((state) => state.user);
export const useIsAuthenticated = () => useAppStore((state) => state.isAuthenticated);
export const useCities = () => useAppStore((state) => state.cities);
export const useSelectedCity = () => useAppStore((state) => 
  state.cities.find(c => c.id === state.selectedCityId)
);
export const useExplorationData = (cityId?: string) => useAppStore((state) => 
  cityId ? state.explorationData[cityId] : null
);
export const useStats = () => useAppStore((state) => state.stats);
export const useAchievements = () => useAppStore((state) => state.achievements);
export const useBadges = () => useAppStore((state) => state.badges);
export const useUI = () => useAppStore((state) => state.ui);
export const useMapState = () => useAppStore((state) => state.map);
