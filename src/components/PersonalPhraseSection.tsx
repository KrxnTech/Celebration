import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Moon } from 'lucide-react';
import { RelationshipConfig } from '../types';

interface PersonalPhraseSectionProps {
  personalPhrase: RelationshipConfig['personalPhrase'];
  herName: string;
  myName: string;
}

export const PersonalPhraseSection: React.FC<PersonalPhraseSectionProps> = ({
  personalPhrase,
  herName,
  myName,
}) => {
  const [hasRevealed, setHasRevealed] = useState<boolean>(true);

  return (
    <section id="our-message" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto overflow-hidden">
      {/* Deep Celestial Night Sky Background Aura */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080205] via-[#14050e] to-[#080205] -z-10" />

      {/* Romantic Moonlight & Star Dust */}
      <div className="absolute top-10 right-1/4 w-72 h-72 bg-champagne-300/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-rose-900/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Subtle Moon Icon in Corner */}
      <div className="absolute top-12 right-8 sm:right-16 opacity-30 select-none pointer-events-none">
        <Moon className="w-12 h-12 text-champagne-200" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Section Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-950/70 border border-rose-800/40 text-rose-300 text-xs tracking-widest uppercase mb-6 font-sans">
          <Sparkles className="w-3.5 h-3.5 text-champagne-400" />
          <span>Our Sacred Unspoken Question</span>
        </div>

        {/* Celestial Constellation Diagram: Two Distant Stars Connected by a Golden Beam */}
        <div className="w-full max-w-lg h-44 my-6 relative flex items-center justify-between px-8 sm:px-14">
          {/* Star 1: Her Location */}
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center relative z-20"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-rose-500 to-rose-300 shadow-[0_0_25px_rgba(244,63,94,0.8)] flex items-center justify-center border-2 border-white/80">
              <span className="text-white text-xs font-serif font-bold">H</span>
            </div>
            <span className="font-serif text-sm text-champagne-200 mt-2 font-medium">
              {herName}
            </span>
            <span className="text-[10px] font-sans text-rose-300/60">Under This Sky</span>
          </motion.div>

          {/* Animated Connecting Line with Pulsing Energy Bead */}
          <div className="flex-1 mx-4 relative h-0.5 bg-gradient-to-r from-rose-500/40 via-champagne-400 to-rose-500/40">
            {/* Pulsing light traveling back and forth */}
            <motion.div
              animate={{ x: ['0%', '100%', '0%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-1 w-2.5 h-2.5 rounded-full bg-champagne-200 shadow-[0_0_12px_#fff]"
            />
            {/* Center heart on the connecting bridge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#1b0612] border border-champagne-400/50 flex items-center justify-center shadow-md">
              <Heart className="w-4 h-4 text-rose-500 fill-current animate-heartbeat" />
            </div>
          </div>

          {/* Star 2: Krishuuu's Location */}
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
            className="flex flex-col items-center relative z-20"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-rose-600 to-burgundy-800 shadow-[0_0_25px_rgba(225,29,72,0.8)] flex items-center justify-center border-2 border-champagne-400/80">
              <span className="text-white text-xs font-serif font-bold">K</span>
            </div>
            <span className="font-serif text-sm text-champagne-200 mt-2 font-medium">
              {myName}
            </span>
            <span className="text-[10px] font-sans text-rose-300/60">Counting Down</span>
          </motion.div>
        </div>

        {/* The Central Question: "Kab milenge yrr?" */}
        <div className="my-6">
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-script text-5xl sm:text-6xl md:text-7xl text-champagne-100 font-bold tracking-wide drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]"
          >
            &ldquo;{personalPhrase.phrase}&rdquo;
          </motion.h3>
          <p className="font-serif italic text-rose-300/80 text-sm sm:text-base mt-2">
            ({personalPhrase.translation})
          </p>
        </div>

        {/* The Emotional Revelation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl mt-4 p-8 rounded-3xl glass-card border border-champagne-400/30 text-center relative shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
        >
          {/* Subtle gold quote corners */}
          <div className="absolute top-4 left-4 text-2xl font-serif text-champagne-400/40 select-none">
            &ldquo;
          </div>
          <div className="absolute bottom-4 right-4 text-2xl font-serif text-champagne-400/40 select-none">
            &rdquo;
          </div>

          <p className="font-serif text-xl sm:text-2xl text-champagne-100 font-normal leading-relaxed sm:leading-loose">
            {personalPhrase.revelation}
          </p>

          <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-center gap-2">
            <Heart className="w-4 h-4 text-rose-500 fill-current" />
            <p className="font-handwriting text-xl text-rose-300">
              {personalPhrase.closingNote}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
