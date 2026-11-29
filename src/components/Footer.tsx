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
    <footer className="relative border-t border-pink-200/60 bg-gradient-to-b from-[#fff5f7] to-[#ffeef2] py-12 px-4 sm:px-6 lg:px-8 text-center text-pink-900/75 font-poppins text-xs">
      <div className="max-w-3xl mx-auto flex flex-col items-center space-y-4">
        {/* Monogram Badge */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-pink-500 to-rose-600 border border-white flex items-center justify-center shadow-sm">
          <Heart className="w-3.5 h-3.5 text-white fill-current animate-heartbeat" />
        </div>

        <div>
          <h4 className="font-poppins text-xl text-[#4a044e] font-semibold tracking-tight">
            {couple.herName} &amp; {couple.myName}
          </h4>
          <p className="font-script text-xl text-pink-600 font-normal mt-0.5">
            From a LinkedIn connection to my favourite person
          </p>
        </div>

        {/* Milestone summary */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 text-[11px] text-pink-700 font-normal">
          <span>Connected: 29 Nov 2025</span>
          <span>•</span>
          <span>6 Months: 29 May 2026</span>
          <span>•</span>
          <span className="text-pink-700 font-semibold">1 Year: 29 Nov 2026 🌸</span>
        </div>

        <p className="text-pink-800/65 max-w-sm mx-auto text-[11px] leading-relaxed font-normal">
          Created with infinite love by {couple.myName} for {couple.herName}. Distance is just a test to see how far love can travel.
        </p>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="mt-2 px-4 py-2 rounded-full bg-white hover:bg-pink-50 text-pink-700 text-[11px] tracking-wider uppercase font-medium border border-pink-200 shadow-sm flex items-center gap-1 transition-all cursor-pointer"
        >
          <span>Back To Top</span>
          <ArrowUp className="w-3 h-3" />
        </button>

        <p className="text-[10px] text-pink-500/50 pt-2 font-normal">
          &copy; {new Date().getFullYear()} 365 Days of Us. All rights reserved for Hettu &amp; Krishuuu.
        </p>
      </div>
    </footer>
  );
};
