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
    <section id="our-message" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto overflow-hidden">
      {/* Soft Cherry Blossom Twilight Sky Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#fff5f7] via-[#ffeef2] to-[#fff5f7] -z-10" />

      {/* Romantic Pink Lights & Star Dust */}
      <div className="absolute top-10 right-1/4 w-60 h-60 bg-pink-300/25 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-70 h-70 bg-rose-200/30 rounded-full blur-[120px] pointer-events-none" />

      {/* Subtle Moon Icon in Corner */}
      <div className="absolute top-10 right-8 sm:right-14 opacity-20 select-none pointer-events-none">
        <Moon className="w-10 h-10 text-pink-500" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Section Pill */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-pink-200 text-pink-700 text-[11px] font-poppins font-medium tracking-wide uppercase mb-4 shadow-sm">
          <Sparkles className="w-3 h-3 text-pink-500" />
          <span>Our Sacred Unspoken Question</span>
        </div>

        {/* Constellation Diagram: Two Connected Distant Stars */}
        <div className="w-full max-w-md h-36 my-4 relative flex items-center justify-between px-6 sm:px-12">
          {/* Star 1: Her Location */}
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center relative z-20"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 shadow-[0_0_20px_rgba(244,114,182,0.7)] flex items-center justify-center border-2 border-white">
              <span className="text-white text-xs font-poppins font-medium">H</span>
            </div>
            <span className="font-poppins text-xs text-pink-950 mt-1.5 font-semibold">
              {herName}
            </span>
            <span className="text-[9.5px] font-poppins text-pink-600/70 font-normal">Under This Sky</span>
          </motion.div>

          {/* Animated Connecting Line with Pulsing Energy Bead */}
          <div className="flex-1 mx-3 relative h-0.5 bg-gradient-to-r from-pink-400 via-rose-400 to-pink-400">
            <motion.div
              animate={{ x: ['0%', '100%', '0%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-1 w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_10px_#ec4899]"
            />
            {/* Center heart on the connecting bridge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white border border-pink-300 flex items-center justify-center shadow-sm">
              <Heart className="w-3.5 h-3.5 text-pink-500 fill-current animate-heartbeat" />
            </div>
          </div>

          {/* Star 2: Krishuuu's Location */}
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
            className="flex flex-col items-center relative z-20"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-500 to-pink-600 shadow-[0_0_20px_rgba(244,63,94,0.7)] flex items-center justify-center border-2 border-white">
              <span className="text-white text-xs font-poppins font-medium">K</span>
            </div>
            <span className="font-poppins text-xs text-pink-950 mt-1.5 font-semibold">
              {myName}
            </span>
            <span className="text-[9.5px] font-poppins text-pink-600/70 font-normal">Waiting For You</span>
          </motion.div>
        </div>

        {/* The Emotional Question (Unquoted, reduced size, lighter weight) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="my-5"
        >
          <span className="font-poppins text-[10.5px] uppercase tracking-wider text-pink-600 font-semibold block mb-2">
            The phrase that means the world to us
          </span>
          <h2 className="font-poppins font-semibold text-2xl sm:text-3xl md:text-4xl text-[#4a044e] tracking-tight">
            {personalPhrase.phrase} ❤️
          </h2>
        </motion.div>

        {/* The Emotional Answer Card (Unquoted, reduced size, normal weight) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-xl bg-white/95 backdrop-blur-md rounded-2xl p-6 sm:p-9 border border-pink-200 shadow-xl shadow-pink-100/40 mt-2 relative overflow-hidden"
        >
          <div className="w-8 h-8 rounded-full bg-pink-50 border border-pink-200 mx-auto flex items-center justify-center mb-4 shadow-sm">
            <Heart className="w-4 h-4 text-pink-500 fill-pink-500/20" />
          </div>

          <p className="font-poppins text-sm sm:text-base text-pink-950/85 leading-relaxed font-normal">
            {personalPhrase.revelation}
          </p>

          <div className="mt-6 pt-4 border-t border-pink-100 flex items-center justify-center gap-2">
            <span className="font-handwriting text-2xl text-pink-700 font-normal">
              Until that day, I will be right here waiting. Your Krishuuu 🌸
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
