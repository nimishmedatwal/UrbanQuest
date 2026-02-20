import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'strong' | 'subtle';
  glow?: boolean;
  gridPattern?: boolean;
  accentLine?: boolean;
  hover?: boolean;
  onClick?: () => void;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ 
    children, 
    className, 
    variant = 'default', 
    glow = false, 
    gridPattern = false,
    accentLine = false,
    hover = false,
    onClick 
  }, ref) => {
    const baseStyles = 'relative overflow-hidden rounded-[28px]';
    
    const variantStyles = {
      default: 'bg-[rgba(14,17,26,0.72)] backdrop-blur-xl border border-[rgba(244,246,250,0.10)]',
      strong: 'bg-[rgba(14,17,26,0.88)] backdrop-blur-2xl border border-[rgba(244,246,250,0.12)]',
      subtle: 'bg-[rgba(14,17,26,0.45)] backdrop-blur-lg border border-[rgba(244,246,250,0.06)]',
    };
    
    const glowStyles = glow ? 'shadow-[0_0_40px_rgba(57,255,20,0.12)]' : 'shadow-[0_28px_80px_rgba(0,0,0,0.55)]';
    
    const hoverStyles = hover ? 'transition-all duration-300 hover:shadow-[0_0_60px_rgba(57,255,20,0.18)] hover:border-[rgba(57,255,20,0.2)] cursor-pointer' : '';
    
    return (
      <motion.div
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], glowStyles, hoverStyles, className)}
        onClick={onClick}
        whileHover={hover ? { scale: 1.01 } : undefined}
        whileTap={hover ? { scale: 0.99 } : undefined}
      >
        {accentLine && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[18%] h-1 bg-[#39FF14] rounded-b-sm" />
        )}
        {gridPattern && (
          <div 
            className="absolute inset-0 opacity-[0.08] pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(rgba(57, 255, 20, 0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(57, 255, 20, 0.5) 1px, transparent 1px)
              `,
              backgroundSize: '24px 24px',
            }}
          />
        )}
        <div className="relative z-10">{children}</div>
      </motion.div>
    );
  }
);

GlassCard.displayName = 'GlassCard';
