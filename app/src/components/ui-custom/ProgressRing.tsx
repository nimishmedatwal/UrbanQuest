import { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ProgressRingProps {
  progress: number; // 0-100
  size?: number;
  strokeWidth?: number;
  className?: string;
  children?: React.ReactNode;
  showPercentage?: boolean;
  animated?: boolean;
  duration?: number;
}

export function ProgressRing({
  progress,
  size = 200,
  strokeWidth = 8,
  className,
  children,
  showPercentage = true,
  animated = true,
  duration = 1.5,
}: ProgressRingProps) {
  const controls = useAnimation();
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;
  
  useEffect(() => {
    if (animated) {
      controls.start({
        strokeDashoffset: offset,
        transition: { duration, ease: 'easeOut' },
      });
    }
  }, [progress, offset, controls, animated, duration]);

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)} style={{ width: size, height: size }}>
      {/* Background ring */}
      <svg
        width={size}
        height={size}
        className="absolute inset-0 -rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(244, 246, 250, 0.08)"
          strokeWidth={strokeWidth}
        />
        {/* Progress ring */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#39FF14"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={controls}
          style={{
            filter: 'drop-shadow(0 0 8px rgba(57, 255, 20, 0.5))',
          }}
        />
      </svg>
      
      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center">
        {showPercentage && (
          <motion.span 
            className="text-5xl font-bold text-[#F4F6FA] font-[family-name:var(--font-heading)]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            {Math.round(progress)}%
          </motion.span>
        )}
        {children}
      </div>
    </div>
  );
}

// Smaller variant for stats
export function ProgressRingSmall({
  progress,
  size = 60,
  strokeWidth = 4,
  className,
}: Omit<ProgressRingProps, 'children' | 'showPercentage'>) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)} style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        className="absolute inset-0 -rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(244, 246, 250, 0.08)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#39FF14"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
    </div>
  );
}
