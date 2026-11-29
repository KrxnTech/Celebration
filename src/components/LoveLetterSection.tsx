import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Feather, Volume2, VolumeX, Check, Copy } from 'lucide-react';
import { LoveLetterData } from '../types';
import { romanticAudio } from '../utils/audioHelper';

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
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [hasCopied, setHasCopied] = useState(false);

  const toggleMusic = () => {
    const playing = romanticAudio.toggle();
    setIsPlayingMusic(playing);
  };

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
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-950/20 rounded-full blur-[140px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-12 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-900/30 border border-rose-700/40 text-rose-300 text-xs tracking-widest uppercase mb-3">
          <Feather className="w-3.5 h-3.5 text-champagne-400" />
          <span>The Emotional Heart of Our Story</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-champagne-100 font-normal tracking-tight mb-3">
          Our Anniversary Love Letter
        </h2>
        <p className="font-sans text-rose-200/70 text-sm sm:text-base max-w-md mx-auto">
          Every word written from deep inside my heart, celebrating 365 days of you and me.
        </p>

        {/* Action Toolbar */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            onClick={() => setIsUnfolded(!isUnfolded)}
            className="px-4 py-2 rounded-full glass-card text-champagne-200 hover:text-white text-xs font-sans tracking-wide border border-champagne-400/30 hover:border-champagne-400 transition-all flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-champagne-400" />
            <span>{isUnfolded ? 'Fold Letter' : 'Unfold Letter'}</span>
          </button>

          <button
            onClick={toggleMusic}
            className={`px-4 py-2 rounded-full glass-card text-xs font-sans tracking-wide border transition-all flex items-center gap-2 ${
              isPlayingMusic
                ? 'border-rose-500 text-rose-300 bg-rose-950/40'
                : 'border-champagne-400/30 text-champagne-200 hover:text-white'
            }`}
          >
            {isPlayingMusic ? <Volume2 className="w-3.5 h-3.5 text-rose-400 animate-pulse" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{isPlayingMusic ? 'Music Playing' : 'Play With Music'}</span>
          </button>

          <button
            onClick={copyLetterText}
            className="px-4 py-2 rounded-full glass-card text-champagne-200 hover:text-white text-xs font-sans tracking-wide border border-champagne-400/30 hover:border-champagne-400 transition-all flex items-center gap-2"
          >
            {hasCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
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
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative paper-texture rounded-2xl p-8 sm:p-12 md:p-16 text-burgundy-950 shadow-[0_30px_70px_rgba(0,0,0,0.6)] border-2 border-[#dfc5a0] overflow-hidden"
          >
            {/* Vintage Postmark Stamp */}
            <div className="absolute top-6 right-6 sm:top-10 sm:right-10 flex flex-col items-center pointer-events-none select-none opacity-80 rotate-6">
              <div className="w-20 h-20 rounded-full border-2 border-dashed border-rose-800/60 flex flex-col items-center justify-center p-1 text-rose-900">
                <span className="text-[8px] tracking-widest font-sans font-bold uppercase">Air Mail</span>
                <span className="text-[10px] font-serif font-bold">29.11.2026</span>
                <span className="text-[7px] tracking-tighter uppercase font-sans">Ahmedabad • To Hettu</span>
                <Heart className="w-3 h-3 text-rose-700 fill-current mt-0.5" />
              </div>
            </div>

            {/* Pressed Rose decoration in corner */}
            <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 opacity-70 pointer-events-none select-none text-right">
              <span className="text-3xl sm:text-4xl">🥀</span>
              <p className="text-[9px] font-serif italic text-burgundy-800/60 mt-1">
                Pressed with eternal love
              </p>
            </div>

            {/* Wax Seal Stamp Impression */}
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-burgundy-900/15">
              <div className="w-12 h-12 rounded-full wax-seal flex items-center justify-center text-champagne-200 shadow-md">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <div>
                <span className="font-sans text-[10px] uppercase tracking-widest text-burgundy-800 font-semibold block">
                  Original Handwritten Letter
                </span>
                <span className="font-serif italic text-sm text-burgundy-900">
                  {letter.date} • Milestone: 365 Days of Us
                </span>
              </div>
            </div>

            {/* Salutation */}
            <div className="mb-6">
              <p className="font-script text-3xl sm:text-4xl text-rose-900 font-bold tracking-wide">
                {letter.salutation}
              </p>
              <h3 className="font-serif text-xl sm:text-2xl text-burgundy-950 font-semibold mt-2 tracking-tight">
                {letter.heading}
              </h3>
            </div>

            {/* Letter Body Paragraphs */}
            <div className="space-y-6 font-serif text-base sm:text-lg text-burgundy-950/90 leading-relaxed sm:leading-loose">
              {letter.paragraphs.map((para, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Signature Block */}
            <div className="mt-12 pt-8 border-t border-burgundy-900/15 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
              <div>
                <p className="font-serif italic text-burgundy-800 text-sm">
                  With every beat of my heart,
                </p>
                <p className="font-script text-3xl sm:text-4xl text-rose-900 font-bold mt-1">
                  {letter.closing}
                </p>
                <p className="font-script text-4xl sm:text-5xl text-rose-950 font-bold mt-1 tracking-wide">
                  {letter.sender}
                </p>
              </div>

              <div className="text-left sm:text-right font-sans text-xs text-burgundy-800/70">
                <p className="font-semibold text-rose-900">Hettu &amp; Krishuuu</p>
                <p>29 Nov 2025 &rarr; 29 Nov 2026</p>
                <p className="italic">Ahmedabad &bull; Across Every Mile</p>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Folded Envelope State */
          <motion.div
            key="folded-letter"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full max-w-md mx-auto p-8 rounded-2xl glass-card text-center border border-champagne-400/30 flex flex-col items-center justify-center cursor-pointer hover:border-champagne-400/60 transition-all"
            onClick={() => setIsUnfolded(true)}
          >
            <div className="w-16 h-16 rounded-full wax-seal flex items-center justify-center text-champagne-200 mb-4 shadow-xl">
              <Heart className="w-8 h-8 fill-current animate-heartbeat" />
            </div>
            <h4 className="font-script text-3xl text-champagne-200 font-bold">
              The Letter is Safely Folded
            </h4>
            <p className="font-serif italic text-sm text-rose-200/80 mt-1 max-w-xs">
              Click to unfold and read Krishuuu&apos;s full heart again.
            </p>
            <button
              onClick={() => setIsUnfolded(true)}
              className="mt-5 px-6 py-2 rounded-full bg-rose-700 hover:bg-rose-800 text-white text-xs font-sans font-medium tracking-wide shadow-md transition-colors"
            >
              Unfold Letter &rarr;
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
