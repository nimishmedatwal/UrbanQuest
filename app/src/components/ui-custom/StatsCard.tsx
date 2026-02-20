import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { GlassCard } from './GlassCard';
import type { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
  className?: string;
  delay?: number;
  glow?: boolean;
}

export function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  className,
  delay = 0,
  glow = false,
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <GlassCard 
        className={cn('p-5', className)} 
        glow={glow}
        hover
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-xs font-medium text-[#A6AAB8] uppercase tracking-wider font-[family-name:var(--font-mono)]">
              {title}
            </p>
            <motion.h3 
              className="text-2xl font-bold text-[#F4F6FA] mt-1 font-[family-name:var(--font-heading)]"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: delay + 0.2 }}
            >
              {value}
            </motion.h3>
            {subtitle && (
              <p className="text-sm text-[#A6AAB8] mt-1">{subtitle}</p>
            )}
            {trend && (
              <div className="flex items-center gap-1 mt-2">
                <span 
                  className={cn(
                    'text-xs font-medium',
                    trend.direction === 'up' ? 'text-[#39FF14]' : 'text-red-400'
                  )}
                >
                  {trend.direction === 'up' ? '+' : '-'}{trend.value}%
                </span>
                <span className="text-xs text-[#A6AAB8]">vs last week</span>
              </div>
            )}
          </div>
          <div className="w-10 h-10 rounded-xl bg-[rgba(57,255,20,0.1)] flex items-center justify-center">
            <Icon className="w-5 h-5 text-[#39FF14]" />
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

// Compact variant for sidebar
export function StatsCardCompact({
  title,
  value,
  icon: Icon,
  className,
}: Omit<StatsCardProps, 'subtitle' | 'trend' | 'delay' | 'glow'>) {
  return (
    <GlassCard variant="subtle" className={cn('p-3', className)}>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[rgba(57,255,20,0.1)] flex items-center justify-center flex-shrink-0">
          <Icon className="w-4 h-4 text-[#39FF14]" />
        </div>
        <div className="min-w-0">
          <p className="text-[10px] font-medium text-[#A6AAB8] uppercase tracking-wider font-[family-name:var(--font-mono)]">
            {title}
          </p>
          <p className="text-lg font-bold text-[#F4F6FA] font-[family-name:var(--font-heading)] truncate">
            {value}
          </p>
        </div>
      </div>
    </GlassCard>
  );
}
