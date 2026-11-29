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
    <section id="our-journal" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-200/30 rounded-full blur-[140px] pointer-events-none" />

      {/* Header (No quotes, lighter weight, reduced size) */}
      <div className="text-center mb-10 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-pink-200 text-pink-700 text-[11px] font-poppins font-medium tracking-wide uppercase mb-2.5 shadow-sm">
          <BookOpen className="w-3 h-3 text-pink-500" />
          <span>Our Little Digital Scrapbook</span>
        </div>
        <h2 className="font-poppins font-semibold text-2xl sm:text-3xl md:text-4xl text-[#4a044e] tracking-tight mb-2">
          Our Little Journal 📖
        </h2>
        <p className="font-poppins text-xs sm:text-sm text-pink-800/80 max-w-xl mx-auto font-normal leading-relaxed">
          Every little moment became a memory. And every memory became a part of us.
        </p>
      </div>

      {/* Ribbon Bookmark Quick Selector */}
      <div className="relative z-10 flex items-center justify-center gap-1 flex-wrap mb-6 max-w-2xl mx-auto px-2">
        {entries.map((entry, idx) => (
          <button
            key={entry.id}
            onClick={() => setCurrentPage(idx)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-poppins font-medium transition-all flex items-center gap-1 cursor-pointer shadow-sm ${
              currentPage === idx
                ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-md scale-105 border border-white'
                : 'bg-white hover:bg-pink-50 text-pink-800 border border-pink-200'
            }`}
          >
            <Bookmark className={`w-2.5 h-2.5 ${currentPage === idx ? 'text-white' : 'text-pink-400'}`} />
            <span>#{idx + 1}</span>
            {entry.isDatePending && <span className="text-[8px] text-pink-400">★</span>}
          </button>
        ))}
      </div>

      {/* The Scrapbook Journal Book View */}
      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="relative paper-texture rounded-2xl p-6 sm:p-8 border-2 border-pink-200 shadow-xl text-pink-950 overflow-hidden">
          {/* Scrapbook washi tape in top corners */}
          <div className="absolute -top-3 left-8 w-20 h-6 bg-pink-300/40 backdrop-blur-sm -rotate-3 border-x border-dashed border-pink-400/40 shadow-sm pointer-events-none" />
          <div className="absolute -top-3 right-8 w-20 h-6 bg-rose-200/40 backdrop-blur-sm rotate-2 border-x border-dashed border-rose-300/40 shadow-sm pointer-events-none" />

          {/* Pressed Flower in corner */}
          <div className="absolute bottom-5 right-5 select-none opacity-75 pointer-events-none text-right">
            <span className="text-3xl">{flowerEmojis[currentEntry.pressedFlower]}</span>
            <p className="text-[8.5px] font-poppins text-pink-700 font-medium">pressed memory</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentEntry.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-4"
            >
              {/* Entry Header */}
              <div className="border-b border-pink-200/70 pb-3">
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <span className="text-[10.5px] font-poppins font-medium uppercase tracking-wider text-pink-600">
                      Memory Chapter #{currentPage + 1} of {entries.length}
                    </span>
                    <h3 className="font-poppins font-medium text-lg sm:text-xl text-[#4a044e] mt-0.5">
                      {currentEntry.title}
                    </h3>
                  </div>

                  {/* Date Badge */}
                  <div className="px-3 py-1 rounded-lg bg-pink-50 border border-pink-200 text-right shrink-0">
                    <div className="flex items-center gap-1 text-[11px] font-poppins font-medium text-pink-700">
                      <Calendar className="w-3 h-3 text-pink-500" />
                      <span>{currentEntry.date}</span>
                    </div>
                    {currentEntry.isDatePending && (
                      <span className="text-[8.5px] font-poppins text-pink-500/80 block italic">
                        Editable memory
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Memory Story Content (Reduced size, normal weight) */}
              <div className="pr-10">
                <p className="font-poppins text-xs sm:text-sm text-pink-950/85 leading-relaxed font-normal">
                  {currentEntry.content.join(' ')}
                </p>
              </div>

              {/* Handwritten Note Sticky Box (Unquoted, normal weight) */}
              <div className="bg-[#fff0f5] rounded-xl p-3.5 sm:p-4 border-l-3 border-pink-400 shadow-sm relative rotate-[-0.5deg]">
                <span className="text-[9.5px] font-poppins uppercase tracking-wider text-pink-600 block mb-0.5 font-medium">
                  Personal Note from Krishuuu
                </span>
                <p className="font-handwriting text-xl sm:text-2xl text-pink-800 leading-snug font-normal">
                  {currentEntry.notes || currentEntry.quote}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls inside journal */}
          <div className="mt-6 pt-4 border-t border-pink-200/70 flex items-center justify-between">
            <button
              onClick={handlePrev}
              disabled={currentPage === 0}
              className={`px-3 py-1.5 rounded-lg text-xs font-poppins font-medium uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer ${
                currentPage === 0
                  ? 'opacity-30 cursor-not-allowed text-pink-400'
                  : 'bg-white hover:bg-pink-50 text-pink-800 shadow-sm border border-pink-200'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            <span className="font-poppins text-xs text-pink-600 font-medium">
              {currentPage + 1} / {entries.length}
            </span>

            <button
              onClick={handleNext}
              disabled={currentPage === entries.length - 1}
              className={`px-3 py-1.5 rounded-lg text-xs font-poppins font-medium uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer ${
                currentPage === entries.length - 1
                  ? 'opacity-30 cursor-not-allowed text-pink-400'
                  : 'bg-white hover:bg-pink-50 text-pink-800 shadow-sm border border-pink-200'
              }`}
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
