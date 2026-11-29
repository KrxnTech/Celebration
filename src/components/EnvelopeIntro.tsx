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
        particleCount: 60,
        spread: 80,
        origin: { y: 0.55 },
        colors: ['#f472b6', '#fb7185', '#fda4af', '#ffffff', '#e11d48'],
      });
    } catch {
      // safe fallback
    }
  };

  const handleOpenEnvelope = () => {
    if (stage !== 'closed') return;

    // Stage 1: Breaking wax seal (No audio)
    setStage('breaking');

    setTimeout(() => {
      // Stage 2: Flap opening
      setStage('opening');
    }, 500);

    setTimeout(() => {
      // Stage 3: Card sliding up & reveal
      setStage('revealed');
      triggerCelebration();
    }, 1200);
  };

  const handleEnterWorld = () => {
    // Start the gentle romantic song at 8% volume on user gesture
    romanticAudio.play();
    onOpen();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-[#fff0f5] via-[#ffe4e9] to-[#ffd1dc] overflow-y-auto px-4 py-8 select-none">
      {/* Warm ambient cherry blossom lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-300/30 rounded-full blur-[130px]" />
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 translate-y-1/2 w-[420px] h-[420px] bg-rose-200/35 rounded-full blur-[110px]" />
      </div>

      <AnimatePresence mode="wait">
        {stage !== 'revealed' ? (
          /* ============================================================
             ENVELOPE VIEW (Closed / Breaking / Opening)
             ============================================================ */
          <motion.div
            key="envelope-stage"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative z-20 flex flex-col items-center max-w-md w-full my-auto"
          >
            {/* Subtle greeting header - Clean unquoted text, lighter weight & smaller size */}
            <div className="text-center mb-5 px-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-pink-200 text-pink-700 text-[11px] font-poppins font-medium tracking-wide uppercase mb-2.5 shadow-sm">
                <Sparkles className="w-3 h-3 text-pink-500 animate-spin-slow" />
                <span>A Special Delivery For You</span>
              </div>
              <h2 className="font-poppins text-lg md:text-xl text-pink-950 font-medium tracking-normal leading-relaxed">
                {herName}, someone has created a little world just for you.
              </h2>
            </div>

            {/* 3D Pastel Cherry Blossom Envelope */}
            <div
              onClick={handleOpenEnvelope}
              className="relative w-80 sm:w-92 h-56 perspective-[1200px] cursor-pointer group"
              title="Click to open your envelope"
            >
              {/* Back pocket base */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ffb6c1] via-[#f8a5c2] to-[#f472b6] border-2 border-white shadow-[0_15px_40px_rgba(244,114,182,0.35)] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-2 border border-white/40 rounded-xl pointer-events-none" />
                <div className="text-center p-6 opacity-35">
                  <Heart className="w-14 h-14 mx-auto text-white" />
                </div>
              </div>

              {/* Peeking card during flap opening */}
              <motion.div
                initial={{ y: 0, opacity: 0 }}
                animate={
                  stage === 'opening'
                    ? { y: -25, opacity: 0.95 }
                    : { y: 0, opacity: 0 }
                }
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="absolute inset-x-4 top-2 h-40 paper-texture rounded-t-xl border border-pink-200 shadow-sm pointer-events-none"
              />

              {/* Envelope Front Flaps (Pocket) */}
              <div className="absolute inset-0 z-20 pointer-events-none">
                <div
                  className="absolute inset-0 bg-[#ffa4b6] border-l-2 border-b-2 border-white/70 rounded-bl-2xl"
                  style={{ clipPath: 'polygon(0% 0%, 50% 50%, 0% 100%)' }}
                />
                <div
                  className="absolute inset-0 bg-[#ff98ad] border-r-2 border-b-2 border-white/70 rounded-br-2xl"
                  style={{ clipPath: 'polygon(100% 0%, 50% 50%, 100% 100%)' }}
                />
                <div
                  className="absolute inset-0 bg-[#f472b6] border-b-2 border-white rounded-b-2xl shadow-inner"
                  style={{ clipPath: 'polygon(0% 100%, 50% 48%, 100% 100%)' }}
                />
              </div>

              {/* Envelope Top Triangular Flap (Folds open in 3D) */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={
                  stage === 'opening'
                    ? { rotateX: -180, zIndex: 0 }
                    : { rotateX: 0, zIndex: 25 }
                }
                transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                style={{ transformOrigin: 'top center' }}
                className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#ff8da6] to-[#f472b6] border-t-2 border-white rounded-t-2xl shadow-sm flex items-center justify-center pointer-events-none"
              >
                <div
                  className="w-full h-full"
                  style={{ clipPath: 'polygon(0% 0%, 50% 100%, 100% 0%)' }}
                />
              </motion.div>

              {/* Envelope Address & Wax Seal */}
              <AnimatePresence>
                {stage === 'closed' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-30 flex flex-col items-center justify-center p-4 pointer-events-none"
                  >
                    <div className="text-center mb-4 mt-1 bg-white/85 backdrop-blur-sm px-3.5 py-1.5 rounded-xl border border-white shadow-sm">
                      <span className="font-poppins text-pink-700 text-[9.5px] tracking-wider uppercase font-medium block">
                        Special Delivery To
                      </span>
                      <span className="font-script text-2xl sm:text-3xl text-pink-900 font-normal">
                        To My Dearest {herName}
                      </span>
                      <span className="block text-[9.5px] font-poppins text-pink-600/80 font-normal">
                        Private & Confidential • Open With Love 🌸
                      </span>
                    </div>

                    {/* Wax Seal Badge */}
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-14 h-14 rounded-full wax-seal flex flex-col items-center justify-center border-2 border-white shadow-xl relative"
                    >
                      <div className="absolute -inset-1 rounded-full border border-pink-200/50 animate-pulse-subtle" />
                      <Heart className="w-4 h-4 text-white fill-white/80 drop-shadow" />
                      <span className="text-[8.5px] font-poppins font-semibold text-white tracking-wider">H × K</span>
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
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 w-20 h-20 rounded-full bg-pink-400/50 blur-md pointer-events-none"
                />
              )}
            </div>

            {/* Action Button */}
            <div className="mt-8 text-center min-h-[44px] flex items-center justify-center">
              {stage === 'closed' ? (
                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(244, 63, 94, 0.45)' }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleOpenEnvelope}
                  className="group relative px-7 py-3 rounded-full bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 text-white font-poppins text-xs font-medium tracking-wider uppercase shadow-[0_8px_25px_rgba(244,63,94,0.35)] border border-white transition-all flex items-center gap-2 mx-auto cursor-pointer"
                >
                  <Heart className="w-3.5 h-3.5 text-white fill-current animate-heartbeat" />
                  <span>Open Your Little Surprise</span>
                  <span className="text-sm">🌸</span>
                </motion.button>
              ) : (
                <p className="text-pink-800 font-poppins text-xs font-medium tracking-wider uppercase animate-pulse">
                  Unsealing with all my love...
                </p>
              )}
            </div>
          </motion.div>
        ) : (
          /* ============================================================
             REVEALED INVITATION CARD VIEW (Reduced Sizes, Lighter Weights)
             ============================================================ */
          <motion.div
            key="revealed-card"
            initial={{ opacity: 0, scale: 0.9, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-30 w-full max-w-[620px] mx-auto my-auto px-4"
          >
            <div className="paper-texture rounded-2xl p-6 sm:p-8 border border-pink-200 text-pink-950 shadow-[0_20px_60px_rgba(244,114,182,0.25)] relative flex flex-col justify-between">
              {/* Subtle cherry blossom corner accents */}
              <div className="absolute top-2.5 left-2.5 w-4 h-4 border-t border-l border-pink-300 rounded-tl pointer-events-none" />
              <div className="absolute top-2.5 right-2.5 w-4 h-4 border-t border-r border-pink-300 rounded-tr pointer-events-none" />
              <div className="absolute bottom-2.5 left-2.5 w-4 h-4 border-b border-l border-pink-300 rounded-bl pointer-events-none" />
              <div className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b border-r border-pink-300 rounded-br pointer-events-none" />

              {/* Card Header Row */}
              <div className="flex justify-between items-center border-b border-pink-200/70 pb-2.5 mb-3.5">
                <span className="font-poppins text-[10.5px] tracking-wider uppercase text-pink-700 font-semibold">
                  Personal Invitation
                </span>
                <span className="font-poppins text-[10.5px] text-pink-600 font-semibold tracking-wider">
                  29 November 2026
                </span>
              </div>

              {/* Main Headline (Reduced size and weight) */}
              <h3 className="font-script text-2xl sm:text-3xl md:text-4xl text-pink-700 font-normal mb-2 leading-tight">
                Welcome to OUR STORY, {herName}.
              </h3>

              {/* Emotional Subtext (Reduced size and normal weight) */}
              <p className="font-poppins text-xs sm:text-sm md:text-base text-pink-950/85 leading-relaxed mb-5 font-normal">
                365 days ago, a simple LinkedIn connection became the sweetest blessing of my life.
              </p>

              {/* Card Footer: Signature + Contained Action Button */}
              <div className="pt-4 border-t border-pink-200/70 flex flex-col sm:flex-row items-center justify-between gap-3.5">
                <div className="flex items-center gap-1 shrink-0">
                  <span className="font-handwriting text-xl sm:text-2xl text-pink-700 font-normal whitespace-nowrap">
                    With all my love, {myName}
                  </span>
                  <span className="text-lg">🌸</span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: '0 6px 20px rgba(244, 63, 94, 0.4)' }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleEnterWorld}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 hover:from-pink-700 hover:to-rose-700 text-white font-poppins text-xs font-medium tracking-wider uppercase shadow-[0_4px_16px_rgba(244,63,94,0.3)] transition-all flex items-center justify-center gap-1.5 border border-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="whitespace-nowrap">Enter Our World</span>
                  <Heart className="w-3.5 h-3.5 fill-current shrink-0" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
