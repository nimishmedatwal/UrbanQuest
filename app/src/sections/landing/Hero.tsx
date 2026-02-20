import { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import { GlobeScene } from '@/components/3d/Globe';
import { ChevronDown, Sparkles, ArrowRight } from 'lucide-react';
import { useAppStore } from '@/store';

interface HeroProps {
  onScrollToFeatures: () => void;
}

export function Hero({ onScrollToFeatures }: HeroProps) {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { setAuthenticated, setUser } = useAppStore();

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut' as const,
      },
    },
  };

  const handleGetStarted = () => {
    // Simulate authentication for demo
    setUser({
      id: 'demo-user',
      email: 'demo@cityquest.app',
      name: 'Demo Explorer',
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
    });
    setAuthenticated(true);
  };

  return (
    <section 
      ref={ref}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Vignette */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&q=80"
          alt="City aerial view"
          className="w-full h-full object-cover"
        />
        <div className="vignette" />
      </div>

      {/* 3D Globe Background (subtle) */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[60vw] h-[60vw] opacity-40 pointer-events-none z-[1]">
        <GlobeScene />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center"
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(57,255,20,0.1)] border border-[rgba(57,255,20,0.2)] text-[#39FF14] text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            <span>Now in Beta</span>
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#F4F6FA] font-[family-name:var(--font-heading)] leading-[0.95] tracking-tight"
        >
          See how much of
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-[#00D4AA]">
            your city
          </span>
          {" you've"}
          <br />
          explored.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="mt-8 text-lg md:text-xl text-[#A6AAB8] max-w-2xl mx-auto leading-relaxed"
        >
          Import your location history. Reveal the map. Unlock achievements.
          <br className="hidden md:block" />
          Turn your daily walks into an epic exploration game.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            onClick={handleGetStarted}
            className="group relative px-8 py-6 text-lg font-semibold bg-[#39FF14] text-[#07080B] hover:bg-[#2de00d] rounded-2xl transition-all duration-300 shadow-[0_0_40px_rgba(57,255,20,0.3)] hover:shadow-[0_0_60px_rgba(57,255,20,0.5)]"
          >
            <span className="flex items-center gap-2">
              Start Exploring
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            onClick={onScrollToFeatures}
            className="px-8 py-6 text-lg font-semibold border-[rgba(244,246,250,0.2)] text-[#F4F6FA] hover:bg-[rgba(244,246,250,0.05)] rounded-2xl"
          >
            Learn More
          </Button>
        </motion.div>

        {/* Stats Preview */}
        <motion.div
          variants={itemVariants}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {[
            { value: '50K+', label: 'Explorers' },
            { value: '2M+', label: 'Areas Discovered' },
            { value: '100+', label: 'Cities' },
            { value: '1M+', label: 'Km Traveled' },
          ].map((stat) => (
            <GlassCard
              key={stat.label}
              variant="subtle"
              className="p-4 text-center"
            >
              <p className="text-2xl md:text-3xl font-bold text-[#39FF14] font-[family-name:var(--font-heading)]">
                {stat.value}
              </p>
              <p className="text-xs text-[#A6AAB8] uppercase tracking-wider mt-1">
                {stat.label}
              </p>
            </GlassCard>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <button
          onClick={onScrollToFeatures}
          className="flex flex-col items-center gap-2 text-[#A6AAB8] hover:text-[#39FF14] transition-colors"
        >
          <span className="text-xs uppercase tracking-wider font-[family-name:var(--font-mono)]">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </button>
      </motion.div>
    </section>
  );
}

export default Hero;
