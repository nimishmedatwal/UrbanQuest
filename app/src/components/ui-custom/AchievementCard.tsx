import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { GlassCard } from './GlassCard';
import { Check, Star, Trophy, Target, Flame, Compass, MapPin, Footprints, Moon, Sunrise, Zap, Crown } from 'lucide-react';
import type { Achievement, Badge } from '@/types';

const iconMap: Record<string, React.ElementType> = {
  Check,
  Star,
  Trophy,
  Target,
  Flame,
  Compass,
  MapPin,
  Footprints,
  Moon,
  Sunrise,
  Zap,
  Crown,
};

interface AchievementCardProps {
  achievement: Achievement;
  className?: string;
  delay?: number;
}

export function AchievementCard({ achievement, className, delay = 0 }: AchievementCardProps) {
  const Icon = iconMap[achievement.icon] || Star;
  const isUnlocked = !!achievement.unlockedAt;
  const progress = achievement.progress || 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <GlassCard 
        className={cn('p-4', className)} 
        variant={isUnlocked ? 'default' : 'subtle'}
        glow={isUnlocked}
      >
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div 
            className={cn(
              'w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300',
              isUnlocked 
                ? 'bg-[rgba(57,255,20,0.15)] shadow-[0_0_20px_rgba(57,255,20,0.2)]' 
                : 'bg-[rgba(166,170,184,0.1)]'
            )}
          >
            <span className={isUnlocked ? 'text-[#39FF14]' : 'text-[#A6AAB8]'}>
              {/* @ts-ignore */}
              <Icon className="w-6 h-6" />
            </span>
          </div>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h4 className={isUnlocked ? 'font-semibold truncate font-[family-name:var(--font-heading)] text-[#F4F6FA]' : 'font-semibold truncate font-[family-name:var(--font-heading)] text-[#A6AAB8]'}>
                {achievement.name}
              </h4>
              {isUnlocked && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: delay + 0.3, type: 'spring' }}
                >
                  <Check className="w-4 h-4 text-[#39FF14]" />
                </motion.div>
              )}
            </div>
            
            <p className="text-sm text-[#A6AAB8] mt-0.5 line-clamp-2">
              {achievement.description}
            </p>
            
            {/* Progress bar for locked achievements */}
            {!isUnlocked && progress > 0 && (
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-[#A6AAB8]">Progress</span>
                  <span className="text-[#39FF14]">{progress}%</span>
                </div>
                <div className="h-1.5 bg-[rgba(244,246,250,0.08)] rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-[#39FF14] rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.8, delay: delay + 0.2 }}
                  />
                </div>
              </div>
            )}
            
            {/* XP reward */}
            {isUnlocked && (
              <div className="flex items-center gap-1 mt-2">
                <Star className="w-3 h-3 text-[#39FF14]" />
                <span className="text-xs text-[#39FF14]">+{achievement.xpReward} XP</span>
              </div>
            )}
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

// Badge Card Component
interface BadgeCardProps {
  badge: Badge;
  className?: string;
  delay?: number;
}

const rarityColors = {
  common: 'from-gray-400 to-gray-500',
  rare: 'from-blue-400 to-blue-500',
  epic: 'from-purple-400 to-purple-500',
  legendary: 'from-amber-400 to-orange-500',
};

const rarityGlow = {
  common: 'shadow-[0_0_20px_rgba(156,163,175,0.2)]',
  rare: 'shadow-[0_0_20px_rgba(96,165,250,0.3)]',
  epic: 'shadow-[0_0_20px_rgba(168,85,247,0.3)]',
  legendary: 'shadow-[0_0_30px_rgba(251,191,36,0.4)]',
};

export function BadgeCard({ badge, className, delay = 0 }: BadgeCardProps) {
  const Icon = iconMap[badge.icon] || Star;
  const isEarned = !!badge.earnedAt;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02 }}
    >
      <GlassCard 
        className={cn('p-4 text-center', className)} 
        variant={isEarned ? 'default' : 'subtle'}
      >
        {/* Badge Icon */}
        <div className="relative mx-auto w-16 h-16 mb-3">
          {isEarned && (
            <motion.div
              className={cn(
                'absolute inset-0 rounded-full bg-gradient-to-br',
                rarityColors[badge.rarity]
              )}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.2 }}
              transition={{ delay: delay + 0.2 }}
            />
          )}
          <div 
            className={cn(
              'relative w-full h-full rounded-full flex items-center justify-center',
              isEarned 
                ? cn('bg-[rgba(57,255,20,0.1)]', rarityGlow[badge.rarity])
                : 'bg-[rgba(166,170,184,0.1)]'
            )}
          >
            <span className={isEarned ? 'text-[#39FF14]' : 'text-[#A6AAB8]'}>
              {/* @ts-ignore */}
              <Icon className="w-8 h-8" />
            </span>
          </div>
          {isEarned && (
            <motion.div
              className="absolute -top-1 -right-1 w-5 h-5 bg-[#39FF14] rounded-full flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: delay + 0.4, type: 'spring' }}
            >
              <Check className="w-3 h-3 text-[#07080B]" />
            </motion.div>
          )}
        </div>
        
        {/* Badge Info */}
        <h4 className={isEarned ? 'font-semibold text-sm font-[family-name:var(--font-heading)] text-[#F4F6FA]' : 'font-semibold text-sm font-[family-name:var(--font-heading)] text-[#A6AAB8]'}>
          {badge.name}
        </h4>
        <p className="text-xs text-[#A6AAB8] mt-1 line-clamp-2">
          {badge.description}
        </p>
        
        {/* Rarity Badge */}
        <div className={cn(
          'inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-medium',
          isEarned 
            ? 'bg-[rgba(57,255,20,0.1)] text-[#39FF14]'
            : 'bg-[rgba(166,170,184,0.1)] text-[#A6AAB8]'
        )}>
          {badge.rarity}
        </div>
        
        {/* Earned Date */}
        {isEarned && badge.earnedAt && (
          <p className="text-[10px] text-[#A6AAB8] mt-2">
            Earned {new Date(badge.earnedAt).toLocaleDateString()}
          </p>
        )}
      </GlassCard>
    </motion.div>
  );
}
