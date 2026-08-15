import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart, Shield } from 'lucide-react';

export const FooterSection: React.FC = () => {
  return (
    <footer className="bg-stone-950 text-stone-400 py-16 border-t border-stone-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-stone-800">
          
          {/* Col 1 & 2: Brand & Mission */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-gold-400 to-stone-800 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-stone-950" />
              </div>
              <span className="font-serif tracking-widest text-lg font-bold text-stone-100">
                ECHOES
              </span>
            </Link>

            <p className="text-sm font-serif italic text-gold-300">
              "Preserving stories. Respecting memories."
            </p>

            <p className="text-xs text-stone-400 max-w-sm leading-relaxed">
              ECHOES is a digital legacy archive and respectful AI simulation platform helping families safeguard the voices, photographs, and wisdom of people who shaped their lives.
            </p>
          </div>

          {/* Col 3: Product */}
          <div>
            <h4 className="font-semibold text-stone-200 uppercase tracking-wider mb-4 text-[11px]">
              Product
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/dashboard" className="hover:text-gold-300 transition-colors">
                  Digital Dashboard
                </Link>
              </li>
              <li>
                <Link to="/people" className="hover:text-gold-300 transition-colors">
                  My People
                </Link>
              </li>
              <li>
                <Link to="/memories" className="hover:text-gold-300 transition-colors">
                  Memory Vault
                </Link>
              </li>
              <li>
                <Link to="/timeline" className="hover:text-gold-300 transition-colors">
                  Life Timeline
                </Link>
              </li>
              <li>
                <Link to="/stories" className="hover:text-gold-300 transition-colors">
                  Editorial Stories
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Platform & Ethics */}
          <div>
            <h4 className="font-semibold text-stone-200 uppercase tracking-wider mb-4 text-[11px]">
              Ethics & Trust
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#how-it-works" className="hover:text-gold-300 transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-gold-300 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-gold-300 transition-colors">
                  Consent Framework
                </a>
              </li>
              <li>
                <Link to="/settings/privacy" className="hover:text-gold-300 transition-colors">
                  Data Sovereignty
                </Link>
              </li>
              <li>
                <Link to="/settings/security" className="hover:text-gold-300 transition-colors">
                  Security & Encryption
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Company */}
          <div>
            <h4 className="font-semibold text-stone-200 uppercase tracking-wider mb-4 text-[11px]">
              Organization
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#about" className="hover:text-gold-300 transition-colors">
                  About ECHOES
                </a>
              </li>
              <li>
                <a href="mailto:support@echoeslegacy.org" className="hover:text-gold-300 transition-colors">
                  Contact & Support
                </a>
              </li>
              <li>
                <span className="text-stone-500">Terms of Service</span>
              </li>
              <li>
                <span className="text-stone-500">Security Whitepaper</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
          <p>© 2026 ECHOES Digital Legacy Archive. Built with respect and care.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-gold-400">
              <Shield className="w-3.5 h-3.5" /> Private by Design
            </span>
            <span>•</span>
            <span>All AI simulations clearly labeled</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
