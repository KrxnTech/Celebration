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
    <footer className="relative border-t border-pink-200/80 bg-gradient-to-b from-[#fff5f7] to-[#ffeef2] py-14 px-4 sm:px-6 lg:px-8 text-center text-pink-900/80 font-poppins text-xs">
      <div className="max-w-4xl mx-auto flex flex-col items-center space-y-6">
        {/* Monogram Badge */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-rose-600 border-2 border-white flex items-center justify-center shadow-md">
          <Heart className="w-4 h-4 text-white fill-current animate-heartbeat" />
        </div>

        <div>
          <h4 className="font-poppins text-2xl text-[#4a044e] font-bold tracking-tight">
            {couple.herName} &amp; {couple.myName}
          </h4>
          <p className="font-script text-2xl text-pink-600 font-semibold mt-1">
            &ldquo;From a LinkedIn connection to my favourite person.&rdquo;
          </p>
        </div>

        {/* Milestone summary */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-pink-700 font-medium">
          <span>Connected: 29 Nov 2025</span>
          <span>•</span>
          <span>6 Months: 29 May 2026</span>
          <span>•</span>
          <span className="text-pink-700 font-bold">1 Year: 29 Nov 2026 🌸</span>
        </div>

        <p className="text-pink-800/70 max-w-md mx-auto text-xs leading-relaxed font-normal">
          Created with infinite love by {couple.myName} for {couple.herName}. Distance is just a test to see how far love can travel.
        </p>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="mt-4 px-5 py-2.5 rounded-full bg-white hover:bg-pink-50 text-pink-700 text-xs tracking-wider uppercase font-semibold border border-pink-300 shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
        >
          <span>Back To Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>

        <p className="text-[11px] text-pink-500/60 pt-4 font-medium">
          &copy; {new Date().getFullYear()} 365 Days of Us. All rights reserved for Hettu &amp; Krishuuu.
        </p>
      </div>
    </footer>
  );
};
