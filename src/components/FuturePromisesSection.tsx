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
          colors: ['#f472b6', '#fb7185', '#fda4af', '#ffffff', '#e11d48'],
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#f472b6', '#fb7185', '#fda4af', '#ffffff', '#e11d48'],
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      })();
    } catch {
      // Safe fallback
    }
  };

  const getPromiseIcon = (iconName: string) => {
    switch (iconName) {
      case 'heart':
        return <Heart className="w-4 h-4 text-pink-500 fill-current" />;
      case 'infinity':
        return <InfinityIcon className="w-4 h-4 text-pink-500" />;
      case 'sparkles':
        return <Sparkles className="w-4 h-4 text-pink-500" />;
      case 'map-pin':
        return <MapPin className="w-4 h-4 text-pink-500" />;
      case 'star':
        return <Star className="w-4 h-4 text-pink-500 fill-pink-500/30" />;
      case 'gift':
        return <Gift className="w-4 h-4 text-pink-500" />;
      default:
        return <Heart className="w-4 h-4 text-pink-500" />;
    }
  };

  return (
    <section id="our-promises" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-pink-200/30 rounded-full blur-[150px] pointer-events-none" />

      {/* Header (No quotes, lighter weight, reduced size) */}
      <div className="text-center mb-12 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-pink-200 text-pink-700 text-[11px] font-poppins font-medium tracking-wide uppercase mb-2.5 shadow-sm">
          <Sparkles className="w-3 h-3 text-pink-500" />
          <span>Our Tomorrow</span>
        </div>
        <h2 className="font-poppins font-semibold text-2xl sm:text-3xl md:text-4xl text-[#4a044e] tracking-tight mb-2.5">
          Our Future Promises 🌸
        </h2>
        <p className="font-poppins text-xs sm:text-sm text-pink-800/80 max-w-xl mx-auto font-normal leading-relaxed">
          I can&apos;t promise every day will be perfect. But I promise to keep choosing you, understanding you, supporting you and making efforts for us.
        </p>
      </div>

      {/* Promises 3x2 Grid (Reduced sizes, lighter weights) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 relative z-10 mb-12">
        {promises.map((promise, index) => (
          <motion.div
            key={promise.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            whileHover={{ y: -4 }}
            className="bg-white/95 backdrop-blur-md rounded-xl p-5 border border-pink-200 shadow-md flex flex-col justify-between group hover:border-pink-300 transition-all"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-pink-50 border border-pink-200 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform shadow-sm">
                {getPromiseIcon(promise.icon)}
              </div>
              <h3 className="font-poppins font-medium text-base text-[#4a044e] mb-1.5">
                {promise.title}
              </h3>
              <p className="font-poppins text-xs text-pink-950/80 leading-relaxed font-normal">
                {promise.promise}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-pink-100 flex items-center justify-between text-[10.5px] font-poppins text-pink-600 font-medium">
              <span>Promise #{index + 1}</span>
              <Heart className="w-3 h-3 text-pink-400 fill-current" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Final Climax Card (No quotes, lighter weight, reduced size) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 paper-texture rounded-2xl p-6 sm:p-10 border border-pink-200 shadow-xl text-center max-w-2xl mx-auto overflow-hidden"
      >
        <span className="font-poppins text-[10.5px] font-medium uppercase tracking-wider text-pink-600 block mb-1.5">
          From A LinkedIn Connection to Forever
        </span>

        <h3 className="font-script text-3xl sm:text-4xl text-pink-700 font-normal mb-3">
          Happy 1st Anniversary, My Hettu.
        </h3>

        <p className="font-poppins text-xs sm:text-sm text-pink-950/85 max-w-lg mx-auto leading-relaxed mb-5 font-normal">
          One LinkedIn connection. Two strangers. One beautiful friendship. One incredible love story.
          And a lifetime of memories waiting for us.
        </p>

        <div className="mb-6">
          <span className="font-handwriting text-2xl sm:text-3xl text-pink-700 font-normal block">
            Forever & Always Yours,
          </span>
          <span className="font-script text-2xl sm:text-3xl text-pink-900 font-normal block mt-0.5">
            Your Krishuuu ❤️
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={triggerGrandCelebration}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 text-white font-poppins text-xs uppercase tracking-wider font-medium shadow-md hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>Celebrate 365 Days 🌸</span>
          </button>

          <button
            onClick={onReplayIntro}
            className="px-5 py-2.5 rounded-full bg-white hover:bg-pink-50 text-pink-800 font-poppins text-xs uppercase tracking-wider font-medium border border-pink-200 shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-pink-500" />
            <span>Replay Envelope Surprise</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
