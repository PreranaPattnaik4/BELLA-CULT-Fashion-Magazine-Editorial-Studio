import React from 'react';
import { Sparkles, BookOpen, Camera, Share2, Compass, Layers, Menu, X, User, BookMarked } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'covers', label: 'Covers', icon: Layers },
    { id: 'flipbook', label: 'Digital Magazine', icon: BookOpen },
    { id: 'art-direction', label: 'Erica Rose Studio', icon: Camera },
    { id: 'womens-journal', label: "Women's Journal", icon: BookMarked },
    { id: 'model-profile', label: 'Model Profile', icon: User },
    { id: 'about-magazine', label: 'About Magazine', icon: Compass },
    { id: 'social', label: 'Campaigns', icon: Share2 },
    { id: 'ai-studio', label: 'AI Editorial Studio', icon: Sparkles },
    { id: 'services', label: 'Studio Services', icon: Compass },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#121212]/40 backdrop-blur-xl text-[#EFECE6] border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
      {/* Top Ticker */}
      <div className="bg-gradient-to-r from-[#C5A880]/90 via-[#D4AF37]/90 to-[#C5A880]/90 text-[#121212] py-1.5 px-4 text-xs font-serif tracking-widest text-center uppercase flex items-center justify-center gap-2 font-medium">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Issue No. 09 — The Silhouette of Time · Starring Virtual Muse Erica Rose (Creator: Prerana K. Pattnaik)</span>
        <span className="hidden md:inline">· Out Now Worldwide</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Tagline */}
          <div className="flex flex-col cursor-pointer" onClick={() => setCurrentTab('covers')}>
            <h1 className="text-2xl md:text-3xl font-serif tracking-[0.25em] font-light text-[#EFECE6] drop-shadow-md">
              BELLA CULT
            </h1>
            <div className="flex items-center gap-2 text-[10px] tracking-[0.3em] text-[#C5A880] font-sans uppercase font-medium">
              <span>Fashion</span>
              <span>·</span>
              <span>Beauty</span>
              <span>·</span>
              <span>Culture</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-none text-xs uppercase tracking-[0.12em] transition-all duration-300 ${
                    isActive
                      ? 'bg-[#C5A880] text-[#121212] font-semibold shadow-[0_0_15px_rgba(197,168,128,0.4)]'
                      : 'text-[#C8C5BE] hover:text-[#EFECE6] hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#EFECE6] hover:text-[#C5A880]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#121212]/95 backdrop-blur-xl border-b border-white/10 px-4 pt-2 pb-6 space-y-2 shadow-2xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm uppercase tracking-widest text-left transition-all ${
                  isActive
                    ? 'bg-[#C5A880] text-[#121212] font-semibold'
                    : 'text-[#C8C5BE] hover:bg-white/5 hover:text-[#EFECE6]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
