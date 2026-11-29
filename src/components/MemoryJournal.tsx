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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-200/35 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-12 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-pink-300 text-pink-700 text-xs font-poppins font-semibold tracking-wider uppercase mb-3 shadow-sm">
          <BookOpen className="w-3.5 h-3.5 text-pink-500" />
          <span>Our Little Digital Scrapbook</span>
        </div>
        <h2 className="font-poppins font-bold text-3xl sm:text-4xl md:text-5xl text-[#4a044e] tracking-tight mb-3">
          Our Little Journal 📖
        </h2>
        <p className="font-poppins italic text-lg sm:text-xl text-pink-800/80 max-w-2xl mx-auto font-medium">
          &ldquo;Every little moment became a memory. And every memory became a part of us.&rdquo;
        </p>
      </div>

      {/* Ribbon Bookmark Quick Selector */}
      <div className="relative z-10 flex items-center justify-center gap-1.5 flex-wrap mb-8 max-w-3xl mx-auto px-2">
        {entries.map((entry, idx) => (
          <button
            key={entry.id}
            onClick={() => setCurrentPage(idx)}
            className={`px-3 py-1.5 rounded-full text-xs font-poppins font-semibold transition-all flex items-center gap-1 cursor-pointer shadow-sm ${
              currentPage === idx
                ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-md scale-105 border border-white'
                : 'bg-white hover:bg-pink-50 text-pink-800 border border-pink-200'
            }`}
          >
            <Bookmark className={`w-3 h-3 ${currentPage === idx ? 'text-white' : 'text-pink-400'}`} />
            <span>#{idx + 1}</span>
            {entry.isDatePending && <span className="text-[9px] text-pink-400">★</span>}
          </button>
        ))}
      </div>

      {/* The Scrapbook Journal Book View */}
      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="relative paper-texture rounded-3xl p-6 sm:p-10 border-4 border-pink-200 shadow-2xl text-pink-950 overflow-hidden">
          {/* Scrapbook washi tape in top corners */}
          <div className="absolute -top-3 left-10 w-24 h-7 bg-pink-300/50 backdrop-blur-sm -rotate-3 border-x-2 border-dashed border-pink-400/50 shadow-sm pointer-events-none" />
          <div className="absolute -top-3 right-10 w-24 h-7 bg-rose-200/50 backdrop-blur-sm rotate-2 border-x-2 border-dashed border-rose-300/50 shadow-sm pointer-events-none" />

          {/* Pressed Flower in corner */}
          <div className="absolute bottom-6 right-6 select-none opacity-80 pointer-events-none text-right">
            <span className="text-4xl">{flowerEmojis[currentEntry.pressedFlower]}</span>
            <p className="text-[9px] font-poppins italic text-pink-700 font-semibold">pressed memory</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentEntry.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {/* Entry Header */}
              <div className="border-b border-pink-200/80 pb-4">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="text-xs font-poppins font-bold uppercase tracking-widest text-pink-600">
                      Memory Chapter #{currentPage + 1} of {entries.length}
                    </span>
                    <h3 className="font-poppins font-bold text-2xl sm:text-3xl text-[#4a044e] mt-1">
                      {currentEntry.title}
                    </h3>
                  </div>

                  {/* Date Badge */}
                  <div className="px-3.5 py-1.5 rounded-xl bg-pink-50 border border-pink-200 text-right shrink-0">
                    <div className="flex items-center gap-1.5 text-xs font-poppins font-bold text-pink-700">
                      <Calendar className="w-3.5 h-3.5 text-pink-500" />
                      <span>{currentEntry.date}</span>
                    </div>
                    {currentEntry.isDatePending && (
                      <span className="text-[9px] font-poppins text-pink-500/80 block italic">
                        Editable memory
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Memory Story Content */}
              <div className="pr-12">
                <p className="font-poppins text-base sm:text-lg text-pink-950/90 leading-relaxed font-normal">
                  {currentEntry.content.join(' ')}
                </p>
              </div>

              {/* Handwritten Note Sticky Box */}
              <div className="bg-[#fff0f5] rounded-2xl p-4 sm:p-5 border-l-4 border-pink-500 shadow-sm relative rotate-[-0.5deg]">
                <span className="text-[10px] font-poppins uppercase tracking-wider text-pink-600 block mb-1 font-bold">
                  Personal Note from Krishuuu:
                </span>
                <p className="font-handwriting text-2xl sm:text-3xl text-pink-800 leading-snug">
                  &ldquo;{currentEntry.notes || currentEntry.quote}&rdquo;
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls inside journal */}
          <div className="mt-8 pt-6 border-t border-pink-200/80 flex items-center justify-between">
            <button
              onClick={handlePrev}
              disabled={currentPage === 0}
              className={`px-4 py-2 rounded-xl text-xs font-poppins font-semibold uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer ${
                currentPage === 0
                  ? 'opacity-30 cursor-not-allowed text-pink-400'
                  : 'bg-white hover:bg-pink-50 text-pink-800 shadow-sm border border-pink-200'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Page</span>
            </button>

            <span className="font-poppins text-xs text-pink-600 font-bold">
              {currentPage + 1} / {entries.length}
            </span>

            <button
              onClick={handleNext}
              disabled={currentPage === entries.length - 1}
              className={`px-4 py-2 rounded-xl text-xs font-poppins font-semibold uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer ${
                currentPage === entries.length - 1
                  ? 'opacity-30 cursor-not-allowed text-pink-400'
                  : 'bg-white hover:bg-pink-50 text-pink-800 shadow-sm border border-pink-200'
              }`}
            >
              <span>Next Page</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
