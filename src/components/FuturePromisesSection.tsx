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
        return <Heart className="w-5 h-5 text-pink-500 fill-current" />;
      case 'infinity':
        return <InfinityIcon className="w-5 h-5 text-pink-500" />;
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-pink-500" />;
      case 'map-pin':
        return <MapPin className="w-5 h-5 text-pink-500" />;
      case 'star':
        return <Star className="w-5 h-5 text-pink-500 fill-pink-500/30" />;
      case 'gift':
        return <Gift className="w-5 h-5 text-pink-500" />;
      default:
        return <Heart className="w-5 h-5 text-pink-500" />;
    }
  };

  return (
    <section id="our-promises" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-pink-200/35 rounded-full blur-[160px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-pink-300 text-pink-700 text-xs font-poppins font-semibold tracking-wider uppercase mb-3 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" />
          <span>Our Tomorrow</span>
        </div>
        <h2 className="font-poppins font-bold text-3xl sm:text-4xl md:text-5xl text-[#4a044e] tracking-tight mb-4">
          Our Future Promises 🌸
        </h2>
        <p className="font-poppins italic text-lg sm:text-xl text-pink-800/80 max-w-2xl mx-auto font-medium">
          &ldquo;I can&apos;t promise every day will be perfect. But I promise to keep choosing you, understanding you, supporting you and making efforts for us.&rdquo;
        </p>
      </div>

      {/* Promises 3x2 Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10 mb-16">
        {promises.map((promise, index) => (
          <motion.div
            key={promise.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            whileHover={{ y: -6 }}
            className="bg-white/95 backdrop-blur-md rounded-2xl p-6 sm:p-7 border-2 border-pink-200 shadow-xl shadow-pink-100/50 flex flex-col justify-between group hover:border-pink-400 transition-all"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-pink-50 border border-pink-200 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm">
                {getPromiseIcon(promise.icon)}
              </div>
              <h3 className="font-poppins font-bold text-lg text-[#4a044e] mb-2">
                {promise.title}
              </h3>
              <p className="font-poppins text-sm text-pink-950/85 leading-relaxed font-normal">
                {promise.promise}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-pink-100 flex items-center justify-between text-[11px] font-poppins text-pink-600 font-semibold">
              <span>Promise #{index + 1}</span>
              <Heart className="w-3.5 h-3.5 text-pink-400 fill-current" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Handwritten Final Climax Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative z-10 paper-texture rounded-3xl p-8 sm:p-12 border-2 border-pink-200 shadow-2xl text-center max-w-3xl mx-auto overflow-hidden"
      >
        <span className="font-poppins text-xs font-bold uppercase tracking-widest text-pink-600 block mb-2">
          From A LinkedIn Connection to Forever
        </span>

        <h3 className="font-script text-4xl sm:text-5xl text-pink-700 font-bold mb-4">
          Happy 1st Anniversary, My Hettu.
        </h3>

        <p className="font-poppins text-base sm:text-lg text-pink-950/90 max-w-xl mx-auto leading-relaxed mb-6 font-normal">
          One LinkedIn connection. Two strangers. One beautiful friendship. One incredible love story.
          And a lifetime of memories waiting for us.
        </p>

        <div className="mb-8">
          <span className="font-handwriting text-3xl sm:text-4xl text-pink-700 font-bold block">
            Forever & Always Yours,
          </span>
          <span className="font-script text-3xl sm:text-4xl text-pink-900 font-bold block mt-1">
            Your Krishuuu ❤️
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={triggerGrandCelebration}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 text-white font-poppins text-xs uppercase tracking-wider font-semibold shadow-[0_8px_25px_rgba(244,63,94,0.35)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-white" />
            <span>Celebrate 365 Days 🌸</span>
          </button>

          <button
            onClick={onReplayIntro}
            className="px-6 py-3.5 rounded-full bg-white hover:bg-pink-50 text-pink-800 font-poppins text-xs uppercase tracking-wider font-semibold border border-pink-300 shadow-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-pink-500" />
            <span>Replay Envelope Surprise</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
