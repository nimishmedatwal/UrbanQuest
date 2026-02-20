import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { StatsPanel } from '@/components/dashboard/StatsPanel';
import { MapContainer } from '@/components/map/MapContainer';
import { AchievementCard, BadgeCard } from '@/components/ui-custom/AchievementCard';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import { useAppStore, useSelectedCity } from '@/store';
import { mockCities, mockAchievements, mockBadges } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { 
  Map, 
  Trophy, 
  Bell,
  Search,
  User
} from 'lucide-react';

export function DashboardLayout() {
  const { ui } = useAppStore();
  const selectedCity = useSelectedCity() || mockCities[0];

  // Initialize with first city if none selected
  useEffect(() => {
    if (!selectedCity) {
      useAppStore.getState().selectCity(mockCities[0].id);
    }
  }, [selectedCity]);

  return (
    <div className="h-screen w-full flex overflow-hidden bg-[#07080B]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation */}
        <header className="h-16 glass-strong border-b border-[rgba(244,246,250,0.08)] flex items-center justify-between px-6 z-20">
          {/* Breadcrumb / Title */}
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
              {ui.activePanel === 'map' && 'City Map'}
              {ui.activePanel === 'stats' && 'Statistics'}
              {ui.activePanel === 'achievements' && 'Achievements'}
              {ui.activePanel === 'settings' && 'Settings'}
            </h2>
            <span className="text-[#A6AAB8]">/</span>
            <span className="text-[#A6AAB8]">{selectedCity.name}</span>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-xl bg-[rgba(244,246,250,0.05)] flex items-center justify-center text-[#A6AAB8] hover:text-[#F4F6FA] hover:bg-[rgba(244,246,250,0.1)] transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-xl bg-[rgba(244,246,250,0.05)] flex items-center justify-center text-[#A6AAB8] hover:text-[#F4F6FA] hover:bg-[rgba(244,246,250,0.1)] transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#39FF14]" />
            </button>
            <button className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#39FF14] to-[#00D4AA] flex items-center justify-center">
              <User className="w-5 h-5 text-[#07080B]" />
            </button>
          </div>
        </header>

        {/* Panel Content */}
        <main className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            {ui.activePanel === 'map' && (
              <motion.div
                key="map"
                className="h-full p-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="h-full rounded-[28px] overflow-hidden">
                  <MapContainer city={selectedCity} className="h-full" />
                </div>
              </motion.div>
            )}

            {ui.activePanel === 'stats' && (
              <motion.div
                key="stats"
                className="h-full"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="h-full grid grid-cols-1 lg:grid-cols-3">
                  {/* Main Stats Area */}
                  <div className="lg:col-span-2 h-full overflow-auto p-6">
                    <StatsPanel />
                  </div>
                  
                  {/* Side Panel */}
                  <div className="hidden lg:block h-full overflow-auto p-6 border-l border-[rgba(244,246,250,0.08)]">
                    <h3 className="text-lg font-semibold text-[#F4F6FA] mb-4">
                      Quick Actions
                    </h3>
                    <div className="space-y-3">
                      <GlassCard className="p-4 hover:border-[rgba(57,255,20,0.3)] cursor-pointer transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-[rgba(57,255,20,0.1)] flex items-center justify-center">
                            <Map className="w-5 h-5 text-[#39FF14]" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[#F4F6FA]">View Map</p>
                            <p className="text-xs text-[#A6AAB8]">Check your exploration</p>
                          </div>
                        </div>
                      </GlassCard>
                      
                      <GlassCard className="p-4 hover:border-[rgba(57,255,20,0.3)] cursor-pointer transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-[rgba(57,255,20,0.1)] flex items-center justify-center">
                            <Trophy className="w-5 h-5 text-[#39FF14]" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[#F4F6FA]">Achievements</p>
                            <p className="text-xs text-[#A6AAB8]">View your badges</p>
                          </div>
                        </div>
                      </GlassCard>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {ui.activePanel === 'achievements' && (
              <motion.div
                key="achievements"
                className="h-full overflow-auto p-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="max-w-6xl mx-auto space-y-8">
                  {/* Achievements Section */}
                  <section>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-bold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
                        Achievements
                      </h3>
                      <span className="text-sm text-[#A6AAB8]">
                        {mockAchievements.filter(a => a.unlockedAt).length} / {mockAchievements.length} unlocked
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {mockAchievements.map((achievement, index) => (
                        <AchievementCard
                          key={achievement.id}
                          achievement={achievement}
                          delay={index * 0.05}
                        />
                      ))}
                    </div>
                  </section>

                  {/* Badges Section */}
                  <section>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-bold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
                        Badges
                      </h3>
                      <span className="text-sm text-[#A6AAB8]">
                        {mockBadges.filter(b => b.earnedAt).length} / {mockBadges.length} earned
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                      {mockBadges.map((badge, index) => (
                        <BadgeCard
                          key={badge.id}
                          badge={badge}
                          delay={index * 0.05}
                        />
                      ))}
                    </div>
                  </section>
                </div>
              </motion.div>
            )}

            {ui.activePanel === 'settings' && (
              <motion.div
                key="settings"
                className="h-full overflow-auto p-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="max-w-2xl mx-auto">
                  <GlassCard className="p-6">
                    <h3 className="text-xl font-bold text-[#F4F6FA] mb-6 font-[family-name:var(--font-heading)]">
                      Settings
                    </h3>
                    
                    <div className="space-y-6">
                      {/* Account Settings */}
                      <div>
                        <h4 className="text-sm font-medium text-[#A6AAB8] uppercase tracking-wider mb-3">
                          Account
                        </h4>
                        <div className="space-y-3">
                          <SettingItem label="Email" value="demo@cityquest.app" />
                          <SettingItem label="Name" value="Demo Explorer" />
                          <SettingItem label="Connected Account" value="Google" />
                        </div>
                      </div>

                      {/* Privacy Settings */}
                      <div className="pt-6 border-t border-[rgba(244,246,250,0.08)]">
                        <h4 className="text-sm font-medium text-[#A6AAB8] uppercase tracking-wider mb-3">
                          Privacy
                        </h4>
                        <div className="space-y-3">
                          <ToggleSetting label="Profile Visibility" defaultChecked />
                          <ToggleSetting label="Share Stats with Friends" defaultChecked />
                          <ToggleSetting label="Auto-sync Location" />
                        </div>
                      </div>

                      {/* Notifications */}
                      <div className="pt-6 border-t border-[rgba(244,246,250,0.08)]">
                        <h4 className="text-sm font-medium text-[#A6AAB8] uppercase tracking-wider mb-3">
                          Notifications
                        </h4>
                        <div className="space-y-3">
                          <ToggleSetting label="Daily Reminders" defaultChecked />
                          <ToggleSetting label="Achievement Unlocks" defaultChecked />
                          <ToggleSetting label="Friend Activity" />
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

// Helper Components
function SettingItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-[#A6AAB8]">{label}</span>
      <span className="text-[#F4F6FA]">{value}</span>
    </div>
  );
}

function ToggleSetting({ label, defaultChecked = false }: { label: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-[#F4F6FA]">{label}</span>
      <button
        className={cn(
          'w-12 h-6 rounded-full transition-colors relative',
          defaultChecked ? 'bg-[#39FF14]' : 'bg-[rgba(244,246,250,0.2)]'
        )}
      >
        <span
          className={cn(
            'absolute top-1 w-4 h-4 rounded-full bg-white transition-transform',
            defaultChecked ? 'left-7' : 'left-1'
          )}
        />
      </button>
    </div>
  );
}

export default DashboardLayout;
