import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import { LevelIndicator } from '@/components/ui-custom/LevelIndicator';
import { StatsCardCompact } from '@/components/ui-custom/StatsCard';
import { useAppStore, useStats, useSelectedCity } from '@/store';
import { 
  Map, 
  BarChart3, 
  Trophy, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  LogOut,
  User,
  MapPin,
  Flame,
  Navigation
} from 'lucide-react';
import { mockCities } from '@/data/mockData';

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const { ui, toggleSidebar, setActivePanel, selectCity } = useAppStore();
  const stats = useStats();
  const selectedCity = useSelectedCity();
  const [showCitySelector, setShowCitySelector] = useState(false);

  const navItems = [
    { id: 'map' as const, label: 'Map', icon: Map },
    { id: 'stats' as const, label: 'Stats', icon: BarChart3 },
    { id: 'achievements' as const, label: 'Achievements', icon: Trophy },
    { id: 'settings' as const, label: 'Settings', icon: Settings },
  ];

  return (
    <motion.aside
      className={cn(
        'h-screen glass-strong flex flex-col z-50',
        ui.sidebarOpen ? 'w-72' : 'w-20',
        className
      )}
      initial={false}
      animate={{ width: ui.sidebarOpen ? 288 : 80 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-[rgba(244,246,250,0.08)]">
        {ui.sidebarOpen ? (
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#39FF14] to-[#00D4AA] flex items-center justify-center">
              <Navigation className="w-5 h-5 text-[#07080B]" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
                CityQuest
              </h1>
              <p className="text-xs text-[#A6AAB8]">Explore. Track. Achieve.</p>
            </div>
          </motion.div>
        ) : (
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#39FF14] to-[#00D4AA] flex items-center justify-center mx-auto">
            <Navigation className="w-5 h-5 text-[#07080B]" />
          </div>
        )}
        
        <button
          onClick={toggleSidebar}
          className={cn(
            'w-8 h-8 rounded-lg flex items-center justify-center transition-colors',
            'hover:bg-[rgba(244,246,250,0.05)] text-[#A6AAB8]'
          )}
        >
          {ui.sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </div>

      {/* User Profile */}
      <div className="p-4 border-b border-[rgba(244,246,250,0.08)]">
        <GlassCard variant="subtle" className="p-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#39FF14] to-[#00D4AA] flex items-center justify-center flex-shrink-0">
              <User className="w-5 h-5 text-[#07080B]" />
            </div>
            {ui.sidebarOpen && (
              <motion.div 
                className="min-w-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <p className="text-sm font-medium text-[#F4F6FA] truncate">
                  Demo Explorer
                </p>
                <p className="text-xs text-[#A6AAB8]">Level {stats.level} Explorer</p>
              </motion.div>
            )}
          </div>
        </GlassCard>
      </div>

      {/* City Selector */}
      <div className="p-4 border-b border-[rgba(244,246,250,0.08)]">
        {ui.sidebarOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <p className="text-xs font-medium text-[#A6AAB8] uppercase tracking-wider mb-2 font-[family-name:var(--font-mono)]">
              Selected City
            </p>
            <button
              onClick={() => setShowCitySelector(!showCitySelector)}
              className="w-full glass-card p-3 flex items-center justify-between hover:border-[rgba(57,255,20,0.3)] transition-colors"
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#39FF14]" />
                <span className="text-sm text-[#F4F6FA]">
                  {selectedCity?.name || 'Select City'}
                </span>
              </div>
              <ChevronRight className={cn(
                'w-4 h-4 text-[#A6AAB8] transition-transform',
                showCitySelector && 'rotate-90'
              )} />
            </button>
            
            {showCitySelector && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2 space-y-1"
              >
                {mockCities.map((city) => (
                  <button
                    key={city.id}
                    onClick={() => {
                      selectCity(city.id);
                      setShowCitySelector(false);
                    }}
                    className={cn(
                      'w-full p-2 rounded-lg text-left text-sm transition-colors',
                      selectedCity?.id === city.id
                        ? 'bg-[rgba(57,255,20,0.15)] text-[#39FF14]'
                        : 'text-[#A6AAB8] hover:bg-[rgba(244,246,250,0.05)]'
                    )}
                  >
                    {city.name}
                  </button>
                ))}
              </motion.div>
            )}
          </motion.div>
        ) : (
          <button
            onClick={() => setShowCitySelector(!showCitySelector)}
            className="w-10 h-10 rounded-xl bg-[rgba(57,255,20,0.1)] flex items-center justify-center mx-auto hover:bg-[rgba(57,255,20,0.2)] transition-colors"
          >
            <MapPin className="w-5 h-5 text-[#39FF14]" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        {ui.sidebarOpen && (
          <p className="text-xs font-medium text-[#A6AAB8] uppercase tracking-wider mb-2 font-[family-name:var(--font-mono)]">
            Navigation
          </p>
        )}
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActivePanel(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200',
                  ui.activePanel === item.id
                    ? 'bg-[rgba(57,255,20,0.15)] text-[#39FF14]'
                    : 'text-[#A6AAB8] hover:bg-[rgba(244,246,250,0.05)] hover:text-[#F4F6FA]',
                  !ui.sidebarOpen && 'justify-center'
                )}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {ui.sidebarOpen && (
                  <motion.span 
                    className="text-sm font-medium"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Quick Stats */}
      {ui.sidebarOpen && (
        <motion.div 
          className="p-4 border-t border-[rgba(244,246,250,0.08)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-xs font-medium text-[#A6AAB8] uppercase tracking-wider mb-2 font-[family-name:var(--font-mono)]">
            Quick Stats
          </p>
          <div className="space-y-2">
            <StatsCardCompact
              title="Streak"
              value={`${stats.currentStreak} days`}
              icon={Flame}
            />
            <LevelIndicator
              level={stats.level}
              xp={stats.xp}
              xpToNextLevel={stats.xpToNextLevel}
              compact
            />
          </div>
        </motion.div>
      )}

      {/* Footer */}
      <div className="p-4 border-t border-[rgba(244,246,250,0.08)]">
        <button
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-[#A6AAB8] hover:bg-[rgba(239,68,68,0.1)] hover:text-red-400',
            !ui.sidebarOpen && 'justify-center'
          )}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {ui.sidebarOpen && (
            <motion.span 
              className="text-sm font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              Sign Out
            </motion.span>
          )}
        </button>
      </div>
    </motion.aside>
  );
}

export default Sidebar;
