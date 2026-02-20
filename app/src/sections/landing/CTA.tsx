import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Sparkles } from 'lucide-react';
import { useAppStore } from '@/store';

export function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { setAuthenticated, setUser } = useAppStore();

  const handleGetStarted = () => {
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
      className="relative py-24 px-6 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1920&q=80"
          alt="City skyline"
          className="w-full h-full object-cover"
        />
        <div className="vignette" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080B] via-transparent to-[#07080B]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(57,255,20,0.1)] border border-[rgba(57,255,20,0.2)] text-[#39FF14] text-sm font-medium mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Sparkles className="w-4 h-4" />
            <span>Join 50,000+ explorers</span>
          </motion.div>

          {/* Headline */}
          <h2 className="text-4xl md:text-6xl font-bold text-[#F4F6FA] font-[family-name:var(--font-heading)] leading-tight">
            Ready to see your city
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-[#00D4AA]">
              differently?
            </span>
          </h2>

          {/* Subheadline */}
          <p className="mt-6 text-lg text-[#A6AAB8] max-w-2xl mx-auto">
            Connect your account and reveal the map in under a minute. 
            Start your exploration journey today.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={handleGetStarted}
              className="group relative px-8 py-6 text-lg font-semibold bg-[#39FF14] text-[#07080B] hover:bg-[#2de00d] rounded-2xl transition-all duration-300 shadow-[0_0_40px_rgba(57,255,20,0.3)] hover:shadow-[0_0_60px_rgba(57,255,20,0.5)]"
            >
              <span className="flex items-center gap-2">
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="px-8 py-6 text-lg font-semibold border-[rgba(244,246,250,0.2)] text-[#F4F6FA] hover:bg-[rgba(244,246,250,0.05)] rounded-2xl"
            >
              <Shield className="w-5 h-5 mr-2" />
              Learn About Privacy
            </Button>
          </div>

          {/* Trust Indicators */}
          <motion.div
            className="mt-12 flex flex-wrap items-center justify-center gap-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {[
              'No credit card required',
              'Free forever plan',
              'Cancel anytime',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-[#A6AAB8]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#39FF14]" />
                {item}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  const footerLinks = {
    Product: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
    Company: ['About', 'Blog', 'Careers', 'Press'],
    Resources: ['Documentation', 'Help Center', 'Community', 'Contact'],
    Legal: ['Privacy', 'Terms', 'Cookies', 'Licenses'],
  };

  return (
    <footer className="relative py-16 px-6 border-t border-[rgba(244,246,250,0.08)]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#39FF14] to-[#00D4AA] flex items-center justify-center">
                <span className="text-xl font-bold text-[#07080B]">CQ</span>
              </div>
              <span className="text-xl font-bold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
                CityQuest
              </span>
            </div>
            <p className="text-[#A6AAB8] text-sm max-w-xs mb-4">
              Turn your daily walks into an epic exploration game. 
              Discover your city like never before.
            </p>
            <div className="flex items-center gap-4">
              {['Twitter', 'GitHub', 'Discord'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-8 h-8 rounded-lg bg-[rgba(244,246,250,0.05)] flex items-center justify-center text-[#A6AAB8] hover:text-[#39FF14] hover:bg-[rgba(57,255,20,0.1)] transition-colors"
                >
                  <span className="text-xs">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-[#F4F6FA] uppercase tracking-wider mb-4">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-[#A6AAB8] hover:text-[#39FF14] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-[rgba(244,246,250,0.08)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#A6AAB8]">
            © 2024 CityQuest. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-[#A6AAB8] hover:text-[#39FF14] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-[#A6AAB8] hover:text-[#39FF14] transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-sm text-[#A6AAB8] hover:text-[#39FF14] transition-colors">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default CTA;
