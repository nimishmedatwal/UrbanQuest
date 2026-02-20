import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import { ProgressRing } from '@/components/ui-custom/ProgressRing';
import { 
  UserCircle, 
  Upload, 
  Map as MapIcon, 
  BarChart3, 
  Trophy,
  ChevronRight,
  Check,
  Shield,
  Zap,
  Star
} from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Connect your Google account',
    description: 'Secure, read-only access to your Location History. We never store raw paths—only aggregated area counts.',
    icon: UserCircle,
    action: 'Connect Google',
    color: '#39FF14',
  },
  {
    number: '02',
    title: 'Import your location history',
    description: 'We convert your timeline into a private map layer. Everything stays on your device unless you choose to share.',
    icon: Upload,
    action: 'Import Timeline',
    color: '#00D4AA',
    badge: 'Private by default',
  },
  {
    number: '03',
    title: 'Visualize explored vs unexplored',
    description: 'Visited streets light up. Unvisited areas stay in the fog. Zoom, pan, and plan your next adventure.',
    icon: MapIcon,
    action: 'View Map',
    color: '#0EA5E9',
  },
  {
    number: '04',
    title: 'Track your exploration stats',
    description: 'Distance, streaks, and coverage. Set a goal—then beat it. Watch your exploration percentage grow.',
    icon: BarChart3,
    action: 'See Stats',
    color: '#8B5CF6',
    showProgress: true,
  },
  {
    number: '05',
    title: 'Gamify your progress',
    description: 'Unlock badges for new neighborhoods, early mornings, and long walks. Level up as you explore.',
    icon: Trophy,
    action: 'View Achievements',
    color: '#F59E0B',
    showBadges: true,
  },
];

export function Steps() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section 
      ref={ref}
      className="relative py-24 px-6 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#07080B]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0c12] via-transparent to-[#0a0c12]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(57,255,20,0.1)] text-[#39FF14] text-sm font-medium mb-4">
            How It Works
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
            Start exploring in
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-[#00D4AA]">
              5 simple steps
            </span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="space-y-24">
          {steps.map((step, index) => (
            <StepItem 
              key={step.number}
              step={step} 
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface StepItemProps {
  step: typeof steps[0];
  index: number;
}

function StepItem({ step, index }: StepItemProps) {
  const itemRef = useRef(null);
  const itemInView = useInView(itemRef, { once: true, margin: '-100px' });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={itemRef}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={itemInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {/* Text Content */}
      <div className="flex-1 text-center lg:text-left">
        <div className={`inline-flex items-center gap-3 mb-4 ${isEven ? '' : 'lg:flex-row-reverse'}`}>
          <span 
            className="text-sm font-medium uppercase tracking-wider font-[family-name:var(--font-mono)]"
            style={{ color: step.color }}
          >
            Step {step.number}
          </span>
          <div className="h-px w-12 bg-[rgba(244,246,250,0.1)]" />
        </div>
        
        <h3 className="text-3xl md:text-4xl font-bold text-[#F4F6FA] font-[family-name:var(--font-heading)] mb-4">
          {step.title}
        </h3>
        
        <p className="text-lg text-[#A6AAB8] leading-relaxed max-w-xl">
          {step.description}
        </p>

        {step.badge && (
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(57,255,20,0.1)] text-[#39FF14] text-sm">
            <Shield className="w-4 h-4" />
            {step.badge}
          </div>
        )}

        <button 
          className="mt-6 inline-flex items-center gap-2 text-[#39FF14] font-medium hover:gap-3 transition-all"
        >
          {step.action}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Visual Card */}
      <div className="flex-1 w-full max-w-md">
        <GlassCard 
          className="p-8 relative overflow-visible"
          gridPattern
          accentLine
        >
          {/* Step-specific visual content */}
          <div className="flex flex-col items-center justify-center py-8">
            {step.showProgress ? (
              <ProgressRing progress={12} size={160} strokeWidth={8}>
                <span className="text-xs text-[#A6AAB8] mt-1 uppercase tracking-wider font-[family-name:var(--font-mono)]">
                  Coverage
                </span>
              </ProgressRing>
            ) : step.showBadges ? (
              <div className="flex items-center gap-4">
                {[
                  { icon: Star, color: '#39FF14', earned: true },
                  { icon: Zap, color: '#8B5CF6', earned: true },
                  { icon: Trophy, color: '#F59E0B', earned: false },
                ].map((badge, i) => (
                  <div
                    key={i}
                    className={`w-16 h-16 rounded-full flex items-center justify-center ${
                      badge.earned 
                        ? 'bg-[rgba(57,255,20,0.15)]' 
                        : 'bg-[rgba(166,170,184,0.1)]'
                    }`}
                  >
                    <badge.icon 
                      className="w-8 h-8" 
                      style={{ color: badge.earned ? badge.color : '#A6AAB8' }}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div 
                className="w-24 h-24 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: `${step.color}15` }}
              >
                <step.icon 
                  className="w-12 h-12" 
                  style={{ color: step.color }}
                />
              </div>
            )}
          </div>

          {/* Decorative elements */}
          <div 
            className="absolute -top-4 -right-4 w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: step.color }}
          >
            <Check className="w-4 h-4 text-[#07080B]" />
          </div>
        </GlassCard>
      </div>
    </motion.div>
  );
}

export default Steps;
