import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight, Heart, Calendar, ZoomIn, MapPin } from 'lucide-react';
import { GalleryPhoto } from '../types';

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
  herName: string;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({ photos, herName }) => {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const activePhoto = activePhotoIndex !== null ? photos[activePhotoIndex] : null;

  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex - 1 + photos.length) % photos.length);
    }
  };

  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex + 1) % photos.length);
    }
  };

  // Keyboard navigation (Arrow keys and Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex === null) return;
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') setActivePhotoIndex(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex, photos.length]);

  return (
    <section id="our-gallery" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-pink-200/30 rounded-full blur-[130px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-12 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-pink-200 text-pink-700 text-[11px] font-poppins font-medium tracking-wide uppercase mb-2.5 shadow-sm">
          <Camera className="w-3 h-3 text-pink-500" />
          <span>Our Visual Memories • {photos.length} Cherished Moments</span>
        </div>
        <h2 className="font-poppins font-semibold text-2xl sm:text-3xl md:text-4xl text-[#4a044e] tracking-tight mb-2">
          Our Photo Gallery 📸
        </h2>
        <p className="font-poppins text-xs sm:text-sm text-pink-800/80 max-w-xl mx-auto font-normal leading-relaxed">
          Snapshots of our journey, real memories, and moments that make our story so special.
        </p>
      </div>

      {/* Clean Grid (Zero rotation, zero overlapping, ample spacing) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 relative z-10">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.05 }}
            whileHover={{ y: -4 }}
            onClick={() => setActivePhotoIndex(index)}
            className="bg-white p-3.5 pb-4 rounded-2xl shadow-sm hover:shadow-md border border-pink-200/80 hover:border-pink-300 transition-all cursor-pointer group flex flex-col justify-between"
          >
            {/* Photo Container: object-contain with fixed height ensures NO PHOTO IS CUT */}
            <div className="relative w-full h-64 sm:h-72 rounded-xl overflow-hidden bg-[#fff5f7] border border-pink-100 flex items-center justify-center p-2">
              <img
                src={photo.image}
                alt={photo.title}
                className="max-h-full max-w-full w-auto h-auto object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pink-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-2.5 rounded-xl pointer-events-none">
                <span className="text-[10px] font-poppins text-white font-medium flex items-center gap-1">
                  <ZoomIn className="w-3.5 h-3.5 text-pink-200" />
                  <span>Click to expand</span>
                </span>
                <Heart className="w-3.5 h-3.5 text-pink-300 fill-current" />
              </div>
            </div>

            {/* Photo Details (Clean, unquoted, clearly visible) */}
            <div className="mt-3 px-1">
              <div className="flex items-center justify-between text-[10.5px] font-poppins text-pink-600 mb-1">
                <span className="font-semibold uppercase tracking-wider">{photo.title}</span>
                <span className="font-normal text-pink-700/75">{photo.date}</span>
              </div>
              <p className="font-handwriting text-xl text-pink-700 font-normal leading-tight">
                {photo.caption}
              </p>
              {photo.location && (
                <div className="flex items-center gap-1 text-[10px] font-poppins text-pink-600/70 mt-1.5 pt-1.5 border-t border-pink-100">
                  <MapPin className="w-3 h-3 text-pink-400" />
                  <span>{photo.location}</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal (Fully Uncropped / No Cutting) */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhotoIndex(null)}
            className="fixed inset-0 z-50 bg-[#fff5f7]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 select-none"
          >
            {/* Close Button */}
            <button
              onClick={() => setActivePhotoIndex(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 rounded-full bg-white text-pink-800 hover:text-pink-600 border border-pink-200 shadow-md transition-colors z-50 cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Prev Arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-white text-pink-800 hover:text-pink-600 border border-pink-200 shadow-md transition-colors z-50 cursor-pointer"
              aria-label="Previous Photo"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Right Next Arrow */}
            <button
              onClick={handleNext}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-white text-pink-800 hover:text-pink-600 border border-pink-200 shadow-md transition-colors z-50 cursor-pointer"
              aria-label="Next Photo"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Lightbox Content Container */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full bg-white rounded-2xl p-4 sm:p-6 border border-pink-200 shadow-2xl text-pink-950 flex flex-col max-h-[90vh] overflow-y-auto"
            >
              {/* Full Uncropped Photo Display */}
              <div className="relative w-full max-h-[68vh] rounded-xl overflow-hidden bg-[#fff8fa] mb-3 border border-pink-100 flex items-center justify-center p-1.5 sm:p-2">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="max-h-[64vh] max-w-full w-auto h-auto object-contain rounded-lg"
                />
              </div>

              <div>
                <div className="flex flex-wrap justify-between items-start gap-2 border-b border-pink-100 pb-2 mb-2">
                  <div>
                    <span className="text-[9.5px] font-poppins uppercase tracking-wider text-pink-600 font-medium">
                      Moment #{activePhotoIndex! + 1} of {photos.length}
                    </span>
                    <h3 className="font-poppins font-medium text-lg sm:text-xl text-[#4a044e]">
                      {activePhoto.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-poppins text-pink-700 font-medium bg-pink-50 px-2.5 py-1 rounded-lg border border-pink-100">
                    <Calendar className="w-3 h-3 text-pink-500" />
                    <span>{activePhoto.date}</span>
                  </div>
                </div>

                {/* Unquoted caption */}
                <p className="font-handwriting text-2xl text-pink-700 font-normal leading-snug">
                  {activePhoto.caption}
                </p>

                {activePhoto.location && (
                  <p className="font-poppins text-xs text-pink-950/75 mt-1 font-normal flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-pink-500" />
                    <span>{activePhoto.location}</span>
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
