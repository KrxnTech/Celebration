import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Music, Heart } from 'lucide-react';
import { romanticAudio } from '../utils/audioHelper';

export const FloatingMusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(romanticAudio.isPlaying());

  useEffect(() => {
    const unsubscribe = romanticAudio.subscribe((playing) => {
      setIsPlaying(playing);
    });
    return unsubscribe;
  }, []);

  const handleToggle = () => {
    romanticAudio.toggle();
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 select-none">
      <div className="bg-white/95 backdrop-blur-md rounded-full pl-3.5 pr-2 py-2 border border-pink-200/90 shadow-[0_8px_25px_rgba(244,114,182,0.3)] flex items-center gap-2.5 text-xs font-poppins transition-all hover:shadow-lg">
        {/* Animated equalizer waves when playing */}
        {isPlaying ? (
          <div className="flex items-center gap-0.5 h-3.5 px-0.5">
            <span className="w-1 bg-pink-500 rounded-full h-3 animate-pulse" />
            <span className="w-1 bg-rose-500 rounded-full h-4 animate-bounce" />
            <span className="w-1 bg-pink-400 rounded-full h-2 animate-pulse" />
          </div>
        ) : (
          <VolumeX className="w-4 h-4 text-pink-400 shrink-0" />
        )}

        {/* Status text */}
        <div className="flex flex-col leading-tight pr-1">
          <span className="text-[11px] font-medium text-pink-950 flex items-center gap-1">
            <span>Arijit Singh</span>
            {isPlaying && <span className="text-[9px] text-pink-500 font-normal">• 8% Vol</span>}
          </span>
          <span className="text-[9.5px] text-pink-600/75 font-normal">
            {isPlaying ? 'Romantic background' : 'Music paused'}
          </span>
        </div>

        {/* Instant Turn Off / On Button */}
        <button
          onClick={handleToggle}
          className={`px-3 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-wide transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
            isPlaying
              ? 'bg-pink-100 hover:bg-pink-200 text-pink-800 border border-pink-200'
              : 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-sm'
          }`}
          title={isPlaying ? 'Click to turn off music' : 'Click to play music'}
          aria-label={isPlaying ? 'Turn off music' : 'Play music'}
        >
          {isPlaying ? (
            <>
              <VolumeX className="w-3.5 h-3.5" />
              <span>Turn Off</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5" />
              <span>Play</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
