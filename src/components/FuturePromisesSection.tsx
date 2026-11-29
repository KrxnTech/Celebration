import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Star, Gift, MapPin, Infinity as InfinityIcon, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PromiseItem } from '../types';

interface FuturePromisesSectionProps {
  promises: PromiseItem[];
  herName: string;
  myName: string;
  onReplayIntro: () => void;
}

export const FuturePromisesSection: React.FC<FuturePromisesSectionProps> = ({
  promises,
  herName,
  myName,
  onReplayIntro,
}) => {
  const triggerGrandCelebration = () => {
    try {
      const duration = 3 * 1000;
      const end = Date.now() + duration;

      (function frame() {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#e11d48', '#fda4af', '#d4aa5c', '#ffffff'],
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#e11d48', '#fda4af', '#d4aa5c', '#ffffff'],
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      })();
    } catch (e) {
      // Safe fallback
    }
  };

  const getPromiseIcon = (iconName: string) => {
    switch (iconName) {
      case 'heart':
        return <Heart className="w-5 h-5 text-rose-500 fill-current" />;
      case 'infinity':
        return <InfinityIcon className="w-5 h-5 text-champagne-400" />;
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-champagne-300" />;
      case 'map-pin':
        return <MapPin className="w-5 h-5 text-rose-400" />;
      case 'star':
        return <Star className="w-5 h-5 text-champagne-400 fill-champagne-400/30" />;
      case 'gift':
        return <Gift className="w-5 h-5 text-rose-400" />;
      default:
        return <Heart className="w-5 h-5 text-rose-500" />;
    }
  };

  return (
    <section id="our-promises" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-rose-950/25 rounded-full blur-[160px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-950/60 border border-rose-800/40 text-rose-300 text-xs tracking-widest uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5 text-champagne-400" />
          <span>Our Tomorrow</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-champagne-100 font-normal tracking-tight mb-4">
          Our Future Promises 💍
        </h2>
        <div className="max-w-2xl mx-auto paper-texture rounded-2xl p-5 border border-[#dfc5a0] text-burgundy-950 shadow-md">
          <p className="font-handwriting text-xl sm:text-2xl text-burgundy-950 leading-snug">
            &ldquo;I can&apos;t promise every day will be perfect. But I promise to keep choosing you,
            understanding you, supporting you and making efforts for us.&rdquo;
          </p>
        </div>
      </div>

      {/* 6 Promises Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {promises.map((p, idx) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="glass-card p-6 rounded-2xl border border-champagne-400/20 hover:border-champagne-400/50 shadow-xl flex flex-col justify-between transition-all group"
          >
            <div>
              <div className="w-10 h-10 rounded-full bg-rose-950/70 border border-rose-700/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {getPromiseIcon(p.icon)}
              </div>
              <h3 className="font-serif text-xl font-bold text-champagne-100 mb-2">
                {p.title}
              </h3>
              <p className="font-serif text-sm text-rose-200/80 leading-relaxed">
                {p.promise}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-sans text-rose-300/60">
              <span>Promise #{p.id}</span>
              <span className="font-serif italic">Krishuuu &rarr; Hettu</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Cinematic Grand Finale Outro Card */}
      <div className="mt-20 relative z-10 max-w-3xl mx-auto">
        <div className="relative paper-texture rounded-3xl p-8 sm:p-14 text-burgundy-950 shadow-[0_30px_80px_rgba(0,0,0,0.8)] border-4 border-[#dfc5a0] text-center overflow-hidden">
          {/* Subtle floral corners */}
          <div className="absolute top-4 left-4 text-2xl select-none opacity-60">🥀</div>
          <div className="absolute top-4 right-4 text-2xl select-none opacity-60">🌹</div>

          <span className="font-sans font-bold text-xs uppercase tracking-widest text-rose-800 bg-rose-100/70 px-3.5 py-1 rounded-full">
            The Journey Continues
          </span>

          <h3 className="font-script text-3xl sm:text-4xl text-rose-900 font-bold mt-5 mb-2">
            One LinkedIn connection. Two strangers. One beautiful story.
          </h3>

          <div className="my-6 space-y-2">
            <p className="font-serif text-2xl sm:text-3xl text-burgundy-950 font-bold">
              Happy 1st Friendship Anniversary, {herName}! ❤️
            </p>
            <p className="font-serif italic text-lg sm:text-xl text-rose-900 font-medium">
              Happy Six Months of Us, My Love!
            </p>
            <p className="font-sans text-xs sm:text-sm text-burgundy-900/80 max-w-md mx-auto mt-2">
              Forever grateful that a simple connection became OUR STORY.
            </p>
          </div>

          <div className="pt-6 border-t border-burgundy-900/15">
            <p className="font-serif italic text-sm text-burgundy-800">
              With lots of love,
            </p>
            <p className="font-script text-4xl sm:text-5xl text-rose-950 font-bold mt-1">
              Your {myName} ❤️
            </p>
          </div>

          {/* Interactive Celebration Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={triggerGrandCelebration}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-700 via-rose-600 to-rose-800 text-white font-sans text-xs font-semibold tracking-wider uppercase shadow-[0_8px_20px_rgba(225,29,72,0.4)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-champagne-300" />
              <span>Celebrate 365 Days 🎉</span>
            </button>

            <button
              onClick={onReplayIntro}
              className="px-5 py-2.5 rounded-full bg-burgundy-950/10 hover:bg-burgundy-950/20 text-burgundy-950 font-sans text-xs font-medium tracking-wide transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5 text-rose-800" />
              <span>Re-open Vintage Envelope</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
