import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAppStore, useIsAuthenticated } from '@/store';
import { Hero } from '@/sections/landing/Hero';
import { Features } from '@/sections/landing/Features';
import { Steps } from '@/sections/landing/Steps';
import { DashboardPreview } from '@/sections/landing/DashboardPreview';
import { CTA, Footer } from '@/sections/landing/CTA';
import { DashboardLayout } from '@/sections/dashboard/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Navigation, Menu, X } from 'lucide-react';

// Create Query Client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

// Navigation Component
function NavigationBar({ 
  isScrolled, 
  onSignIn 
}: { 
  isScrolled: boolean; 
  onSignIn: () => void;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'glass-strong border-b border-[rgba(244,246,250,0.08)]' 
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#39FF14] to-[#00D4AA] flex items-center justify-center">
            <Navigation className="w-4 h-4 text-[#07080B]" />
          </div>
          <span className="text-lg font-bold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
            CityQuest
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-[#A6AAB8] hover:text-[#F4F6FA] transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="text-sm text-[#A6AAB8] hover:text-[#F4F6FA] transition-colors">
            How it Works
          </a>
          <a href="#dashboard" className="text-sm text-[#A6AAB8] hover:text-[#F4F6FA] transition-colors">
            Dashboard
          </a>
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Button
            variant="ghost"
            onClick={onSignIn}
            className="text-[#A6AAB8] hover:text-[#F4F6FA] hover:bg-[rgba(244,246,250,0.05)]"
          >
            Sign In
          </Button>
          <Button
            onClick={onSignIn}
            className="bg-[#39FF14] text-[#07080B] hover:bg-[#2de00d] font-medium"
          >
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden w-10 h-10 flex items-center justify-center text-[#F4F6FA]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="md:hidden glass-strong border-t border-[rgba(244,246,250,0.08)]"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <nav className="flex flex-col p-6 space-y-4">
              <a 
                href="#features" 
                className="text-[#A6AAB8] hover:text-[#F4F6FA] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Features
              </a>
              <a 
                href="#how-it-works" 
                className="text-[#A6AAB8] hover:text-[#F4F6FA] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                How it Works
              </a>
              <a 
                href="#dashboard" 
                className="text-[#A6AAB8] hover:text-[#F4F6FA] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Dashboard
              </a>
              <hr className="border-[rgba(244,246,250,0.08)]" />
              <Button
                onClick={() => {
                  onSignIn();
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-[#39FF14] text-[#07080B] hover:bg-[#2de00d] font-medium"
              >
                Get Started
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

// Landing Page Component
function LandingPage({ onSignIn }: { onSignIn: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#07080B]">
      <NavigationBar isScrolled={isScrolled} onSignIn={onSignIn} />
      
      <main>
        <Hero onScrollToFeatures={scrollToFeatures} />
        
        <div id="features">
          <Features />
        </div>
        
        <div id="how-it-works">
          <Steps />
        </div>
        
        <div id="dashboard">
          <DashboardPreview />
        </div>
        
        <CTA />
      </main>
      
      <Footer />
    </div>
  );
}

// Main App Component
function App() {
  const isAuthenticated = useIsAuthenticated();
  const { setAuthenticated, setUser } = useAppStore();

  const handleSignIn = () => {
    // Simulate authentication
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
    <QueryClientProvider client={queryClient}>
      <div className="relative">
        {/* Noise Overlay */}
        <div className="noise-overlay" />
        
        <AnimatePresence mode="wait">
          {isAuthenticated ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <DashboardLayout />
            </motion.div>
          ) : (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <LandingPage onSignIn={handleSignIn} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </QueryClientProvider>
  );
}

export default App;
