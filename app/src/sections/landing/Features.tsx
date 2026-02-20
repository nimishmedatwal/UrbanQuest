import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import { 
  Map, 
  BarChart3, 
  Trophy, 
  Shield, 
  Zap, 
  Users,
  Globe
} from 'lucide-react';

const features = [
  {
    icon: Map,
    title: 'Interactive Map',
    description: 'Visualize your exploration with fog-of-war, heatmaps, and grid overlays. See exactly where you\'ve been and what\'s left to discover.',
    color: '#39FF14',
  },
  {
    icon: BarChart3,
    title: 'Detailed Stats',
    description: 'Track your distance, coverage, streaks, and exploration time. Set goals and watch your progress grow.',
    color: '#00D4AA',
  },
  {
    icon: Trophy,
    title: 'Achievements & Badges',
    description: 'Unlock achievements for exploring new areas, maintaining streaks, and reaching milestones. Collect rare badges.',
    color: '#F59E0B',
  },
  {
    icon: Shield,
    title: 'Privacy First',
    description: 'Your location data stays on your device. We use read-only access and never store your raw location history.',
    color: '#8B5CF6',
  },
  {
    icon: Zap,
    title: 'Gamified Experience',
    description: 'Level up as you explore, earn XP, complete daily challenges, and compete with friends on leaderboards.',
    color: '#EF4444',
  },
  {
    icon: Users,
    title: 'Social Features',
    description: 'Compare your progress with friends, share your achievements, and discover new areas together.',
    color: '#0EA5E9',
  },
];

export function Features() {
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
      <div className="absolute inset-0 bg-gradient-to-b from-[#07080B] via-[#0a0c12] to-[#07080B]" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(57,255,20,0.1)] text-[#39FF14] text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
            Everything you need to
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-[#00D4AA]">
              explore your city
            </span>
          </h2>
          <p className="mt-4 text-lg text-[#A6AAB8] max-w-2xl mx-auto">
            CityQuest combines the best of fitness tracking, gaming, and mapping 
            to create a unique exploration experience.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <GlassCard 
                className="p-6 h-full group hover:border-[rgba(57,255,20,0.3)] transition-all duration-300"
                hover
              >
                {/* Icon */}
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${feature.color}15` }}
                >
                  <feature.icon 
                    className="w-6 h-6" 
                    style={{ color: feature.color }}
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-[#F4F6FA] font-[family-name:var(--font-heading)] mb-2">
                  {feature.title}
                </h3>
                <p className="text-[#A6AAB8] leading-relaxed">
                  {feature.description}
                </p>

                {/* Accent Line */}
                <div 
                  className="mt-4 h-0.5 w-12 rounded-full transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: feature.color }}
                />
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="text-[#A6AAB8] mb-4">
            Ready to start your exploration journey?
          </p>
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#39FF14] text-[#07080B] font-semibold rounded-xl hover:bg-[#2de00d] transition-colors shadow-[0_0_30px_rgba(57,255,20,0.3)]">
            <Globe className="w-5 h-5" />
            Get Started Free
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default Features;
