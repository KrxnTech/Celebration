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

      // Ensure positive calculation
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
      className="relative min-h-[92vh] flex flex-col justify-center px-4 sm:px-6 lg:px-12 pt-28 pb-16 overflow-hidden"
    >
      {/* Background ambient lighting - Soft cherry blossom & blush tones */}
      <div className="absolute top-1/4 left-1/4 w-[550px] h-[550px] bg-pink-200/40 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-rose-200/35 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-white/70 rounded-full blur-[160px] pointer-events-none" />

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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-pink-300 text-pink-700 text-xs font-poppins font-semibold tracking-wider uppercase mb-5 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-spin-slow" />
            <span>Our 1st Friendship Anniversary • 29 Nov 2026</span>
          </div>

          {/* Main Title */}
          <h1 className="font-poppins font-extrabold text-5xl sm:text-6xl xl:text-7xl text-[#4a044e] tracking-tight leading-[1.08] mb-3">
            365 Days <span className="text-pink-600 italic">of Us</span> 🌸
          </h1>

          {/* Subtitle */}
          <p className="font-script text-3xl sm:text-4xl text-pink-600 font-semibold mb-4 leading-snug">
            &ldquo;{meta.subtitle}&rdquo;
          </p>

          {/* Couple Names Tag */}
          <div className="flex items-center gap-3 text-sm font-poppins text-pink-950 mb-7 pb-4 border-b border-pink-200/70 w-full max-w-md">
            <div className="flex items-center gap-2 font-poppins font-bold text-lg text-pink-700">
              <span>{couple.herName}</span>
              <Heart className="w-4 h-4 text-pink-500 fill-current animate-heartbeat" />
              <span>{couple.myName}</span>
            </div>
            <span className="text-xs text-pink-600/75 font-medium">• Across Every Mile</span>
          </div>

          {/* Quick Action CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 w-full">
            <a
              href="#love-letter"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 text-white font-poppins text-xs font-semibold tracking-wider uppercase shadow-[0_8px_25px_rgba(244,63,94,0.35)] hover:shadow-[0_12px_30px_rgba(244,63,94,0.5)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <Feather className="w-4 h-4 text-white" />
              <span>Read Anniversary Letter</span>
            </a>

            <a
              href="#our-journal"
              className="px-5 py-3 rounded-full bg-white/90 hover:bg-white text-pink-900 font-poppins text-xs font-semibold tracking-wider uppercase border border-pink-200 hover:border-pink-400 shadow-sm transition-all flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-pink-500" />
              <span>Our Journal</span>
            </a>

            <a
              href="#our-place"
              className="px-5 py-3 rounded-full bg-white/90 hover:bg-white text-pink-900 font-poppins text-xs font-semibold tracking-wider uppercase border border-pink-200 hover:border-pink-400 shadow-sm transition-all flex items-center gap-2"
            >
              <MapPin className="w-4 h-4 text-pink-500" />
              <span>Science City</span>
            </a>
          </div>
        </motion.div>

        {/* RIGHT COLUMN (50%): Parchment Quote & REAL LIVE TIMER Bento Grid */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="lg:col-span-6 flex flex-col space-y-6 items-stretch"
        >
          {/* Physical White & Cherry Blossom Quote Card */}
          <div className="paper-texture rounded-3xl p-6 sm:p-8 border-2 border-pink-200 text-pink-950 shadow-xl relative overflow-hidden">
            {/* Subtle vintage cherry blossom watermark */}
            <div className="absolute top-4 right-4 opacity-75 pointer-events-none select-none">
              <div className="w-12 h-12 rounded-full border-2 border-dashed border-pink-400/50 flex flex-col items-center justify-center p-1 text-pink-600 rotate-6">
                <span className="text-[7px] font-poppins font-bold uppercase">365 Days</span>
                <Heart className="w-3 h-3 text-pink-500 fill-current" />
              </div>
            </div>

            <span className="font-poppins text-[11px] tracking-widest uppercase text-pink-600 font-bold block mb-2">
              Our Emotional Anchor
            </span>

            <p className="font-poppins italic text-lg sm:text-xl text-pink-950 font-normal leading-relaxed">
              &ldquo;{meta.themeQuote}&rdquo;
            </p>

            <div className="mt-4 pt-3 border-t border-pink-200/80 flex items-center justify-between">
              <span className="font-handwriting text-2xl text-pink-700 font-bold">
                — Forever Yours, {couple.myName} ❤️
              </span>
              <span className="text-[11px] font-poppins text-pink-600/70 font-semibold">
                29 Nov 2025 → 29 Nov 2026
              </span>
            </div>
          </div>

          {/* REAL LIVE TIMER: Days, Hours, Minutes, Seconds */}
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border-2 border-pink-200 shadow-xl shadow-pink-100/50">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-pink-100">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-pink-500 animate-spin-slow" />
                <span className="font-poppins text-xs font-bold tracking-wider uppercase text-pink-700">
                  Real-Time Love Counter
                </span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-pink-100/80 text-[10px] font-poppins font-semibold text-pink-600">
                <span className="w-2 h-2 rounded-full bg-pink-500 animate-ping" />
                <span>Live Ticking</span>
              </div>
            </div>

            {/* 4-Box Timer Grid */}
            <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
              {/* DAYS */}
              <div className="bg-gradient-to-b from-[#fff5f7] to-[#ffe4e9] rounded-2xl p-3 sm:p-4 text-center border border-pink-200/80 shadow-sm hover:scale-105 transition-transform">
                <span className="font-poppins font-extrabold text-2xl sm:text-3xl lg:text-4xl text-pink-700 block">
                  {timeTogether.days}
                </span>
                <span className="font-poppins text-[10px] sm:text-xs font-bold tracking-wider text-pink-500 uppercase block mt-1">
                  Days
                </span>
              </div>

              {/* HOURS */}
              <div className="bg-gradient-to-b from-[#fff5f7] to-[#ffe4e9] rounded-2xl p-3 sm:p-4 text-center border border-pink-200/80 shadow-sm hover:scale-105 transition-transform">
                <span className="font-poppins font-extrabold text-2xl sm:text-3xl lg:text-4xl text-pink-700 block">
                  {String(timeTogether.hours).padStart(2, '0')}
                </span>
                <span className="font-poppins text-[10px] sm:text-xs font-bold tracking-wider text-pink-500 uppercase block mt-1">
                  Hours
                </span>
              </div>

              {/* MINUTES */}
              <div className="bg-gradient-to-b from-[#fff5f7] to-[#ffe4e9] rounded-2xl p-3 sm:p-4 text-center border border-pink-200/80 shadow-sm hover:scale-105 transition-transform">
                <span className="font-poppins font-extrabold text-2xl sm:text-3xl lg:text-4xl text-pink-700 block">
                  {String(timeTogether.minutes).padStart(2, '0')}
                </span>
                <span className="font-poppins text-[10px] sm:text-xs font-bold tracking-wider text-pink-500 uppercase block mt-1">
                  Min
                </span>
              </div>

              {/* SECONDS */}
              <div className="bg-gradient-to-b from-[#fff5f7] to-[#ffe4e9] rounded-2xl p-3 sm:p-4 text-center border border-pink-200/80 shadow-sm hover:scale-105 transition-transform relative overflow-hidden">
                <span className="font-poppins font-extrabold text-2xl sm:text-3xl lg:text-4xl text-rose-600 block">
                  {String(timeTogether.seconds).padStart(2, '0')}
                </span>
                <span className="font-poppins text-[10px] sm:text-xs font-bold tracking-wider text-rose-500 uppercase block mt-1">
                  Sec
                </span>
              </div>
            </div>

            <p className="text-center font-poppins text-[11px] text-pink-600/80 font-medium mt-3.5">
              Every second with you is a moment to cherish ❤️
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
