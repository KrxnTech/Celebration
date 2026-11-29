import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Feather, Check, Copy } from 'lucide-react';
import { LoveLetterData } from '../types';

interface LoveLetterSectionProps {
  letter: LoveLetterData;
  herName: string;
  myName: string;
}

export const LoveLetterSection: React.FC<LoveLetterSectionProps> = ({
  letter,
  herName,
  myName,
}) => {
  const [isUnfolded, setIsUnfolded] = useState(true);
  const [hasCopied, setHasCopied] = useState(false);

  const copyLetterText = () => {
    const fullText = `${letter.salutation}\n\n${letter.heading}\n\n${letter.paragraphs.join(
      '\n\n'
    )}\n\n${letter.closing}\n${letter.sender}\n${letter.date}`;
    navigator.clipboard.writeText(fullText);
    setHasCopied(true);
    setTimeout(() => setHasCopied(false), 2500);
  };

  return (
    <section id="love-letter" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Background ambient cherry blossom glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-200/35 rounded-full blur-[140px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-12 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-pink-300 text-pink-700 text-xs font-poppins font-semibold tracking-wider uppercase mb-3 shadow-sm">
          <Feather className="w-3.5 h-3.5 text-pink-500" />
          <span>The Emotional Heart of Our Story</span>
        </div>
        <h2 className="font-poppins font-bold text-3xl sm:text-4xl md:text-5xl text-[#4a044e] tracking-tight mb-3">
          Our Anniversary Love Letter
        </h2>
        <p className="font-poppins text-pink-800/80 text-sm sm:text-base max-w-md mx-auto font-medium">
          Every word written from deep inside my heart, celebrating 365 days of you and me.
        </p>

        {/* Action Toolbar */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            onClick={() => setIsUnfolded(!isUnfolded)}
            className="px-4 py-2 rounded-full bg-white hover:bg-pink-50 text-pink-700 text-xs font-poppins font-semibold tracking-wide border border-pink-300 shadow-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-500" />
            <span>{isUnfolded ? 'Fold Letter' : 'Unfold Letter'}</span>
          </button>

          <button
            onClick={copyLetterText}
            className="px-4 py-2 rounded-full bg-white hover:bg-pink-50 text-pink-700 text-xs font-poppins font-semibold tracking-wide border border-pink-300 shadow-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            {hasCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-pink-500" />}
            <span>{hasCopied ? 'Copied' : 'Save Letter'}</span>
          </button>
        </div>
      </div>

      {/* Physical Parchment Letter Experience */}
      <AnimatePresence mode="wait">
        {isUnfolded ? (
          <motion.div
            key="unfolded-letter"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative paper-texture rounded-3xl p-6 sm:p-10 md:p-14 text-pink-950 shadow-2xl border-2 border-pink-200 overflow-hidden"
          >
            {/* Airmail Vintage Postmark */}
            <div className="absolute top-6 right-6 hidden sm:flex flex-col items-center justify-center w-20 h-20 rounded-full border-2 border-dashed border-pink-300 text-pink-600/70 rotate-12 select-none pointer-events-none">
              <span className="text-[9px] uppercase tracking-wider font-poppins font-bold">Special Airmail</span>
              <Heart className="w-4 h-4 my-0.5 fill-pink-300/40 text-pink-400" />
              <span className="text-[8px] font-mono">29.11.2026</span>
            </div>

            {/* Dried Flower Stamp */}
            <div className="absolute bottom-8 right-8 opacity-20 pointer-events-none hidden sm:block">
              <Heart className="w-24 h-24 text-pink-500" />
            </div>

            {/* Letter Head */}
            <div className="border-b border-pink-200/80 pb-6 mb-8">
              <span className="font-handwriting text-2xl sm:text-3xl text-pink-700 font-bold block mb-2">
                {letter.salutation}
              </span>
              <h3 className="font-script text-3xl sm:text-4xl text-pink-900 font-bold tracking-tight">
                {letter.heading}
              </h3>
            </div>

            {/* Letter Body Paragraphs */}
            <div className="space-y-6 text-pink-950 font-poppins text-base sm:text-lg leading-relaxed sm:leading-loose font-normal">
              {letter.paragraphs.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.5 }}
                  className="first-letter:text-3xl first-letter:font-script first-letter:text-pink-600 first-letter:mr-1"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Letter Closing & Signature */}
            <div className="mt-12 pt-8 border-t border-pink-200/80 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <span className="font-poppins italic text-sm text-pink-700 font-medium block">
                  {letter.date}
                </span>
                <span className="font-poppins text-xs text-pink-600/70 block mt-0.5 font-normal">
                  Celebrating 365 Days of True Friendship & Love 🌸
                </span>
              </div>

              <div className="text-right sm:text-right">
                <span className="font-handwriting text-xl text-pink-700 font-medium block">
                  {letter.closing}
                </span>
                <span className="font-script text-3xl sm:text-4xl text-pink-800 font-bold block mt-1">
                  {letter.sender}
                </span>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Folded Envelope State */
          <motion.div
            key="folded-letter"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white/90 backdrop-blur-md rounded-2xl p-8 sm:p-12 text-center max-w-lg mx-auto border-2 border-pink-200 shadow-xl"
          >
            <div className="w-16 h-16 rounded-full wax-seal mx-auto flex items-center justify-center mb-6 shadow-lg border-2 border-white">
              <Heart className="w-7 h-7 text-white fill-current" />
            </div>
            <h3 className="font-poppins font-bold text-2xl text-pink-950 mb-2">The Letter is Folded</h3>
            <p className="font-poppins text-pink-700/80 text-sm mb-6">
              Keep this safe in your heart, or click below to unfold and read again.
            </p>
            <button
              onClick={() => setIsUnfolded(true)}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-pink-600 to-rose-600 text-white font-poppins text-xs uppercase tracking-wider font-semibold shadow-md cursor-pointer"
            >
              Unfold & Read Again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
