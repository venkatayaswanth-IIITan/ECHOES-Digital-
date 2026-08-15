import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const LandingNavbar: React.FC = () => {
  const navigate = useNavigate();
  const { settings, updateSettings } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-background/90 dark:bg-stone-950/90 backdrop-blur-md shadow-soft border-b border-stone-200/60 dark:border-stone-800/60 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-stone-800 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-stone-950" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif tracking-widest text-lg font-bold text-stone-900 dark:text-stone-100">
              ECHOES
            </span>
            <span className="text-[9px] uppercase tracking-widest text-gold-700 dark:text-gold-400 font-medium -mt-1">
              Digital Legacy
            </span>
          </div>
        </Link>

        {/* Center navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600 dark:text-stone-300">
          <a href="#how-it-works" className="hover:text-stone-950 dark:hover:text-white transition-colors">
            How It Works
          </a>
          <a href="#memories" className="hover:text-stone-950 dark:hover:text-white transition-colors">
            Memories
          </a>
          <a href="#timeline" className="hover:text-stone-950 dark:hover:text-white transition-colors">
            Timeline
          </a>
          <a href="#stories" className="hover:text-stone-950 dark:hover:text-white transition-colors">
            Stories
          </a>
          <a href="#voice" className="hover:text-stone-950 dark:hover:text-white transition-colors">
            Voice
          </a>
          <a href="#privacy" className="hover:text-stone-950 dark:hover:text-white transition-colors">
            Privacy
          </a>
        </nav>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center gap-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-xs font-semibold text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white transition-colors px-3 py-2"
          >
            Sign In
          </button>
          
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-stone-950 bg-gold-400 hover:bg-gold-300 shadow-sm hover:shadow-glow-gold transition-all active:scale-95"
          >
            <span>Create a Digital Memory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile menu hamburger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-3 pb-6 bg-white/95 dark:bg-stone-900/95 backdrop-blur-xl border-b border-stone-200 dark:border-stone-800 shadow-luxury animate-fade-in">
          <nav className="flex flex-col gap-3 py-2 text-sm font-medium text-stone-700 dark:text-stone-300">
            <a 
              href="#how-it-works" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              How It Works
            </a>
            <a 
              href="#memories" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              Memories Vault
            </a>
            <a 
              href="#timeline" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              Life Timeline
            </a>
            <a 
              href="#stories" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              Editorial Stories
            </a>
            <a 
              href="#voice" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              Voice Experience
            </a>
            <a 
              href="#privacy" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              Privacy & Consent
            </a>

            <div className="pt-4 border-t border-stone-200 dark:border-stone-800 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/dashboard');
                }}
                className="w-full py-2.5 text-center text-xs font-medium text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 rounded-xl"
              >
                Sign In
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/dashboard');
                }}
                className="w-full py-3 text-center text-xs font-bold text-stone-950 bg-gold-400 rounded-xl shadow-md"
              >
                Create a Digital Memory
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
