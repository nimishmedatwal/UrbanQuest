import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import { 
  Map, 
  BarChart3, 
  Target, 
  Users, 
  Share2,
  Clock
} from 'lucide-react';

const dashboardFeatures = [
  {
    icon: Map,
    title: 'City Map',
    description: 'Fog-of-war, heatmap, and filters. See your exploration in real-time.',
    preview: 'map',
  },
  {
    icon: BarChart3,
    title: 'Stats',
    description: 'Coverage, distance, streaks. All your metrics in one place.',
    preview: 'stats',
  },
  {
    icon: Target,
    title: 'Goals',
    description: 'Weekly targets + reminders. Stay motivated and on track.',
    preview: 'goals',
  },
];

const additionalFeatures = [
  {
    icon: Users,
    title: 'Neighborhood List',
    description: 'Track progress by district',
  },
  {
    icon: Clock,
    title: 'Timeline',
    description: 'View your exploration history',
  },
  {
    icon: Share2,
    title: 'Share Snapshot',
    description: 'Share achievements with friends',
  },
];

export function DashboardPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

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
    hidden: { opacity: 0, y: 30 },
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
    <section 
      ref={ref}
      className="relative py-24 px-6"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07080B] via-[#0E111A] to-[#07080B]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(57,255,20,0.1)] text-[#39FF14] text-sm font-medium mb-4">
            Dashboard
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
            A dashboard built for
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-[#00D4AA]">
              explorers
            </span>
          </h2>
          <p className="mt-4 text-lg text-[#A6AAB8] max-w-2xl mx-auto">
            Map, stats, and goals—organized so you can focus on the streets, not the UI.
          </p>
        </motion.div>

        {/* Main Feature Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {dashboardFeatures.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <GlassCard 
                className="p-6 h-full group hover:border-[rgba(57,255,20,0.3)] transition-all duration-300"
                hover
              >
                {/* Accent Line */}
                <div className="h-1 w-full bg-gradient-to-r from-[#39FF14] to-[#00D4AA] rounded-full mb-6 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-[rgba(57,255,20,0.1)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-[#39FF14]" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-[#F4F6FA] font-[family-name:var(--font-heading)] mb-2">
                  {feature.title}
                </h3>
                <p className="text-[#A6AAB8] leading-relaxed">
                  {feature.description}
                </p>

                {/* Preview Mock */}
                <div className="mt-6 p-4 rounded-xl bg-[rgba(7,8,11,0.5)] border border-[rgba(244,246,250,0.05)]">
                  {feature.preview === 'map' && (
                    <div className="h-24 bg-[#0a1628] rounded-lg relative overflow-hidden">
                      <div className="absolute inset-0 opacity-30">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[#39FF14] blur-xl" />
                        <div className="absolute top-1/3 left-1/3 w-2 h-2 rounded-full bg-[#39FF14]" />
                        <div className="absolute top-2/3 left-2/3 w-2 h-2 rounded-full bg-[#39FF14]" />
                      </div>
                    </div>
                  )}
                  {feature.preview === 'stats' && (
                    <div className="h-24 flex items-end justify-between gap-2 px-2">
                      {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                        <div 
                          key={i} 
                          className="flex-1 bg-gradient-to-t from-[#39FF14] to-[#00D4AA] rounded-t-sm"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  )}
                  {feature.preview === 'goals' && (
                    <div className="h-24 space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-[rgba(244,246,250,0.08)] rounded-full overflow-hidden">
                          <div className="w-3/4 h-full bg-[#39FF14] rounded-full" />
                        </div>
                        <span className="text-xs text-[#A6AAB8]">75%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-[rgba(244,246,250,0.08)] rounded-full overflow-hidden">
                          <div className="w-1/2 h-full bg-[#00D4AA] rounded-full" />
                        </div>
                        <span className="text-xs text-[#A6AAB8]">50%</span>
                      </div>
                    </div>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Features */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {additionalFeatures.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <GlassCard 
                variant="subtle"
                className="p-4 flex items-center gap-4 hover:border-[rgba(57,255,20,0.2)] transition-colors"
                hover
              >
                <div className="w-10 h-10 rounded-lg bg-[rgba(57,255,20,0.1)] flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-5 h-5 text-[#39FF14]" />
                </div>
                <div>
                  <h4 className="font-medium text-[#F4F6FA]">{feature.title}</h4>
                  <p className="text-sm text-[#A6AAB8]">{feature.description}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default DashboardPreview;
