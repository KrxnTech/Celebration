import React from 'react';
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
  return (
    <section id="our-message" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto overflow-hidden">
      {/* Soft Cherry Blossom Twilight Sky Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#fff5f7] via-[#ffeef2] to-[#fff5f7] -z-10" />

      {/* Romantic Pink Lights & Star Dust */}
      <div className="absolute top-10 right-1/4 w-72 h-72 bg-pink-300/30 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-rose-200/40 rounded-full blur-[130px] pointer-events-none" />

      {/* Subtle Moon Icon in Corner */}
      <div className="absolute top-12 right-8 sm:right-16 opacity-25 select-none pointer-events-none">
        <Moon className="w-12 h-12 text-pink-500" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Section Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-pink-300 text-pink-700 text-xs font-poppins font-semibold tracking-wider uppercase mb-6 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" />
          <span>Our Sacred Unspoken Question</span>
        </div>

        {/* Constellation Diagram: Two Connected Distant Stars */}
        <div className="w-full max-w-lg h-44 my-6 relative flex items-center justify-between px-8 sm:px-14">
          {/* Star 1: Her Location */}
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center relative z-20"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 shadow-[0_0_25px_rgba(244,114,182,0.8)] flex items-center justify-center border-2 border-white">
              <span className="text-white text-sm font-poppins font-bold">H</span>
            </div>
            <span className="font-poppins text-sm text-pink-950 mt-2 font-bold">
              {herName}
            </span>
            <span className="text-[10px] font-poppins text-pink-600/70 font-medium">Under This Sky</span>
          </motion.div>

          {/* Animated Connecting Line with Pulsing Energy Bead */}
          <div className="flex-1 mx-4 relative h-0.5 bg-gradient-to-r from-pink-400 via-rose-400 to-pink-400">
            <motion.div
              animate={{ x: ['0%', '100%', '0%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-1 w-2.5 h-2.5 rounded-full bg-pink-500 shadow-[0_0_12px_#ec4899]"
            />
            {/* Center heart on the connecting bridge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-pink-300 flex items-center justify-center shadow-md">
              <Heart className="w-4 h-4 text-pink-500 fill-current animate-heartbeat" />
            </div>
          </div>

          {/* Star 2: Krishuuu's Location */}
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
            className="flex flex-col items-center relative z-20"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-rose-500 to-pink-600 shadow-[0_0_25px_rgba(244,63,94,0.8)] flex items-center justify-center border-2 border-white">
              <span className="text-white text-sm font-poppins font-bold">K</span>
            </div>
            <span className="font-poppins text-sm text-pink-950 mt-2 font-bold">
              {myName}
            </span>
            <span className="text-[10px] font-poppins text-pink-600/70 font-medium">Waiting For You</span>
          </motion.div>
        </div>

        {/* The Emotional Question */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="my-8"
        >
          <span className="font-poppins text-xs uppercase tracking-widest text-pink-600 font-bold block mb-3">
            The phrase that means the world to us:
          </span>
          <h2 className="font-poppins font-extrabold text-4xl sm:text-5xl md:text-6xl text-[#4a044e] tracking-tight">
            &ldquo;{personalPhrase.phrase}&rdquo; ❤️
          </h2>
        </motion.div>

        {/* The Emotional Answer Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full max-w-2xl bg-white/95 backdrop-blur-md rounded-3xl p-8 sm:p-12 border-2 border-pink-200 shadow-2xl shadow-pink-100/50 mt-4 relative overflow-hidden"
        >
          <div className="w-10 h-10 rounded-full bg-pink-50 border border-pink-300 mx-auto flex items-center justify-center mb-5 shadow-sm">
            <Heart className="w-5 h-5 text-pink-500 fill-pink-500/20" />
          </div>

          <p className="font-poppins text-lg sm:text-xl text-pink-950 leading-relaxed font-normal">
            &ldquo;{personalPhrase.revelation}&rdquo;
          </p>

          <div className="mt-8 pt-6 border-t border-pink-200/80 flex items-center justify-center gap-3">
            <span className="font-handwriting text-3xl text-pink-700 font-bold">
              Until that day, I will be right here waiting. — {myName} 🌸
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
