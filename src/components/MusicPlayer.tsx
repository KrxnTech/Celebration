import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Music, Volume2, VolumeX, Disc3, Heart, Sparkles } from 'lucide-react';
import { RelationshipConfig } from '../types';
import { romanticAudio } from '../utils/audioHelper';

interface MusicPlayerProps {
  song: RelationshipConfig['song'];
  herName: string;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ song, herName }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.7);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) return 0;
          return prev + 0.5;
        });
      }, 500);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlayback = () => {
    const nextState = romanticAudio.toggle(song.audioSrc);
    setIsPlaying(nextState);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (val === 0) {
      setIsMuted(true);
    } else {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  // Convert progress (0-100) to minutes:seconds
  const currentSeconds = Math.floor((progress / 100) * 294); // 4m 54s total song length
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <section id="our-song" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-rose-950/20 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-14 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-950/60 border border-rose-800/40 text-rose-300 text-xs tracking-widest uppercase mb-3">
          <Music className="w-3.5 h-3.5 text-champagne-400" />
          <span>Our Soundtrack</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-champagne-100 font-normal tracking-tight mb-3">
          Our Favourite Song 🎵
        </h2>
        <p className="font-serif italic text-lg sm:text-xl text-rose-200/90 max-w-2xl mx-auto">
          &ldquo;{song.quote}&rdquo;
        </p>
      </div>

      {/* Main Music Player Card */}
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-champagne-400/25 shadow-[0_25px_60px_rgba(0,0,0,0.6)] relative z-10 max-w-3xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left: Spinning Vinyl Record & Tonearm */}
          <div className="md:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56">
              {/* Outer Vinyl Disc */}
              <motion.div
                animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                transition={
                  isPlaying
                    ? { repeat: Infinity, duration: 6, ease: 'linear' }
                    : { duration: 0.5 }
                }
                className="w-full h-full rounded-full bg-gradient-to-tr from-neutral-950 via-neutral-900 to-neutral-950 border-4 border-neutral-800 shadow-2xl flex items-center justify-center relative overflow-hidden"
              >
                {/* Grooves */}
                <div className="absolute inset-4 rounded-full border border-neutral-700/30" />
                <div className="absolute inset-8 rounded-full border border-neutral-700/25" />
                <div className="absolute inset-12 rounded-full border border-neutral-700/20" />
                <div className="absolute inset-16 rounded-full border border-neutral-700/15" />

                {/* Center Record Label */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-rose-800 to-burgundy-950 border-2 border-champagne-400/60 flex flex-col items-center justify-center text-center p-1 shadow-inner relative z-10">
                  <Heart className="w-5 h-5 text-champagne-300 fill-current mb-0.5" />
                  <span className="text-[8px] font-sans font-bold text-champagne-200 uppercase tracking-tighter">
                    Tu Thodi Der
                  </span>
                  <span className="text-[7px] font-serif text-rose-300 italic">H × K</span>
                </div>

                {/* Center Spindle Hole */}
                <div className="absolute w-4 h-4 rounded-full bg-neutral-950 border border-neutral-700 z-20" />
              </motion.div>

              {/* Stylus / Tonearm */}
              <motion.div
                animate={isPlaying ? { rotate: 25 } : { rotate: 0 }}
                transition={{ duration: 0.8 }}
                style={{ transformOrigin: 'top right' }}
                className="absolute -top-3 right-0 w-24 h-1 bg-gradient-to-r from-neutral-400 to-neutral-200 shadow-md rounded pointer-events-none hidden sm:block"
              >
                <div className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-champagne-500 border border-neutral-800" />
                <div className="absolute -bottom-2 -left-1 w-3 h-4 bg-rose-600 rounded-sm" />
              </motion.div>
            </div>

            {/* Playing Badge */}
            <div className="mt-4 flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  isPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-neutral-600'
                }`}
              />
              <span className="text-xs font-sans text-rose-200/80 uppercase tracking-widest font-medium">
                {isPlaying ? 'Now Playing Across The Miles' : 'Paused'}
              </span>
            </div>
          </div>

          {/* Right: Track Info, Progress & Controls */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-[11px] font-sans font-bold uppercase tracking-widest text-champagne-400">
                Official Anniversary Track
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-champagne-100 font-bold mt-1 tracking-tight">
                {song.title}
              </h3>
              <p className="font-sans text-sm text-rose-300/80 mt-0.5">
                {song.artist}
              </p>
            </div>

            {/* Emotional personal message */}
            <div className="paper-texture rounded-2xl p-4 border border-[#dfc5a0] text-burgundy-950 shadow-sm">
              <p className="font-handwriting text-base sm:text-lg leading-relaxed text-burgundy-950">
                &ldquo;{song.personalNote}&rdquo;
              </p>
            </div>

            {/* Scrub / Progress Bar */}
            <div className="space-y-1.5">
              <div
                className="w-full h-2 rounded-full bg-black/40 border border-white/10 overflow-hidden cursor-pointer relative"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  const newProgress = Math.min(100, Math.max(0, (clickX / rect.width) * 100));
                  setProgress(newProgress);
                }}
              >
                <motion.div
                  className="h-full bg-gradient-to-r from-rose-600 to-champagne-400 rounded-full relative"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] font-mono text-rose-300/70">
                <span>{formatTime(currentSeconds)}</span>
                <span>4:54</span>
              </div>
            </div>

            {/* Player Buttons & Volume Controls */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-4">
                {/* Main Play/Pause Button */}
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={togglePlayback}
                  className="w-14 h-14 rounded-full bg-gradient-to-r from-rose-700 via-rose-600 to-rose-800 text-white shadow-[0_8px_20px_rgba(225,29,72,0.4)] border border-champagne-400/40 flex items-center justify-center transition-all"
                  aria-label={isPlaying ? 'Pause song' : 'Play song'}
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 fill-current" />
                  ) : (
                    <Play className="w-6 h-6 fill-current ml-1" />
                  )}
                </motion.button>

                <span className="font-serif italic text-xs text-rose-200/80">
                  {isPlaying ? 'Listening together...' : 'Click play to listen'}
                </span>
              </div>

              {/* Volume Slider */}
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMute}
                  className="text-rose-300/70 hover:text-white transition-colors"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  id="player-volume"
                  name="player-volume"
                  aria-label="Volume control slider"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-20 accent-rose-600 h-1 rounded cursor-pointer bg-neutral-700"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
