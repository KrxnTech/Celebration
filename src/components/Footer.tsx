import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import { RelationshipConfig } from '../types';

interface FooterProps {
  couple: RelationshipConfig['couple'];
}

export const Footer: React.FC<FooterProps> = ({ couple }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-rose-900/30 bg-[#0b0306] py-14 px-4 sm:px-6 lg:px-8 text-center text-rose-200/70 font-sans text-xs">
      <div className="max-w-4xl mx-auto flex flex-col items-center space-y-6">
        {/* Monogram Badge */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-800 to-rose-950 border border-champagne-400/50 flex items-center justify-center shadow-lg">
          <Heart className="w-4 h-4 text-champagne-300 fill-current animate-heartbeat" />
        </div>

        <div>
          <h4 className="font-serif text-2xl text-champagne-100 font-semibold tracking-wide">
            {couple.herName} &amp; {couple.myName}
          </h4>
          <p className="font-script text-xl text-rose-300 mt-1">
            &ldquo;From a LinkedIn connection to my favourite person.&rdquo;
          </p>
        </div>

        {/* Milestone summary */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-rose-300/80">
          <span>Connected: 29 Nov 2025</span>
          <span>•</span>
          <span>6 Months: 29 May 2026</span>
          <span>•</span>
          <span className="text-champagne-300 font-semibold">1 Year: 29 Nov 2026</span>
        </div>

        <p className="text-rose-300/60 max-w-md mx-auto text-[11px] leading-relaxed">
          Created with infinite love by {couple.myName} for {couple.herName}. Distance is just a test to see how far love can travel.
        </p>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="mt-4 px-4 py-2 rounded-full glass-card hover:border-champagne-400 text-champagne-200 text-[11px] tracking-wider uppercase font-semibold flex items-center gap-1.5 transition-all"
        >
          <span>Back To Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>

        <p className="text-[10px] text-rose-400/40 pt-4">
          &copy; {new Date().getFullYear()} 365 Days of Us. All rights reserved for Hettu &amp; Krishuuu.
        </p>
      </div>
    </footer>
  );
};
