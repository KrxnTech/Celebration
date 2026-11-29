import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, MapPin, Feather, BookOpen, Clock } from 'lucide-react';
import { RelationshipConfig } from '../types';

interface HeroSectionProps {
  data: RelationshipConfig;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ data }) => {
  const { couple, meta } = data;

  // Real Live Timer State (Days, Hours, Minutes, Seconds)
  const [timeTogether, setTimeTogether] = useState({
    days: 365,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Starting Point: 29 November 2025 (Our First LinkedIn Connection)
    const startDate = new Date('2025-11-29T00:00:00');

    const updateTimer = () => {
      const now = new Date();
      let diff = now.getTime() - startDate.getTime();

      if (diff < 0) {
        diff = Math.abs(diff);
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeTogether({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] flex flex-col justify-center px-4 sm:px-6 lg:px-12 pt-24 pb-14 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-pink-200/35 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-rose-200/30 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/70 rounded-full blur-[160px] pointer-events-none" />

      {/* 50 / 50 Left & Right Grid */}
      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* LEFT COLUMN (50%): Story, Title, Subtitle, & CTAs */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-6 flex flex-col items-start text-left"
        >
          {/* Anniversary Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-pink-200 text-pink-700 text-[11px] font-poppins font-medium tracking-wide uppercase mb-4 shadow-sm">
            <Sparkles className="w-3 h-3 text-pink-500 animate-spin-slow" />
            <span>Our 1st Friendship Anniversary • 29 Nov 2026</span>
          </div>

          {/* Main Title (Reduced size and lighter weight) */}
          <h1 className="font-poppins font-semibold text-3xl sm:text-4xl lg:text-5xl text-[#4a044e] tracking-tight leading-tight mb-2.5">
            365 Days <span className="text-pink-600 font-normal italic">of Us</span> 🌸
          </h1>

          {/* Subtitle (Unquoted, reduced size, lighter weight) */}
          <p className="font-script text-xl sm:text-2xl text-pink-600 font-normal mb-3 leading-snug">
            {meta.subtitle}
          </p>

          {/* Couple Names Tag */}
          <div className="flex items-center gap-2.5 text-xs font-poppins text-pink-950 mb-6 pb-3 border-b border-pink-200/60 w-full max-w-sm">
            <div className="flex items-center gap-1.5 font-poppins font-semibold text-base text-pink-700">
              <span>{couple.herName}</span>
              <Heart className="w-3.5 h-3.5 text-pink-500 fill-current animate-heartbeat" />
              <span>{couple.myName}</span>
            </div>
            <span className="text-[11px] text-pink-600/75 font-normal">• Across Every Mile</span>
          </div>

          {/* Quick Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 w-full">
            <a
              href="#love-letter"
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 text-white font-poppins text-xs font-medium tracking-wider uppercase shadow-[0_6px_20px_rgba(244,63,94,0.3)] hover:shadow-[0_10px_25px_rgba(244,63,94,0.45)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <Feather className="w-3.5 h-3.5 text-white" />
              <span>Read Anniversary Letter</span>
            </a>

            <a
              href="#our-journal"
              className="px-4 py-2.5 rounded-full bg-white/90 hover:bg-white text-pink-900 font-poppins text-xs font-medium tracking-wider uppercase border border-pink-200 hover:border-pink-300 shadow-sm transition-all flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5 text-pink-500" />
              <span>Our Journal</span>
            </a>

            <a
              href="#our-place"
              className="px-4 py-2.5 rounded-full bg-white/90 hover:bg-white text-pink-900 font-poppins text-xs font-medium tracking-wider uppercase border border-pink-200 hover:border-pink-300 shadow-sm transition-all flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5 text-pink-500" />
              <span>Science City</span>
            </a>
          </div>
        </motion.div>

        {/* RIGHT COLUMN (50%): Parchment Quote & REAL LIVE TIMER Bento Grid */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="lg:col-span-6 flex flex-col space-y-5 items-stretch"
        >
          {/* Physical White & Cherry Blossom Quote Card (No quotes, lighter weight) */}
          <div className="paper-texture rounded-2xl p-5 sm:p-6 border border-pink-200 text-pink-950 shadow-lg relative overflow-hidden">
            <div className="absolute top-3.5 right-3.5 opacity-70 pointer-events-none select-none">
              <div className="w-10 h-10 rounded-full border border-dashed border-pink-400/40 flex flex-col items-center justify-center p-1 text-pink-600 rotate-6">
                <span className="text-[6.5px] font-poppins font-medium uppercase">365 Days</span>
                <Heart className="w-2.5 h-2.5 text-pink-500 fill-current" />
              </div>
            </div>

            <span className="font-poppins text-[10px] tracking-wider uppercase text-pink-600 font-semibold block mb-1.5">
              Our Emotional Anchor
            </span>

            {/* Unquoted quote text with lighter weight and smaller size */}
            <p className="font-poppins text-sm sm:text-base text-pink-950 font-normal leading-relaxed">
              {meta.themeQuote}
            </p>

            <div className="mt-3.5 pt-2.5 border-t border-pink-200/70 flex items-center justify-between">
              <span className="font-handwriting text-xl text-pink-700 font-normal">
                Forever Yours, {couple.myName} ❤️
              </span>
              <span className="text-[10px] font-poppins text-pink-600/70 font-normal">
                29 Nov 2025 → 29 Nov 2026
              </span>
            </div>
          </div>

          {/* REAL LIVE TIMER: Days, Hours, Minutes, Seconds (Reduced sizes & weights) */}
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-5 border border-pink-200 shadow-lg shadow-pink-100/40">
            <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-pink-100">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-pink-500 animate-spin-slow" />
                <span className="font-poppins text-[11px] font-semibold tracking-wider uppercase text-pink-700">
                  Real-Time Love Counter
                </span>
              </div>
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-pink-100/70 text-[9.5px] font-poppins font-medium text-pink-600">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-ping" />
                <span>Live Ticking</span>
              </div>
            </div>

            {/* 4-Box Timer Grid */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {/* DAYS */}
              <div className="bg-gradient-to-b from-[#fff5f7] to-[#ffe4e9] rounded-xl p-2.5 sm:p-3 text-center border border-pink-200/70 shadow-sm">
                <span className="font-poppins font-semibold text-xl sm:text-2xl lg:text-3xl text-pink-700 block">
                  {timeTogether.days}
                </span>
                <span className="font-poppins text-[9.5px] sm:text-[10.5px] font-medium tracking-wider text-pink-500 uppercase block mt-0.5">
                  Days
                </span>
              </div>

              {/* HOURS */}
              <div className="bg-gradient-to-b from-[#fff5f7] to-[#ffe4e9] rounded-xl p-2.5 sm:p-3 text-center border border-pink-200/70 shadow-sm">
                <span className="font-poppins font-semibold text-xl sm:text-2xl lg:text-3xl text-pink-700 block">
                  {String(timeTogether.hours).padStart(2, '0')}
                </span>
                <span className="font-poppins text-[9.5px] sm:text-[10.5px] font-medium tracking-wider text-pink-500 uppercase block mt-0.5">
                  Hours
                </span>
              </div>

              {/* MINUTES */}
              <div className="bg-gradient-to-b from-[#fff5f7] to-[#ffe4e9] rounded-xl p-2.5 sm:p-3 text-center border border-pink-200/70 shadow-sm">
                <span className="font-poppins font-semibold text-xl sm:text-2xl lg:text-3xl text-pink-700 block">
                  {String(timeTogether.minutes).padStart(2, '0')}
                </span>
                <span className="font-poppins text-[9.5px] sm:text-[10.5px] font-medium tracking-wider text-pink-500 uppercase block mt-0.5">
                  Min
                </span>
              </div>

              {/* SECONDS */}
              <div className="bg-gradient-to-b from-[#fff5f7] to-[#ffe4e9] rounded-xl p-2.5 sm:p-3 text-center border border-pink-200/70 shadow-sm relative overflow-hidden">
                <span className="font-poppins font-semibold text-xl sm:text-2xl lg:text-3xl text-rose-600 block">
                  {String(timeTogether.seconds).padStart(2, '0')}
                </span>
                <span className="font-poppins text-[9.5px] sm:text-[10.5px] font-medium tracking-wider text-rose-500 uppercase block mt-0.5">
                  Sec
                </span>
              </div>
            </div>

            <p className="text-center font-poppins text-[10.5px] text-pink-600/80 font-normal mt-3">
              Every second with you is a moment to cherish ❤️
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
