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
    <section id="love-letter" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
      {/* Background ambient cherry blossom glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-pink-200/30 rounded-full blur-[140px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-10 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-pink-200 text-pink-700 text-[11px] font-poppins font-medium tracking-wide uppercase mb-2.5 shadow-sm">
          <Feather className="w-3 h-3 text-pink-500" />
          <span>The Emotional Heart of Our Story</span>
        </div>
        <h2 className="font-poppins font-semibold text-2xl sm:text-3xl md:text-4xl text-[#4a044e] tracking-tight mb-2">
          Our Anniversary Love Letter
        </h2>
        <p className="font-poppins text-pink-800/75 text-xs sm:text-sm max-w-md mx-auto font-normal">
          Every word written from deep inside my heart, celebrating 365 days of you and me.
        </p>

        {/* Action Toolbar */}
        <div className="flex items-center justify-center gap-2.5 mt-5">
          <button
            onClick={() => setIsUnfolded(!isUnfolded)}
            className="px-3.5 py-1.5 rounded-full bg-white hover:bg-pink-50 text-pink-700 text-xs font-poppins font-medium tracking-wide border border-pink-200 shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3 h-3 text-pink-500" />
            <span>{isUnfolded ? 'Fold Letter' : 'Unfold Letter'}</span>
          </button>

          <button
            onClick={copyLetterText}
            className="px-3.5 py-1.5 rounded-full bg-white hover:bg-pink-50 text-pink-700 text-xs font-poppins font-medium tracking-wide border border-pink-200 shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            {hasCopied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3 text-pink-500" />}
            <span>{hasCopied ? 'Copied' : 'Save Letter'}</span>
          </button>
        </div>
      </div>

      {/* Physical Parchment Letter Experience */}
      <AnimatePresence mode="wait">
        {isUnfolded ? (
          <motion.div
            key="unfolded-letter"
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative paper-texture rounded-2xl p-6 sm:p-9 md:p-12 text-pink-950 shadow-xl border border-pink-200 overflow-hidden"
          >
            {/* Airmail Vintage Postmark */}
            <div className="absolute top-5 right-5 hidden sm:flex flex-col items-center justify-center w-16 h-16 rounded-full border border-dashed border-pink-300 text-pink-600/60 rotate-12 select-none pointer-events-none">
              <span className="text-[8px] uppercase tracking-wider font-poppins font-semibold">Airmail</span>
              <Heart className="w-3.5 h-3.5 my-0.5 fill-pink-300/30 text-pink-400" />
              <span className="text-[7.5px] font-mono">29.11.2026</span>
            </div>

            {/* Letter Head */}
            <div className="border-b border-pink-200/70 pb-5 mb-6">
              <span className="font-handwriting text-xl sm:text-2xl text-pink-700 font-normal block mb-1.5">
                {letter.salutation}
              </span>
              <h3 className="font-script text-2xl sm:text-3xl text-pink-900 font-normal tracking-normal">
                {letter.heading}
              </h3>
            </div>

            {/* Letter Body Paragraphs (Reduced size, normal weight, comfortable reading) */}
            <div className="space-y-4 sm:space-y-5 text-pink-950 font-poppins text-sm sm:text-base leading-relaxed sm:leading-loose font-normal">
              {letter.paragraphs.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  className="first-letter:text-2xl first-letter:font-script first-letter:text-pink-600 first-letter:mr-0.5"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Letter Closing & Signature */}
            <div className="mt-10 pt-6 border-t border-pink-200/70 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="font-poppins text-xs text-pink-700 font-medium block">
                  {letter.date}
                </span>
                <span className="font-poppins text-[10.5px] text-pink-600/70 block mt-0.5 font-normal">
                  Celebrating 365 Days of True Friendship & Love 🌸
                </span>
              </div>

              <div className="text-right sm:text-right">
                <span className="font-handwriting text-lg text-pink-700 font-normal block">
                  {letter.closing}
                </span>
                <span className="font-script text-2xl sm:text-3xl text-pink-800 font-normal block mt-0.5">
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
            className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-10 text-center max-w-md mx-auto border border-pink-200 shadow-lg"
          >
            <div className="w-14 h-14 rounded-full wax-seal mx-auto flex items-center justify-center mb-4 shadow-md border-2 border-white">
              <Heart className="w-6 h-6 text-white fill-current" />
            </div>
            <h3 className="font-poppins font-medium text-xl text-pink-950 mb-1.5">The Letter is Folded</h3>
            <p className="font-poppins text-pink-700/75 text-xs mb-5 font-normal">
              Keep this safe in your heart, or click below to unfold and read again.
            </p>
            <button
              onClick={() => setIsUnfolded(true)}
              className="px-5 py-2 rounded-full bg-gradient-to-r from-pink-600 to-rose-600 text-white font-poppins text-xs uppercase tracking-wider font-medium shadow-md cursor-pointer"
            >
              Unfold & Read Again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
