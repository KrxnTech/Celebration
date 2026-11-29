import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight, Bookmark, Sparkles, Heart, Calendar } from 'lucide-react';
import { JournalEntry } from '../types';

interface MemoryJournalProps {
  entries: JournalEntry[];
  herName: string;
}

export const MemoryJournal: React.FC<MemoryJournalProps> = ({ entries, herName }) => {
  const [currentPage, setCurrentPage] = useState<number>(0);

  const currentEntry = entries[currentPage];

  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < entries.length - 1) setCurrentPage(currentPage + 1);
  };

  const flowerEmojis: Record<JournalEntry['pressedFlower'], string> = {
    'red-rose': '🥀',
    'pink-rose': '🌸',
    'white-rose': '🤍',
    'golden-rose': '✨',
  };

  return (
    <section id="our-journal" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-950/20 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-12 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-950/60 border border-rose-800/40 text-rose-300 text-xs tracking-widest uppercase mb-3">
          <BookOpen className="w-3.5 h-3.5 text-champagne-400" />
          <span>Our Little Digital Scrapbook</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-champagne-100 font-normal tracking-tight mb-3">
          Our Little Journal 📖
        </h2>
        <p className="font-serif italic text-lg sm:text-xl text-rose-200/90 max-w-2xl mx-auto">
          &ldquo;Every little moment became a memory. And every memory became a part of us.&rdquo;
        </p>
      </div>

      {/* Ribbon Bookmark Quick Selector */}
      <div className="relative z-10 flex items-center justify-center gap-1.5 flex-wrap mb-8 max-w-3xl mx-auto px-2">
        {entries.map((entry, idx) => (
          <button
            key={entry.id}
            onClick={() => setCurrentPage(idx)}
            className={`px-3 py-1 rounded-full text-xs font-sans transition-all flex items-center gap-1 ${
              currentPage === idx
                ? 'bg-rose-700 text-white shadow-lg scale-105 border border-champagne-400/40'
                : 'glass-card text-rose-200/70 hover:text-white hover:border-champagne-400/30'
            }`}
          >
            <Bookmark className={`w-3 h-3 ${currentPage === idx ? 'text-champagne-300' : 'opacity-40'}`} />
            <span>#{idx + 1}</span>
            {entry.isDatePending && <span className="text-[9px] text-champagne-300 opacity-80">★</span>}
          </button>
        ))}
      </div>

      {/* The Scrapbook Journal Book View */}
      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Book spine & binder shadow */}
        <div className="relative paper-texture rounded-3xl p-6 sm:p-10 border-4 border-[#dfc5a0] shadow-[0_25px_60px_rgba(0,0,0,0.7)] text-burgundy-950 overflow-hidden">
          {/* Scrapbook washi tape in top corners */}
          <div className="absolute -top-3 left-10 w-24 h-7 bg-rose-900/40 backdrop-blur-sm -rotate-3 border-x-2 border-dashed border-rose-950/40 shadow-sm pointer-events-none" />
          <div className="absolute -top-3 right-10 w-24 h-7 bg-champagne-600/30 backdrop-blur-sm rotate-2 border-x-2 border-dashed border-champagne-800/40 shadow-sm pointer-events-none" />

          {/* Pressed Flower in corner */}
          <div className="absolute bottom-6 right-6 select-none opacity-80 pointer-events-none text-right">
            <span className="text-4xl">{flowerEmojis[currentEntry.pressedFlower]}</span>
            <p className="text-[9px] font-serif italic text-burgundy-800/60">pressed memory</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentEntry.id}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="flex flex-col justify-between min-h-[460px]"
            >
              <div>
                {/* Journal Entry Meta Bar */}
                <div className="flex flex-wrap items-center justify-between border-b border-burgundy-900/20 pb-3 mb-6 gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-sans font-bold text-xs uppercase tracking-widest text-rose-800 bg-rose-100/70 px-2.5 py-0.5 rounded-full">
                      Chapter {currentEntry.id} of {entries.length}
                    </span>
                    {currentEntry.location && (
                      <span className="font-serif italic text-xs text-burgundy-800/70">
                        • {currentEntry.location}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 font-sans text-xs">
                    <Calendar className="w-3.5 h-3.5 text-rose-800" />
                    <span
                      className={`font-semibold ${
                        currentEntry.isDatePending
                          ? 'text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200'
                          : 'text-burgundy-950'
                      }`}
                    >
                      {currentEntry.date}
                    </span>
                  </div>
                </div>

                {/* Entry Title */}
                <h3 className="font-serif text-2xl sm:text-3xl text-burgundy-950 font-bold tracking-tight mb-2">
                  {currentEntry.title}
                </h3>

                {/* Romantic Sub-quote */}
                {currentEntry.quote && (
                  <p className="font-script text-2xl text-rose-900 font-semibold mb-6">
                    &ldquo;{currentEntry.quote}&rdquo;
                  </p>
                )}

                {/* Polaroid Frame & Content Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start my-4">
                  {/* Polaroid Photo Placeholder */}
                  <div className="sm:col-span-5 flex flex-col items-center">
                    <div className="bg-white p-3 pb-6 rounded-lg shadow-md border border-neutral-200 -rotate-2 hover:rotate-0 transition-transform w-full max-w-[220px]">
                      <div className="w-full aspect-[4/3] rounded bg-gradient-to-br from-rose-50 to-champagne-100 flex flex-col items-center justify-center p-3 text-center border border-dashed border-rose-300/60">
                        <Heart className="w-8 h-8 text-rose-400 fill-rose-200 mb-1" />
                        <span className="text-[10px] font-sans text-burgundy-900/80 font-medium leading-tight">
                          {currentEntry.imagePlaceholderText}
                        </span>
                      </div>
                      <p className="text-center font-handwriting text-sm text-burgundy-900 mt-2">
                        {currentEntry.title}
                      </p>
                    </div>
                  </div>

                  {/* Written Narrative */}
                  <div className="sm:col-span-7 space-y-3 font-serif text-sm sm:text-base text-burgundy-950/90 leading-relaxed">
                    {currentEntry.content.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                {/* Handwritten Note Strip */}
                {currentEntry.notes && (
                  <div className="mt-6 pt-4 border-t border-burgundy-900/15 flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-rose-800 shrink-0 mt-0.5" />
                    <p className="font-handwriting text-lg text-rose-900 leading-snug">
                      Note from Krishuuu: {currentEntry.notes}
                    </p>
                  </div>
                )}
              </div>

              {/* Page Turning Controls */}
              <div className="flex items-center justify-between pt-6 border-t border-burgundy-900/15 mt-6 font-sans text-xs">
                <button
                  onClick={handlePrev}
                  disabled={currentPage === 0}
                  className="px-4 py-2 rounded-full bg-burgundy-950/10 hover:bg-burgundy-950/20 disabled:opacity-30 disabled:pointer-events-none transition-colors flex items-center gap-1.5 font-medium"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous Page</span>
                </button>

                <span className="text-burgundy-800/70 font-mono">
                  {currentPage + 1} / {entries.length}
                </span>

                <button
                  onClick={handleNext}
                  disabled={currentPage === entries.length - 1}
                  className="px-4 py-2 rounded-full bg-rose-800 text-white hover:bg-rose-900 disabled:opacity-30 disabled:pointer-events-none transition-colors flex items-center gap-1.5 font-medium shadow-sm"
                >
                  <span>Next Page</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
