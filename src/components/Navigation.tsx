import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Menu, X, Flower2 } from 'lucide-react';

interface NavigationProps {
  herName: string;
  myName: string;
  petalsEnabled: boolean;
  onTogglePetals: () => void;
  onReopenIntro: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  herName,
  myName,
  petalsEnabled,
  onTogglePetals,
  onReopenIntro,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Letter', href: '#love-letter' },
    { label: 'Our Place', href: '#our-place' },
    { label: 'Journal', href: '#our-journal' },
    { label: 'Gallery', href: '#our-gallery' },
    { label: 'Kab Milenge', href: '#our-message' },
    { label: 'Timeline', href: '#our-timeline' },
    { label: 'Promises', href: '#our-promises' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md border-b border-pink-200/70 py-2.5 shadow-sm'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo / Brand (Never wraps) */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group cursor-pointer shrink-0 whitespace-nowrap"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-pink-500 to-rose-600 border border-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0">
              <Heart className="w-4 h-4 text-white fill-current animate-heartbeat" />
            </div>
            <div className="whitespace-nowrap shrink-0">
              <span className="font-poppins font-bold text-sm sm:text-base text-pink-950 tracking-tight block leading-tight whitespace-nowrap">
                {herName} × {myName}
              </span>
              <span className="font-poppins text-[9.5px] text-pink-600 font-semibold tracking-wider uppercase block mt-0.5 whitespace-nowrap">
                365 Days of Us 🌸
              </span>
            </div>
          </a>

          {/* Desktop Nav Links (Poppins, single line, no wrapping) */}
          <nav className="hidden xl:flex items-center gap-4 2xl:gap-6 shrink-0 whitespace-nowrap">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-poppins text-xs tracking-wider uppercase text-pink-900/80 hover:text-pink-600 hover:scale-105 transition-all duration-300 font-semibold whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 hover:after:w-full after:h-[2px] after:bg-gradient-to-r after:from-transparent after:via-pink-500 after:to-transparent after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Controls (Petals, Envelope Replay) */}
          <div className="hidden xl:flex items-center gap-2.5 shrink-0 whitespace-nowrap">
            {/* Petals Toggle */}
            <button
              onClick={onTogglePetals}
              className={`p-2 rounded-full border transition-all shrink-0 cursor-pointer shadow-sm ${
                petalsEnabled
                  ? 'bg-pink-100 border-pink-400 text-pink-600'
                  : 'bg-white/80 border-pink-200 text-pink-400'
              }`}
              title={petalsEnabled ? 'Disable Petals' : 'Enable Floating Petals'}
              aria-label="Toggle Rose Petals"
            >
              <Flower2 className="w-4 h-4" />
            </button>

            {/* Envelope Replay */}
            <button
              onClick={onReopenIntro}
              className="px-3.5 py-1.5 rounded-full bg-white hover:bg-pink-50 text-pink-700 text-xs font-poppins font-semibold tracking-wider border border-pink-300 shadow-sm transition-all flex items-center gap-1.5 shrink-0 whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-pink-500" />
              <span>Envelope</span>
            </button>
          </div>

          {/* Mobile / Tablet Hamburger Toggle */}
          <div className="flex xl:hidden items-center gap-2 shrink-0">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-full bg-white/90 border border-pink-200 text-pink-700 shadow-sm cursor-pointer"
              aria-label="Open Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#fff5f7]/98 backdrop-blur-2xl xl:hidden pt-24 px-6 flex flex-col justify-between pb-10 overflow-y-auto">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-poppins text-lg font-semibold tracking-wider text-pink-900 hover:text-pink-600 transition-colors py-2.5 border-b border-pink-200/60 uppercase"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-3 pt-6 border-t border-pink-200/60">
            <button
              onClick={() => {
                onTogglePetals();
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-full bg-white border border-pink-300 text-pink-700 text-xs font-poppins font-semibold tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <Flower2 className="w-4 h-4 text-pink-500" />
              <span>{petalsEnabled ? 'Disable Petals' : 'Enable Petals'}</span>
            </button>

            <button
              onClick={() => {
                onReopenIntro();
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-full bg-gradient-to-r from-pink-600 to-rose-600 border border-white text-white text-xs font-poppins font-semibold tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>Reopen Envelope Surprise</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
