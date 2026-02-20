import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import { StatsCard } from '@/components/ui-custom/StatsCard';
import { ProgressRing } from '@/components/ui-custom/ProgressRing';
import { LevelIndicator } from '@/components/ui-custom/LevelIndicator';
import { AchievementCard, BadgeCard } from '@/components/ui-custom/AchievementCard';
import { useStats } from '@/store';
import { 
  MapPin, 
  Navigation, 
  Flame, 
  Clock, 
  Target,
  Award,
  Star
} from 'lucide-react';
import { mockAchievements, mockBadges, mockDailyChallenges } from '@/data/mockData';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { cn } from '@/lib/utils';

interface StatsPanelProps {
  className?: string;
}

// Mock weekly data
const weeklyData = [
  { day: 'Mon', distance: 4.2, areas: 3 },
  { day: 'Tue', distance: 6.8, areas: 5 },
  { day: 'Wed', distance: 3.5, areas: 2 },
  { day: 'Thu', distance: 8.1, areas: 7 },
  { day: 'Fri', distance: 5.4, areas: 4 },
  { day: 'Sat', distance: 12.3, areas: 10 },
  { day: 'Sun', distance: 7.2, areas: 6 },
];

// Mock monthly exploration data
const monthlyData = [
  { month: 'Jan', percentage: 5 },
  { month: 'Feb', percentage: 8 },
  { month: 'Mar', percentage: 12 },
  { month: 'Apr', percentage: 15 },
  { month: 'May', percentage: 18 },
  { month: 'Jun', percentage: 22 },
];

export function StatsPanel({ className }: StatsPanelProps) {
  const stats = useStats();
  const achievements = mockAchievements;
  const badges = mockBadges;
  const challenges = mockDailyChallenges;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut' as const,
      },
    },
  };

  return (
    <motion.div
      className={`h-full overflow-auto p-6 space-y-6 ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-bold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
          Your Stats
        </h2>
        <p className="text-[#A6AAB8] mt-1">
          Track your exploration progress and achievements
        </p>
      </motion.div>

      {/* Main Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
        <StatsCard
          title="Areas Explored"
          value={stats.exploredAreas}
          subtitle={`of ${stats.totalAreas} total`}
          icon={MapPin}
          trend={{ value: 15, direction: 'up' }}
          delay={0.1}
        />
        <StatsCard
          title="Distance"
          value={`${stats.totalDistance} km`}
          subtitle="Total traveled"
          icon={Navigation}
          trend={{ value: 23, direction: 'up' }}
          delay={0.2}
        />
        <StatsCard
          title="Current Streak"
          value={`${stats.currentStreak} days`}
          subtitle={`Best: ${stats.longestStreak} days`}
          icon={Flame}
          glow
          delay={0.3}
        />
        <StatsCard
          title="Time Explored"
          value={`${Math.floor(stats.totalTimeExplored / 60)}h ${stats.totalTimeExplored % 60}m`}
          subtitle="Total active time"
          icon={Clock}
          delay={0.4}
        />
      </motion.div>

      {/* Exploration Progress */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-6" glow>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
              City Coverage
            </h3>
            <span className="text-sm text-[#A6AAB8]">
              {stats.explorationPercentage}% explored
            </span>
          </div>
          <div className="flex items-center justify-center py-4">
            <ProgressRing 
              progress={stats.explorationPercentage} 
              size={180}
              strokeWidth={10}
            >
              <span className="text-xs text-[#A6AAB8] mt-1 uppercase tracking-wider font-[family-name:var(--font-mono)]">
                Coverage
              </span>
            </ProgressRing>
          </div>
        </GlassCard>
      </motion.div>

      {/* Level & XP */}
      <motion.div variants={itemVariants}>
        <LevelIndicator
          level={stats.level}
          xp={stats.xp}
          xpToNextLevel={stats.xpToNextLevel}
        />
      </motion.div>

      {/* Weekly Activity Chart */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
              Weekly Activity
            </h3>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-[#39FF14]" />
                <span className="text-[#A6AAB8]">Distance (km)</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-[#00D4AA]" />
                <span className="text-[#A6AAB8]">Areas</span>
              </div>
            </div>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(244,246,250,0.08)" />
                <XAxis 
                  dataKey="day" 
                  stroke="#A6AAB8" 
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis 
                  stroke="#A6AAB8" 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0E111A',
                    border: '1px solid rgba(244,246,250,0.1)',
                    borderRadius: '12px',
                  }}
                  labelStyle={{ color: '#F4F6FA' }}
                  itemStyle={{ color: '#A6AAB8' }}
                />
                <Bar dataKey="distance" fill="#39FF14" radius={[4, 4, 0, 0]} />
                <Bar dataKey="areas" fill="#00D4AA" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </motion.div>

      {/* Monthly Progress */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold text-[#F4F6FA] font-[family-name:var(--font-heading)] mb-4">
            Exploration Growth
          </h3>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorPercentage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#39FF14" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#39FF14" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(244,246,250,0.08)" />
                <XAxis 
                  dataKey="month" 
                  stroke="#A6AAB8" 
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis 
                  stroke="#A6AAB8" 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  unit="%"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0E111A',
                    border: '1px solid rgba(244,246,250,0.1)',
                    borderRadius: '12px',
                  }}
                  labelStyle={{ color: '#F4F6FA' }}
                  itemStyle={{ color: '#A6AAB8' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="percentage" 
                  stroke="#39FF14" 
                  fillOpacity={1} 
                  fill="url(#colorPercentage)" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </motion.div>

      {/* Daily Challenges */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-[#39FF14]" />
            <h3 className="text-lg font-semibold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
              Daily Challenges
            </h3>
          </div>
          <div className="space-y-3">
            {challenges.map((challenge) => (
              <div 
                key={challenge.id}
                className="flex items-center gap-3 p-3 rounded-xl bg-[rgba(244,246,250,0.03)]"
              >
                <div className={cn(
                  'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
                  challenge.completed 
                    ? 'bg-[rgba(57,255,20,0.15)]' 
                    : 'bg-[rgba(166,170,184,0.1)]'
                )}>
                  {challenge.completed ? (
                    <Star className="w-4 h-4 text-[#39FF14]" />
                  ) : (
                    <Target className="w-4 h-4 text-[#A6AAB8]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    'text-sm font-medium',
                    challenge.completed ? 'text-[#F4F6FA]' : 'text-[#A6AAB8]'
                  )}>
                    {challenge.name}
                  </p>
                  <p className="text-xs text-[#A6AAB8]">{challenge.description}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#39FF14]">+{challenge.xpReward} XP</span>
                  {!challenge.completed && (
                    <div className="text-xs text-[#A6AAB8]">
                      {challenge.progress}/{challenge.target}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Recent Achievements */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-[#39FF14]" />
          <h3 className="text-lg font-semibold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
            Recent Achievements
          </h3>
        </div>
        <div className="space-y-3">
          {achievements.slice(0, 3).map((achievement, index) => (
            <AchievementCard 
              key={achievement.id} 
              achievement={achievement}
              delay={index * 0.05}
            />
          ))}
        </div>
      </motion.div>

      {/* Badges */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-4">
          <Star className="w-5 h-5 text-[#39FF14]" />
          <h3 className="text-lg font-semibold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
            Your Badges
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {badges.slice(0, 4).map((badge, index) => (
            <BadgeCard 
              key={badge.id} 
              badge={badge}
              delay={index * 0.05}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default StatsPanel;
