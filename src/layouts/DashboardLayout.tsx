import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  Sparkles, 
  LayoutDashboard, 
  Users, 
  Archive, 
  MessageSquare, 
  Calendar, 
  BookOpen, 
  HeartHandshake, 
  Settings, 
  Plus, 
  Menu, 
  X, 
  Search, 
  Bell, 
  LogOut, 
  ChevronRight,
  ShieldCheck,
  Moon,
  Sun
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MemoryModal } from '../components/ui/MemoryModal';
import { UploadMemoryModal } from '../components/ui/UploadMemoryModal';
import { StoryReaderModal } from '../components/ui/StoryReaderModal';
import { TimelineDetailModal } from '../components/ui/TimelineDetailModal';
import { ToastContainer } from '../components/ui/ToastContainer';

export const DashboardLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { settings, updateSettings, setIsUploadModalOpen, personas } = useApp();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'My People', path: '/people', icon: Users },
    { label: 'Memories', path: '/memories', icon: Archive },
    { label: 'Conversations', path: '/conversations', icon: MessageSquare },
    { label: 'Timeline', path: '/timeline', icon: Calendar },
    { label: 'Stories', path: '/stories', icon: BookOpen },
    { label: 'Family', path: '/family', icon: HeartHandshake },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  const toggleTheme = () => {
    updateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' });
  };

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (globalSearch.trim()) {
      navigate(`/memories?search=${encodeURIComponent(globalSearch.trim())}`);
    }
  };

  return (
    <div className="min-h-screen bg-background dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col md:flex-row antialiased">
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col justify-between w-64 lg:w-72 bg-white/95 dark:bg-stone-900/95 border-r border-stone-200/80 dark:border-stone-800 p-5 shrink-0 sticky top-0 h-screen z-30 shadow-soft">
        
        {/* Top: Logo & New Memory CTA */}
        <div>
          <div className="flex items-center justify-between mb-8 px-2">
            <NavLink to="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-gold-400 to-stone-800 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <Sparkles className="w-4 h-4 text-stone-950" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif tracking-widest text-base font-bold text-stone-900 dark:text-stone-100">
                  ECHOES
                </span>
                <span className="text-[8px] uppercase tracking-widest text-gold-700 dark:text-gold-400 font-medium -mt-1">
                  Digital Archive
                </span>
              </div>
            </NavLink>

            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              title="Toggle Theme"
            >
              {settings.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Quick Action Button: Add Memory */}
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-gold-400 hover:bg-gold-300 text-stone-950 font-bold text-xs shadow-sm hover:shadow-glow-gold transition-all mb-6 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Preserve Memory</span>
          </button>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-sand-100 dark:bg-stone-800 text-stone-950 dark:text-stone-50 shadow-sm border border-sand-200 dark:border-stone-700 font-bold'
                      : 'text-stone-600 dark:text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800/60 hover:text-stone-900 dark:hover:text-stone-200'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-gold-700 dark:text-gold-400' : 'text-stone-400'}`} />
                  <span className="flex-1">{item.label}</span>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-gold-600" />}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Profile info */}
        <div className="pt-4 border-t border-stone-200/80 dark:border-stone-800">
          <div 
            onClick={() => navigate('/settings')}
            className="flex items-center gap-3 p-2 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800/80 cursor-pointer transition-colors"
          >
            <img
              src={settings.avatar}
              alt={settings.name}
              className="w-9 h-9 rounded-full object-cover border border-gold-400/40"
            />
            <div className="flex-1 min-w-0">
              <h5 className="text-xs font-bold text-stone-900 dark:text-stone-100 truncate">
                {settings.name}
              </h5>
              <p className="text-[10px] text-stone-500 truncate">{settings.email}</p>
            </div>
          </div>
        </div>

      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Navbar */}
        <header className="sticky top-0 z-20 bg-white/80 dark:bg-stone-900/80 backdrop-blur-md border-b border-stone-200/80 dark:border-stone-800 px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
          
          {/* Mobile hamburger & brand */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setMobileNavOpen(true)}
              className="p-2 rounded-xl text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            <NavLink to="/" className="font-serif font-bold text-stone-900 dark:text-stone-100 text-sm tracking-wider">
              ECHOES
            </NavLink>
          </div>

          {/* Global search */}
          <form onSubmit={handleGlobalSearch} className="hidden sm:flex items-center relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5" />
            <input
              type="text"
              placeholder="Search preserved memories, stories, or people..."
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-full bg-stone-100 dark:bg-stone-800/90 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-gold-500/40"
            />
          </form>

          {/* Right quick actions */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-1.5 text-xs text-stone-500 bg-sand-50 dark:bg-stone-800 px-3 py-1.5 rounded-full border border-sand-200 dark:border-stone-700">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Encrypted Vault</span>
            </div>

            <button
              onClick={() => navigate('/people/create')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-stone-900 dark:text-stone-100 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 border border-stone-200 dark:border-stone-700 transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-gold-600" />
              <span>New Person</span>
            </button>

            <button
              onClick={() => navigate('/')}
              className="text-xs font-medium text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 px-2 py-1"
              title="Landing Page"
            >
              Public Site
            </button>
          </div>
        </header>

        {/* Page Content Outlet */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-24 md:pb-8">
          <Outlet />
        </main>

        {/* Mobile Bottom Navigation Bar */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-stone-900/95 backdrop-blur-lg border-t border-stone-200 dark:border-stone-800 py-2 px-4 flex items-center justify-around shadow-luxury">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 text-[10px] font-medium ${
                isActive ? 'text-gold-700 dark:text-gold-400 font-bold' : 'text-stone-500'
              }`
            }
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Home</span>
          </NavLink>

          <NavLink
            to="/people"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 text-[10px] font-medium ${
                isActive ? 'text-gold-700 dark:text-gold-400 font-bold' : 'text-stone-500'
              }`
            }
          >
            <Users className="w-4 h-4" />
            <span>People</span>
          </NavLink>

          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="flex items-center justify-center w-10 h-10 -mt-4 rounded-full bg-gold-400 text-stone-950 shadow-md active:scale-95"
            aria-label="Add Memory"
          >
            <Plus className="w-5 h-5" />
          </button>

          <NavLink
            to="/memories"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 text-[10px] font-medium ${
                isActive ? 'text-gold-700 dark:text-gold-400 font-bold' : 'text-stone-500'
              }`
            }
          >
            <Archive className="w-4 h-4" />
            <span>Memories</span>
          </NavLink>

          <NavLink
            to="/conversations"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 text-[10px] font-medium ${
                isActive ? 'text-gold-700 dark:text-gold-400 font-bold' : 'text-stone-500'
              }`
            }
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat</span>
          </NavLink>
        </div>

        {/* Mobile Slide-out Drawer */}
        {mobileNavOpen && (
          <div className="md:hidden fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-sm flex">
            <div className="w-4/5 max-w-xs bg-white dark:bg-stone-900 h-full p-6 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-stone-800 mb-6">
                  <span className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                    ECHOES
                  </span>
                  <button
                    onClick={() => setMobileNavOpen(false)}
                    className="p-1 rounded-lg text-stone-500"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="space-y-2">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={() => setMobileNavOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
                      >
                        <Icon className="w-4 h-4 text-gold-600" />
                        <span>{item.label}</span>
                      </NavLink>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-4 border-t border-stone-200 dark:border-stone-800">
                <button
                  onClick={() => {
                    setMobileNavOpen(false);
                    navigate('/');
                  }}
                  className="w-full py-2.5 text-center text-xs font-semibold text-stone-600 dark:text-stone-300 bg-stone-100 dark:bg-stone-800 rounded-xl"
                >
                  Return to Landing
                </button>
              </div>
            </div>

            <div className="flex-1" onClick={() => setMobileNavOpen(false)} />
          </div>
        )}

      </div>

      {/* Global Interactive Modals */}
      <MemoryModal />
      <UploadMemoryModal />
      <StoryReaderModal />
      <TimelineDetailModal />
      <ToastContainer />
    </div>
  );
};
