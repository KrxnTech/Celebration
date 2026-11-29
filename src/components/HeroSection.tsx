import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Calendar, ChevronDown, MapPin, Feather, Gift } from 'lucide-react';
import { RelationshipConfig } from '../types';

interface HeroSectionProps {
  data: RelationshipConfig;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ data }) => {
  const { couple, meta, dates } = data;

  return (
    <section id="hero" className="relative min-h-[92vh] flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 pt-24 pb-16 overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-rose-950/20 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-2/3 left-1/3 w-96 h-96 bg-champagne-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Anniversary Celebration Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-950/70 border border-rose-800/40 text-champagne-300 text-xs tracking-widest uppercase mb-6 font-sans shadow-lg"
        >
          <Sparkles className="w-3.5 h-3.5 text-champagne-400" />
          <span>Our 1st Friendship Anniversary • 29 November 2026</span>
          <Sparkles className="w-3.5 h-3.5 text-champagne-400" />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-champagne-100 font-normal tracking-tight mb-4 drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
        >
          {meta.siteTitle}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-script text-3xl sm:text-4xl md:text-5xl text-rose-300 font-medium mb-6"
        >
          &ldquo;{meta.subtitle}&rdquo;
        </motion.p>

        {/* Couple Tag & Emotional Theme Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-xl mx-auto space-y-4"
        >
          <div className="flex items-center justify-center gap-3 text-sm font-sans text-champagne-200">
            <span className="font-serif italic text-lg text-rose-200">{couple.herName}</span>
            <Heart className="w-4 h-4 text-rose-500 fill-current animate-heartbeat" />
            <span className="font-serif italic text-lg text-rose-200">{couple.myName}</span>
          </div>

          <div className="paper-texture rounded-2xl p-4 sm:p-5 border border-[#dfc5a0] text-burgundy-950 shadow-lg">
            <p className="font-serif italic text-base sm:text-lg text-burgundy-950/90 leading-relaxed">
              &ldquo;{meta.themeQuote}&rdquo;
            </p>
          </div>
        </motion.div>

        {/* Metric Counters Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 my-10 w-full max-w-2xl"
        >
          <div className="glass-card p-4 rounded-2xl text-center border border-champagne-400/20">
            <p className="font-serif text-3xl sm:text-4xl font-bold text-champagne-300">
              {dates.totalDays}
            </p>
            <p className="font-sans text-[11px] text-rose-200/70 uppercase tracking-wider mt-1">
              Days Together
            </p>
          </div>

          <div className="glass-card p-4 rounded-2xl text-center border border-champagne-400/20">
            <p className="font-serif text-3xl sm:text-4xl font-bold text-rose-400">
              6
            </p>
            <p className="font-sans text-[11px] text-rose-200/70 uppercase tracking-wider mt-1">
              Months of Love
            </p>
          </div>

          <div className="glass-card p-4 rounded-2xl text-center border border-champagne-400/20">
            <p className="font-serif text-3xl sm:text-4xl font-bold text-champagne-300">
              8,760
            </p>
            <p className="font-sans text-[11px] text-rose-200/70 uppercase tracking-wider mt-1">
              Hours of Caring
            </p>
          </div>

          <div className="glass-card p-4 rounded-2xl text-center border border-champagne-400/20">
            <p className="font-serif text-3xl sm:text-4xl font-bold text-rose-400">
              &infin;
            </p>
            <p className="font-sans text-[11px] text-rose-200/70 uppercase tracking-wider mt-1">
              Pure Heartbeats
            </p>
          </div>
        </motion.div>

        {/* Quick Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href="#love-letter"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-rose-700 via-rose-600 to-rose-800 text-white font-sans text-xs font-semibold tracking-wider uppercase shadow-[0_10px_25px_rgba(225,29,72,0.4)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            <Feather className="w-4 h-4 text-champagne-200" />
            <span>Read Anniversary Letter</span>
          </a>

          <a
            href="#rose-bouquet"
            className="px-6 py-3 rounded-full glass-card hover:border-champagne-400 text-champagne-200 font-sans text-xs font-semibold tracking-wider uppercase border border-champagne-400/30 transition-all flex items-center gap-2"
          >
            <Gift className="w-4 h-4 text-rose-400" />
            <span>Customize Her Bouquet</span>
          </a>

          <a
            href="#our-place"
            className="px-6 py-3 rounded-full glass-card hover:border-champagne-400 text-champagne-200 font-sans text-xs font-semibold tracking-wider uppercase border border-champagne-400/30 transition-all flex items-center gap-2"
          >
            <MapPin className="w-4 h-4 text-champagne-400" />
            <span>Science City, Thaltej</span>
          </a>
        </motion.div>
      </div>

      {/* Subtle Scroll Down Prompt */}
      <a
        href="#rose-bouquet"
        className="mt-12 flex flex-col items-center gap-1 text-rose-300/50 hover:text-champagne-300 transition-colors pointer-events-auto"
      >
        <span className="font-sans text-[10px] uppercase tracking-widest">Scroll Our Story</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
};
