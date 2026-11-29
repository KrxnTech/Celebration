import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, RefreshCw, CheckCircle2, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BouquetStudioProps {
  herName: string;
  myName: string;
}

type RoseColor = 'red' | 'pink' | 'white';
type BouquetSize = 7 | 12 | 24;
type WrappingStyle = 'kraft' | 'rose-gold' | 'burgundy' | 'ivory';
type RibbonStyle = 'gold' | 'ruby' | 'blush' | 'silk-white';

export const BouquetStudio: React.FC<BouquetStudioProps> = ({ herName, myName }) => {
  // Studio selections
  const [size, setSize] = useState<BouquetSize>(12);
  const [roseMix, setRoseMix] = useState<{ red: number; pink: number; white: number }>({
    red: 6,
    pink: 4,
    white: 2,
  });
  const [wrapping, setWrapping] = useState<WrappingStyle>('burgundy');
  const [ribbon, setRibbon] = useState<RibbonStyle>('gold');
  const [noteMessage, setNoteMessage] = useState<string>(
    "If I could send you flowers every day, I would. Until I can hand them to you myself, here's a little bouquet made with love."
  );
  const [isAssembled, setIsAssembled] = useState<boolean>(false);
  const [isAssembling, setIsAssembling] = useState<boolean>(false);

  // Helper to adjust color distribution
  const handleColorChange = (color: RoseColor, delta: number) => {
    const current = roseMix[color];
    const newCount = Math.max(0, current + delta);
    const otherColors = (['red', 'pink', 'white'] as RoseColor[]).filter((c) => c !== color);
    
    const diff = newCount - current;
    // Adjust from one of the other colors if possible
    if (diff > 0) {
      const donor = otherColors.find((c) => roseMix[c] >= diff) || otherColors[0];
      if (roseMix[donor] >= diff) {
        setRoseMix({
          ...roseMix,
          [color]: newCount,
          [donor]: roseMix[donor] - diff,
        });
      }
    } else if (diff < 0) {
      // Return count to first donor
      const recipient = otherColors[0];
      setRoseMix({
        ...roseMix,
        [color]: newCount,
        [recipient]: roseMix[recipient] - diff,
      });
    }
  };

  const handleSizeChange = (newSize: BouquetSize) => {
    setSize(newSize);
    if (newSize === 7) {
      setRoseMix({ red: 4, pink: 2, white: 1 });
    } else if (newSize === 12) {
      setRoseMix({ red: 6, pink: 4, white: 2 });
    } else {
      setRoseMix({ red: 14, pink: 6, white: 4 });
    }
  };

  const handleAssemble = () => {
    setIsAssembling(true);
    setTimeout(() => {
      setIsAssembling(false);
      setIsAssembled(true);
      try {
        confetti({
          particleCount: 70,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#e11d48', '#fb7185', '#ffffff', '#d4aa5c'],
        });
      } catch (e) {
        // Safe fallback
      }
    }, 1200);
  };

  const handleReset = () => {
    setIsAssembled(false);
  };

  // Color mappings
  const wrapStyles: Record<WrappingStyle, { name: string; bg: string; border: string }> = {
    kraft: { name: 'Vintage Kraft Paper', bg: 'bg-[#d2b48c]', border: 'border-[#b59870]' },
    'rose-gold': { name: 'Rose Gold Shimmer', bg: 'bg-[#d89797]', border: 'border-[#f2a8a8]' },
    burgundy: { name: 'Burgundy Velvet', bg: 'bg-[#4a0e17]', border: 'border-[#881337]' },
    ivory: { name: 'Warm Ivory Lace', bg: 'bg-[#faf3e7]', border: 'border-[#dfc5a0]' },
  };

  const ribbonStyles: Record<RibbonStyle, { name: string; color: string }> = {
    gold: { name: 'Champagne Gold Satin', color: '#d4aa5c' },
    ruby: { name: 'Ruby Red Velvet', color: '#be123c' },
    blush: { name: 'Blush Pink Silk', color: '#fda4af' },
    'silk-white': { name: 'Pure White Silk', color: '#ffffff' },
  };

  return (
    <section id="rose-bouquet" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-rose-950/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-champagne-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-950/60 border border-rose-800/40 text-rose-300 text-xs tracking-widest uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5 text-champagne-400" />
          <span>Our Virtual Flower Studio</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-champagne-100 font-normal tracking-tight mb-3">
          A Handpicked Bouquet For Hettu 🌹
        </h2>
        <p className="font-serif italic text-lg sm:text-xl text-rose-200/90 max-w-2xl mx-auto leading-relaxed">
          &ldquo;If I could send you flowers every day, I would. Until I can hand them to you myself, here&apos;s a little bouquet made with love.&rdquo;
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        {/* Left Column: Bouquet Visualizer */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="relative w-full max-w-md aspect-square rounded-3xl glass-card p-6 flex flex-col items-center justify-center border border-champagne-400/20 overflow-hidden shadow-2xl">
            {/* Visual background subtle aura */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

            <AnimatePresence mode="wait">
              {isAssembling ? (
                <motion.div
                  key="assembling"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  className="flex flex-col items-center justify-center text-center p-6"
                >
                  <div className="w-20 h-20 rounded-full border-4 border-rose-500/30 border-t-rose-500 animate-spin mb-4" />
                  <p className="font-script text-3xl text-champagne-200">Assembling your bouquet...</p>
                  <p className="font-sans text-xs text-rose-200/70 mt-2">
                    Wrapping with care and tying with a {ribbonStyles[ribbon].name} ribbon
                  </p>
                </motion.div>
              ) : isAssembled ? (
                <motion.div
                  key="assembled"
                  initial={{ opacity: 0, scale: 0.85, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full flex flex-col items-center justify-between py-4"
                >
                  {/* Bouquet Badge */}
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-900/40 border border-rose-700/50 text-[11px] text-champagne-200 tracking-wider font-sans uppercase">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Completed Bouquet for {herName}</span>
                  </div>

                  {/* Rendered Bouquet Composition */}
                  <div className="relative my-auto flex flex-col items-center">
                    {/* Flower heads layer */}
                    <div className="flex flex-wrap justify-center items-center gap-1.5 max-w-[260px] relative z-20">
                      {Array.from({ length: roseMix.red }).map((_, i) => (
                        <motion.span
                          key={`red-${i}`}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: i * 0.04 }}
                          className="text-4xl drop-shadow-md select-none hover:scale-125 transition-transform"
                          title="Red Rose - Deep Love"
                        >
                          🌹
                        </motion.span>
                      ))}
                      {Array.from({ length: roseMix.pink }).map((_, i) => (
                        <motion.span
                          key={`pink-${i}`}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.15 + i * 0.04 }}
                          className="text-4xl drop-shadow-md select-none hover:scale-125 transition-transform"
                          title="Pink Rose - Gratitude & Sweetness"
                        >
                          🌸
                        </motion.span>
                      ))}
                      {Array.from({ length: roseMix.white }).map((_, i) => (
                        <motion.span
                          key={`white-${i}`}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.3 + i * 0.04 }}
                          className="text-4xl drop-shadow-md select-none hover:scale-125 transition-transform"
                          title="White Rose - Purity & Eternal Promise"
                        >
                          🤍
                        </motion.span>
                      ))}
                    </div>

                    {/* Bouquet Wrapping Cone */}
                    <div
                      className={`w-40 h-28 -mt-3 rounded-b-3xl ${wrapStyles[wrapping].bg} ${wrapStyles[wrapping].border} border-2 shadow-xl flex items-center justify-center relative z-10`}
                    >
                      {/* Ribbon bow */}
                      <div
                        className="w-12 h-6 rounded-full border-2 flex items-center justify-center shadow-lg -mt-8"
                        style={{ backgroundColor: ribbonStyles[ribbon].color, borderColor: '#fff' }}
                      >
                        <Heart className="w-3.5 h-3.5 text-rose-900 fill-current" />
                      </div>
                    </div>
                  </div>

                  {/* Attached Note Card */}
                  <div className="paper-texture w-full rounded-xl p-3 border border-[#dfc5a0] text-burgundy-950 shadow-md">
                    <p className="font-handwriting text-base sm:text-lg leading-tight line-clamp-2">
                      &ldquo;{noteMessage}&rdquo;
                    </p>
                    <div className="flex justify-between items-center mt-1 text-[11px] font-sans text-burgundy-800/80">
                      <span>To: {herName}</span>
                      <span>From: {myName} ❤️</span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* Unassembled Preview / Studio Canvas */
                <motion.div
                  key="preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full h-full flex flex-col items-center justify-center text-center p-4"
                >
                  <div className="w-24 h-24 rounded-full bg-rose-950/40 border border-rose-800/50 flex items-center justify-center mb-4">
                    <Gift className="w-12 h-12 text-champagne-300 animate-pulse-subtle" />
                  </div>
                  <h4 className="font-serif text-2xl text-champagne-100 font-medium">
                    Customize Her Bouquet
                  </h4>
                  <p className="font-sans text-xs text-rose-200/70 mt-1 max-w-xs">
                    Choose the roses, wrap, ribbon, and card note on the right, then assemble to reveal.
                  </p>

                  <div className="flex items-center gap-2 mt-4 px-3 py-1 rounded-full bg-rose-900/30 text-rose-300 text-xs">
                    <span>{size} Total Roses Selected</span>
                    <span>•</span>
                    <span>{wrapStyles[wrapping].name}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action button beneath visualizer */}
          <div className="mt-6 flex items-center gap-3">
            {isAssembled ? (
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-full glass-card hover:border-champagne-400 text-champagne-200 text-xs font-sans font-medium flex items-center gap-2 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Customize Another Bouquet</span>
              </button>
            ) : (
              <button
                onClick={handleAssemble}
                disabled={isAssembling}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-rose-700 via-rose-600 to-rose-800 text-white font-serif text-base tracking-wide shadow-[0_10px_25px_rgba(225,29,72,0.4)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5"
              >
                <Sparkles className="w-4 h-4 text-champagne-300" />
                <span>Assemble My Bouquet 🌹</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Customization Controls */}
        <div className="lg:col-span-6 space-y-6">
          {/* Step 1: Bouquet Size */}
          <div className="glass-card rounded-2xl p-5 border border-champagne-400/20">
            <label className="text-xs font-sans tracking-widest uppercase text-champagne-400 font-semibold block mb-3">
              1. Choose Bouquet Size
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { count: 7, label: 'Sweet 7', desc: 'A gentle gesture' },
                { count: 12, label: 'Classic 12', desc: 'True romance' },
                { count: 24, label: 'Grand 24', desc: 'Devoted love' },
              ].map((item) => (
                <button
                  key={item.count}
                  onClick={() => handleSizeChange(item.count as BouquetSize)}
                  className={`p-3 rounded-xl text-center border transition-all ${
                    size === item.count
                      ? 'border-rose-500 bg-rose-950/60 shadow-lg text-white'
                      : 'border-white/10 bg-black/20 text-rose-200/70 hover:border-white/20'
                  }`}
                >
                  <p className="font-serif text-lg font-bold text-champagne-200">{item.label}</p>
                  <p className="text-[10px] font-sans mt-0.5 opacity-80">{item.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Rose Color Mix */}
          <div className="glass-card rounded-2xl p-5 border border-champagne-400/20">
            <div className="flex justify-between items-center mb-3">
              <label className="text-xs font-sans tracking-widest uppercase text-champagne-400 font-semibold">
                2. Rose Arrangement Mix
              </label>
              <span className="text-[11px] font-sans text-rose-300/80">Total: {size} Roses</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {/* Red Roses */}
              <div className="p-3 rounded-xl bg-black/30 border border-white/10 flex flex-col items-center">
                <span className="text-2xl mb-1">🌹</span>
                <span className="text-xs font-sans text-rose-200 font-medium">Red Roses</span>
                <span className="text-[10px] text-rose-300/60">Passionate</span>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => handleColorChange('red', -1)}
                    disabled={roseMix.red <= 0}
                    className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 text-xs disabled:opacity-30"
                  >
                    -
                  </button>
                  <span className="font-serif font-bold text-champagne-300 text-sm">
                    {roseMix.red}
                  </span>
                  <button
                    onClick={() => handleColorChange('red', 1)}
                    className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 text-xs"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Pink Roses */}
              <div className="p-3 rounded-xl bg-black/30 border border-white/10 flex flex-col items-center">
                <span className="text-2xl mb-1">🌸</span>
                <span className="text-xs font-sans text-rose-200 font-medium">Pink Roses</span>
                <span className="text-[10px] text-rose-300/60">Sweet &amp; Gentle</span>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => handleColorChange('pink', -1)}
                    disabled={roseMix.pink <= 0}
                    className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 text-xs disabled:opacity-30"
                  >
                    -
                  </button>
                  <span className="font-serif font-bold text-champagne-300 text-sm">
                    {roseMix.pink}
                  </span>
                  <button
                    onClick={() => handleColorChange('pink', 1)}
                    className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 text-xs"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* White Roses */}
              <div className="p-3 rounded-xl bg-black/30 border border-white/10 flex flex-col items-center">
                <span className="text-2xl mb-1">🤍</span>
                <span className="text-xs font-sans text-rose-200 font-medium">White Roses</span>
                <span className="text-[10px] text-rose-300/60">Pure Promise</span>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => handleColorChange('white', -1)}
                    disabled={roseMix.white <= 0}
                    className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 text-xs disabled:opacity-30"
                  >
                    -
                  </button>
                  <span className="font-serif font-bold text-champagne-300 text-sm">
                    {roseMix.white}
                  </span>
                  <button
                    onClick={() => handleColorChange('white', 1)}
                    className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 text-xs"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3: Wrapping Paper & Ribbon */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Wrapping Paper */}
            <div className="glass-card rounded-2xl p-4 border border-champagne-400/20">
              <label className="text-[11px] font-sans tracking-widest uppercase text-champagne-400 font-semibold block mb-2.5">
                3. Wrapping Paper
              </label>
              <div className="space-y-1.5">
                {(Object.keys(wrapStyles) as WrappingStyle[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => setWrapping(key)}
                    className={`w-full px-3 py-2 rounded-lg text-left text-xs font-sans flex items-center justify-between border transition-all ${
                      wrapping === key
                        ? 'border-rose-500 bg-rose-950/50 text-white'
                        : 'border-white/5 bg-black/20 text-rose-200/70 hover:border-white/15'
                    }`}
                  >
                    <span>{wrapStyles[key].name}</span>
                    <span className={`w-3.5 h-3.5 rounded-full ${wrapStyles[key].bg} border border-white/20`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Ribbon Style */}
            <div className="glass-card rounded-2xl p-4 border border-champagne-400/20">
              <label className="text-[11px] font-sans tracking-widest uppercase text-champagne-400 font-semibold block mb-2.5">
                4. Silk Ribbon
              </label>
              <div className="space-y-1.5">
                {(Object.keys(ribbonStyles) as RibbonStyle[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => setRibbon(key)}
                    className={`w-full px-3 py-2 rounded-lg text-left text-xs font-sans flex items-center justify-between border transition-all ${
                      ribbon === key
                        ? 'border-rose-500 bg-rose-950/50 text-white'
                        : 'border-white/5 bg-black/20 text-rose-200/70 hover:border-white/15'
                    }`}
                  >
                    <span>{ribbonStyles[key].name}</span>
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white/30"
                      style={{ backgroundColor: ribbonStyles[key].color }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Step 4: Handwritten Card Message */}
          <div className="glass-card rounded-2xl p-5 border border-champagne-400/20">
            <label className="text-xs font-sans tracking-widest uppercase text-champagne-400 font-semibold block mb-2">
              5. Personal Handwritten Card
            </label>
            <textarea
              id="bouquet-note"
              name="bouquet-note"
              aria-label="Personal handwritten card note"
              value={noteMessage}
              onChange={(e) => setNoteMessage(e.target.value)}
              rows={2}
              className="w-full bg-black/40 border border-white/15 rounded-xl p-3 text-sm font-handwriting text-champagne-200 focus:outline-none focus:border-rose-500 transition-colors resize-none"
              placeholder="Write a message to attach with the bouquet..."
            />
            <p className="text-[10px] font-sans text-rose-300/60 mt-1 italic">
              Attached to the bouquet as an authentic handwritten note.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
