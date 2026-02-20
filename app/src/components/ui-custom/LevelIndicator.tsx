import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { GlassCard } from './GlassCard';
import { Star, TrendingUp } from 'lucide-react';

interface LevelIndicatorProps {
  level: number;
  xp: number;
  xpToNextLevel: number;
  className?: string;
  compact?: boolean;
  showCelebration?: boolean;
}

export function LevelIndicator({
  level,
  xp,
  xpToNextLevel,
  className,
  compact = false,
  showCelebration = false,
}: LevelIndicatorProps) {
  const progress = (xp / xpToNextLevel) * 100;
  
  if (compact) {
    return (
      <GlassCard variant="subtle" className={cn('p-3', className)}>
        <div className="flex items-center gap-3">
          {/* Level Badge */}
          <motion.div 
            className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#39FF14] to-[#00D4AA] flex items-center justify-center flex-shrink-0"
            animate={showCelebration ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="text-lg font-bold text-[#07080B]">{level}</span>
          </motion.div>
          
          {/* XP Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#A6AAB8]">Level {level}</span>
              <span className="text-xs text-[#39FF14]">{xp}/{xpToNextLevel} XP</span>
            </div>
            <div className="h-1.5 bg-[rgba(244,246,250,0.08)] rounded-full overflow-hidden mt-1.5">
              <motion.div 
                className="h-full bg-gradient-to-r from-[#39FF14] to-[#00D4AA] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard className={cn('p-5', className)} glow>
      <div className="flex items-center gap-4">
        {/* Level Circle */}
        <motion.div 
          className="relative w-20 h-20 flex-shrink-0"
          animate={showCelebration ? { rotate: [0, 10, -10, 0] } : {}}
          transition={{ duration: 0.5 }}
        >
          {/* Progress Ring */}
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="40"
              cy="40"
              r="36"
              fill="none"
              stroke="rgba(244, 246, 250, 0.08)"
              strokeWidth="6"
            />
            <motion.circle
              cx="40"
              cy="40"
              r="36"
              fill="none"
              stroke="url(#levelGradient)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={226.19}
              initial={{ strokeDashoffset: 226.19 }}
              animate={{ strokeDashoffset: 226.19 - (226.19 * progress) / 100 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
            <defs>
              <linearGradient id="levelGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#39FF14" />
                <stop offset="100%" stopColor="#00D4AA" />
              </linearGradient>
            </defs>
          </svg>
          
          {/* Level Number */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
              {level}
            </span>
            <span className="text-[8px] text-[#A6AAB8] uppercase tracking-wider">LVL</span>
          </div>
        </motion.div>
        
        {/* XP Info */}
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#39FF14]" />
            <span className="text-sm font-medium text-[#A6AAB8]">Level {level} Explorer</span>
          </div>
          
          <div className="mt-3">
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="text-[#A6AAB8]">XP Progress</span>
              <span className="text-[#39FF14] font-medium">
                {xp.toLocaleString()} / {xpToNextLevel.toLocaleString()}
              </span>
            </div>
            <div className="h-2.5 bg-[rgba(244,246,250,0.08)] rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-[#39FF14] to-[#00D4AA] rounded-full relative overflow-hidden"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              >
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
              </motion.div>
            </div>
          </div>
          
          {/* Next Level Info */}
          <div className="flex items-center gap-1 mt-2">
            <Star className="w-3 h-3 text-[#39FF14]" />
            <span className="text-xs text-[#A6AAB8]">
              {(xpToNextLevel - xp).toLocaleString()} XP to Level {level + 1}
            </span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

// Mini level badge for lists
export function LevelBadge({ level, className }: { level: number; className?: string }) {
  return (
    <div 
      className={cn(
        'inline-flex items-center justify-center w-6 h-6 rounded-md bg-gradient-to-br from-[#39FF14] to-[#00D4AA] text-[10px] font-bold text-[#07080B]',
        className
      )}
    >
      {level}
    </div>
  );
}
