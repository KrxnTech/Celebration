import React, { useState, useEffect } from 'react';
import { Heart, Volume2, VolumeX, Sparkles, Menu, X, Flower2 } from 'lucide-react';
import { romanticAudio } from '../utils/audioHelper';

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
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMusic = () => {
    const playing = romanticAudio.toggle();
    setIsPlayingMusic(playing);
  };

  const navLinks = [
    { label: 'Bouquet', href: '#rose-bouquet' },
    { label: 'Letter', href: '#love-letter' },
    { label: 'Our Place', href: '#our-place' },
    { label: 'Journal', href: '#our-journal' },
    { label: 'Gallery', href: '#our-gallery' },
    { label: 'Song', href: '#our-song' },
    { label: 'Kab Milenge', href: '#our-message' },
    { label: 'Timeline', href: '#our-timeline' },
    { label: 'Promises', href: '#our-promises' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#15050b]/85 backdrop-blur-md border-b border-rose-900/30 py-3 shadow-lg'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Monogram */}
          <a
            href="#hero"
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-rose-700 to-rose-900 border border-champagne-400/60 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Heart className="w-4 h-4 text-champagne-200 fill-current animate-heartbeat" />
            </div>
            <div>
              <span className="font-serif font-bold text-base text-champagne-100 tracking-wide block leading-none">
                {herName} × {myName}
              </span>
              <span className="font-cinzel text-[9.5px] text-rose-300/80 tracking-[0.2em] uppercase block mt-1">
                365 Days of Us ❤️
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-cinzel text-[12px] tracking-[0.18em] uppercase text-champagne-200/85 hover:text-rose-300 hover:scale-105 transition-all duration-300 font-medium relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 hover:after:w-full after:h-[1px] after:bg-gradient-to-r after:from-transparent after:via-champagne-400 after:to-transparent after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Controls (Music, Petals, Envelope Replay) */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Music Toggle */}
            <button
              onClick={toggleMusic}
              className={`p-2 rounded-full border transition-all ${
                isPlayingMusic
                  ? 'bg-rose-900/60 border-rose-500 text-rose-200 shadow-[0_0_15px_rgba(225,29,72,0.4)]'
                  : 'glass-card border-white/10 text-rose-200/70 hover:text-white'
              }`}
              title={isPlayingMusic ? 'Mute Music' : 'Play Background Music'}
              aria-label="Toggle Music"
            >
              {isPlayingMusic ? <Volume2 className="w-4 h-4 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Petals Toggle */}
            <button
              onClick={onTogglePetals}
              className={`p-2 rounded-full border transition-all ${
                petalsEnabled
                  ? 'bg-rose-950/60 border-rose-600 text-rose-300'
                  : 'glass-card border-white/10 text-rose-200/40'
              }`}
              title={petalsEnabled ? 'Disable Petals' : 'Enable Floating Petals'}
              aria-label="Toggle Rose Petals"
            >
              <Flower2 className="w-4 h-4" />
            </button>

            {/* Envelope Replay */}
            <button
              onClick={onReopenIntro}
              className="px-3.5 py-1.5 rounded-full glass-card hover:border-champagne-400 text-champagne-200 text-[11px] font-cinzel tracking-wider border border-champagne-400/30 transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-champagne-400" />
              <span>Envelope</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleMusic}
              className="p-2 rounded-full glass-card border border-white/10 text-rose-200"
              aria-label="Toggle Music"
            >
              {isPlayingMusic ? <Volume2 className="w-4 h-4 text-rose-400" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-full glass-card border border-white/10 text-rose-200"
              aria-label="Open Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-black/95 backdrop-blur-xl sm:hidden pt-24 px-6 flex flex-col justify-between pb-10">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-cinzel text-lg tracking-[0.16em] text-champagne-100 hover:text-rose-400 transition-colors py-2 border-b border-white/10 uppercase"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4 pt-6 border-t border-white/10">
            <button
              onClick={() => {
                onTogglePetals();
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-full glass-card text-rose-200 text-xs font-sans font-medium flex items-center justify-center gap-2"
            >
              <Flower2 className="w-4 h-4" />
              <span>{petalsEnabled ? 'Petals Enabled' : 'Petals Disabled'}</span>
            </button>

            <button
              onClick={() => {
                onReopenIntro();
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-full bg-rose-800 text-white text-xs font-sans font-medium flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>View Envelope Opening Again</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
