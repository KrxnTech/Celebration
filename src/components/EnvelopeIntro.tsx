import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { romanticAudio } from '../utils/audioHelper';

interface EnvelopeIntroProps {
  onOpen: () => void;
  herName: string;
  myName: string;
}

export const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({ onOpen, herName, myName }) => {
  // Animation states: 'closed' | 'breaking' | 'opening' | 'revealed'
  const [stage, setStage] = useState<'closed' | 'breaking' | 'opening' | 'revealed'>('closed');

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#e11d48', '#fda4af', '#d4aa5c', '#ffffff'],
      });
    } catch (e) {
      // safe fallback
    }
  };

  const handleOpenEnvelope = () => {
    if (stage !== 'closed') return;
    
    // Start ambient music gently on user gesture
    romanticAudio.play();

    // Stage 1: Breaking wax seal
    setStage('breaking');

    setTimeout(() => {
      // Stage 2: Flap opening
      setStage('opening');
    }, 600);

    setTimeout(() => {
      // Stage 3: Card sliding up & reveal
      setStage('revealed');
      triggerCelebration();
    }, 1400);
  };

  const handleEnterWorld = () => {
    onOpen();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-[#1a060e] via-[#0d0307] to-[#080204] overflow-hidden px-4 select-none">
      {/* Warm ambient background lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-rose-900/20 rounded-full blur-[130px]" />
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 translate-y-1/2 w-[450px] h-[450px] bg-champagne-500/10 rounded-full blur-[110px]" />
      </div>

      <div className="relative z-20 flex flex-col items-center max-w-lg w-full">
        {/* Subtle greeting (Fades out when letter is revealed so card is cleanly centered) */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={
            stage === 'revealed'
              ? { opacity: 0, y: -20, pointerEvents: 'none' }
              : { opacity: 1, y: 0 }
          }
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-6 px-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/60 border border-rose-800/40 text-rose-300/90 text-xs tracking-widest uppercase mb-3 font-sans">
            <Sparkles className="w-3.5 h-3.5 text-champagne-400 animate-spin-slow" />
            <span>A Special Delivery For You</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl text-champagne-100 italic tracking-wide">
            &ldquo;{herName}, someone has created a little world just for you.&rdquo;
          </h2>
        </motion.div>

        {/* 3D Envelope Container */}
        <div className="relative w-80 sm:w-96 h-64 perspective-[1200px]">
          {/* Back pocket base */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#2f111a] via-[#1f0a12] to-[#16060c] border border-champagne-500/30 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] flex items-center justify-center overflow-hidden">
            {/* Subtle vintage envelope inner pattern */}
            <div className="absolute inset-2 border border-champagne-500/15 rounded-xl pointer-events-none" />
            <div className="text-center p-6 opacity-30">
              <Heart className="w-16 h-16 mx-auto text-rose-700/50" />
            </div>
          </div>

          {/* Letter emerging from inside (Cleanly centered & prominent) */}
          <motion.div
            initial={{ y: 0, opacity: 0, scale: 0.9 }}
            animate={
              stage === 'revealed'
                ? { y: -45, opacity: 1, scale: 1.06, zIndex: 30 }
                : stage === 'opening'
                ? { y: -20, opacity: 0.8, scale: 0.95, zIndex: 30 }
                : { y: 0, opacity: 0, zIndex: 5 }
            }
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -inset-x-4 sm:-inset-x-8 -bottom-3 sm:-bottom-4 min-h-[295px] paper-texture rounded-2xl p-6 sm:p-7 text-burgundy-950 shadow-[0_25px_60px_rgba(0,0,0,0.7)] flex flex-col justify-between border-2 border-[#dfc5a0]"
          >
            <div>
              <div className="flex justify-between items-center border-b border-burgundy-900/15 pb-2 mb-3">
                <span className="font-cinzel text-[10px] tracking-widest uppercase text-burgundy-800/80 font-bold">
                  Personal Invitation
                </span>
                <span className="font-sans text-[11px] text-rose-800 font-semibold">
                  29 November 2026
                </span>
              </div>
              <h3 className="font-script text-3xl sm:text-4xl text-rose-900 font-bold mb-1.5 leading-tight">
                Welcome to OUR STORY, {herName}.
              </h3>
              <p className="font-serif italic text-sm sm:text-base text-burgundy-900/90 leading-relaxed">
                365 days ago, a simple LinkedIn connection became the sweetest blessing of my life.
              </p>
            </div>

            <div className="pt-3 border-t border-burgundy-900/15 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="font-handwriting text-xl text-rose-900 font-bold whitespace-nowrap">
                With all my love, {myName} ❤️
              </span>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 0 20px rgba(190, 18, 60, 0.45)' }}
                whileTap={{ scale: 0.96 }}
                onClick={handleEnterWorld}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-700 via-rose-600 to-rose-800 text-white text-xs font-cinzel font-semibold tracking-wider uppercase shadow-md hover:from-rose-800 hover:to-rose-900 transition-all flex items-center justify-center gap-2 border border-champagne-400/40 whitespace-nowrap shrink-0"
              >
                <span className="whitespace-nowrap">Enter Our World</span>
                <Heart className="w-3.5 h-3.5 fill-current shrink-0" />
              </motion.button>
            </div>
          </motion.div>

          {/* Envelope Front Flaps (Envelope Body Pocket) */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            {/* Left triangle flap */}
            <div
              className="absolute inset-0 bg-[#2b0e17] border-l border-b border-champagne-500/25 rounded-bl-2xl"
              style={{ clipPath: 'polygon(0% 0%, 50% 50%, 0% 100%)' }}
            />
            {/* Right triangle flap */}
            <div
              className="absolute inset-0 bg-[#260c14] border-r border-b border-champagne-500/25 rounded-br-2xl"
              style={{ clipPath: 'polygon(100% 0%, 50% 50%, 100% 100%)' }}
            />
            {/* Bottom triangle flap */}
            <div
              className="absolute inset-0 bg-[#220a12] border-b border-champagne-500/30 rounded-b-2xl shadow-inner"
              style={{ clipPath: 'polygon(0% 100%, 50% 48%, 100% 100%)' }}
            />
          </div>

          {/* Envelope Top Triangular Flap (Folds open in 3D) */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={
              stage === 'opening' || stage === 'revealed'
                ? { rotateX: -180, zIndex: 0 }
                : { rotateX: 0, zIndex: 25 }
            }
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            style={{ transformOrigin: 'top center' }}
            className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#3b1522] to-[#2b0e17] border-t border-champagne-500/40 rounded-t-2xl shadow-md flex items-center justify-center"
          >
            {/* Inside lining visual when flipped open */}
            <div
              className="w-full h-full"
              style={{ clipPath: 'polygon(0% 0%, 50% 100%, 100% 0%)' }}
            />
          </motion.div>

          {/* Envelope Address & Wax Seal (Visible when closed) */}
          <AnimatePresence>
            {stage === 'closed' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-30 flex flex-col items-center justify-center p-4 pointer-events-none"
              >
                {/* Handwritten Recipient Name */}
                <div className="text-center mb-6 mt-3">
                  <span className="font-handwriting text-rose-200/70 text-sm tracking-wider uppercase block">
                    Special Delivery To:
                  </span>
                  <span className="font-script text-4xl text-champagne-200 drop-shadow-md">
                    To My Dearest {herName}
                  </span>
                  <span className="block text-[11px] font-serif italic text-rose-300/60 mt-0.5">
                    Private & Confidential • Open With Love
                  </span>
                </div>

                {/* Wax Seal Badge */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-16 h-16 rounded-full wax-seal flex flex-col items-center justify-center border-2 border-champagne-400/50 shadow-2xl relative cursor-pointer"
                >
                  <div className="absolute -inset-1 rounded-full border border-champagne-300/30 animate-pulse-subtle" />
                  <Heart className="w-6 h-6 text-champagne-200 fill-champagne-200/40 drop-shadow" />
                  <span className="text-[9px] font-serif font-bold text-champagne-200 tracking-wider">H × K</span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Wax seal breaking particle effect */}
          {stage === 'breaking' && (
            <motion.div
              initial={{ scale: 1, opacity: 1 }}
              animate={{ scale: 1.4, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 w-20 h-20 rounded-full bg-rose-600/40 blur-md pointer-events-none"
            />
          )}
        </div>

        {/* Action Button & Instructions */}
        <div className="mt-12 text-center min-h-[50px] flex items-center justify-center">
          {stage === 'closed' ? (
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(225, 29, 72, 0.5)' }}
              whileTap={{ scale: 0.96 }}
              onClick={handleOpenEnvelope}
              className="group relative px-9 py-4 rounded-full bg-gradient-to-r from-rose-700 via-rose-600 to-rose-800 text-champagne-100 font-cinzel text-sm sm:text-base font-semibold tracking-[0.16em] uppercase shadow-[0_10px_30px_rgba(225,29,72,0.4)] border border-champagne-400/40 transition-all flex items-center gap-3 mx-auto"
            >
              <Heart className="w-4 h-4 text-champagne-300 fill-current animate-heartbeat" />
              <span>Open Your Little Surprise</span>
              <span className="text-base">❤️</span>
            </motion.button>
          ) : stage === 'revealed' ? null : (
            <p className="text-rose-300/70 font-cinzel text-xs tracking-widest uppercase animate-pulse">
              Unsealing with all my love...
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
