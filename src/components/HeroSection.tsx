import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, MapPin, Feather, BookOpen, ChevronDown, Compass } from 'lucide-react';
import { RelationshipConfig } from '../types';

interface HeroSectionProps {
  data: RelationshipConfig;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ data }) => {
  const { couple, meta, dates } = data;

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-center px-4 sm:px-6 lg:px-12 pt-28 pb-16 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[550px] h-[550px] bg-rose-950/25 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-champagne-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* 50 / 50 Left & Right Grid */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* LEFT COLUMN (50%): Story, Title, Subtitle, & CTAs */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-6 flex flex-col items-start text-left"
        >
          {/* Anniversary Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-950/70 border border-rose-800/40 text-champagne-300 text-xs tracking-widest uppercase mb-5 font-cinzel shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-champagne-400" />
            <span>Our 1st Friendship Anniversary • 29 Nov 2026</span>
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl text-champagne-100 font-normal tracking-tight leading-[1.08] mb-3 drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]">
            365 Days <span className="text-rose-400 italic">of Us</span> ❤️
          </h1>

          {/* Subtitle */}
          <p className="font-script text-3xl sm:text-4xl text-rose-300 font-medium mb-4 leading-snug">
            &ldquo;{meta.subtitle}&rdquo;
          </p>

          {/* Couple Names Tag */}
          <div className="flex items-center gap-3 text-sm font-sans text-champagne-200 mb-8 pb-4 border-b border-white/10 w-full max-w-md">
            <div className="flex items-center gap-1.5 font-serif italic text-lg text-rose-200 font-medium">
              <span>{couple.herName}</span>
              <Heart className="w-4 h-4 text-rose-500 fill-current animate-heartbeat" />
              <span>{couple.myName}</span>
            </div>
            <span className="text-xs text-rose-300/60 font-sans">• Ahmedabad &bull; Across Every Mile</span>
          </div>

          {/* Quick Action CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 w-full">
            <a
              href="#love-letter"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-rose-700 via-rose-600 to-rose-800 text-white font-cinzel text-xs font-semibold tracking-wider uppercase shadow-[0_10px_25px_rgba(225,29,72,0.4)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <Feather className="w-4 h-4 text-champagne-200" />
              <span>Read Anniversary Letter</span>
            </a>

            <a
              href="#our-journal"
              className="px-5 py-3 rounded-full glass-card hover:border-champagne-400 text-champagne-200 font-cinzel text-xs font-semibold tracking-wider uppercase border border-champagne-400/30 transition-all flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-champagne-300" />
              <span>Our Journal</span>
            </a>

            <a
              href="#our-place"
              className="px-5 py-3 rounded-full glass-card hover:border-champagne-400 text-champagne-200 font-cinzel text-xs font-semibold tracking-wider uppercase border border-champagne-400/30 transition-all flex items-center gap-2"
            >
              <MapPin className="w-4 h-4 text-champagne-400" />
              <span>Science City</span>
            </a>
          </div>
        </motion.div>

        {/* RIGHT COLUMN (50%): Parchment Quote & 2x2 Metric Bento Grid */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="lg:col-span-6 flex flex-col space-y-6 items-stretch"
        >
          {/* Physical Parchment Quote Card */}
          <div className="paper-texture rounded-3xl p-6 sm:p-8 border-2 border-[#dfc5a0] text-burgundy-950 shadow-2xl relative overflow-hidden">
            {/* Subtle vintage wax seal stamp watermark */}
            <div className="absolute top-4 right-4 opacity-75 pointer-events-none select-none">
              <div className="w-12 h-12 rounded-full border-2 border-dashed border-rose-800/40 flex flex-col items-center justify-center p-1 text-rose-900 rotate-6">
                <span className="text-[7px] font-cinzel font-bold uppercase">365 Days</span>
                <Heart className="w-3 h-3 text-rose-700 fill-current" />
              </div>
            </div>

            <span className="font-cinzel text-[10px] tracking-widest uppercase text-burgundy-800/70 font-semibold block mb-2">
              Our Emotional Anchor
            </span>

            <p className="font-serif italic text-lg sm:text-xl text-burgundy-950 leading-relaxed">
              &ldquo;{meta.themeQuote}&rdquo;
            </p>

            <div className="mt-4 pt-3 border-t border-burgundy-900/15 flex items-center justify-between">
              <span className="font-handwriting text-xl text-rose-900 font-bold">
                — Forever Yours, {couple.myName} ❤️
              </span>
              <span className="text-[11px] font-sans text-burgundy-800/60">
                29 Nov 2025 → 29 Nov 2026
              </span>
            </div>
          </div>

          {/* 2x2 Milestone Bento Metric Grid */}
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
            {/* Days Together */}
            <div className="glass-card p-5 rounded-2xl border border-champagne-400/25 shadow-lg relative overflow-hidden group hover:border-champagne-400/50 transition-all">
              <div className="flex justify-between items-start mb-1">
                <span className="font-cinzel text-[10px] text-rose-300/70 uppercase tracking-widest font-semibold">
                  Days Together
                </span>
                <Sparkles className="w-3.5 h-3.5 text-champagne-400 opacity-60" />
              </div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-champagne-300">
                {dates.totalDays}
              </p>
              <p className="text-[11px] font-sans text-rose-200/60 mt-1">
                Since 29 November 2025
              </p>
            </div>

            {/* Months of Love */}
            <div className="glass-card p-5 rounded-2xl border border-rose-500/25 shadow-lg relative overflow-hidden group hover:border-rose-400/50 transition-all">
              <div className="flex justify-between items-start mb-1">
                <span className="font-cinzel text-[10px] text-rose-300/70 uppercase tracking-widest font-semibold">
                  Relationship
                </span>
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-current opacity-70" />
              </div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-rose-400">
                6 Months
              </p>
              <p className="text-[11px] font-sans text-rose-200/60 mt-1">
                Milestone: 29 May 2026
              </p>
            </div>

            {/* Hours of Caring */}
            <div className="glass-card p-5 rounded-2xl border border-champagne-400/25 shadow-lg relative overflow-hidden group hover:border-champagne-400/50 transition-all">
              <div className="flex justify-between items-start mb-1">
                <span className="font-cinzel text-[10px] text-rose-300/70 uppercase tracking-widest font-semibold">
                  Hours of Caring
                </span>
                <span className="text-xs">⏳</span>
              </div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-champagne-300">
                8,760
              </p>
              <p className="text-[11px] font-sans text-rose-200/60 mt-1">
                Every hour across miles
              </p>
            </div>

            {/* Pure Heartbeats */}
            <div className="glass-card p-5 rounded-2xl border border-rose-500/25 shadow-lg relative overflow-hidden group hover:border-rose-400/50 transition-all">
              <div className="flex justify-between items-start mb-1">
                <span className="font-cinzel text-[10px] text-rose-300/70 uppercase tracking-widest font-semibold">
                  Soulmates
                </span>
                <Compass className="w-3.5 h-3.5 text-champagne-300 opacity-60" />
              </div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-rose-400">
                &infin;
              </p>
              <p className="text-[11px] font-sans text-rose-200/60 mt-1">
                Pure Love &amp; Devotion
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Down Prompt */}
      <div className="mt-12 flex justify-center pointer-events-auto">
        <a
          href="#love-letter"
          className="flex flex-col items-center gap-1 text-rose-300/50 hover:text-champagne-300 transition-colors"
        >
          <span className="font-cinzel text-[10px] uppercase tracking-[0.2em]">Scroll Our Story</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
