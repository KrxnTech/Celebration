import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight, Heart, Calendar, MapPin, ZoomIn } from 'lucide-react';
import { GalleryPhoto } from '../types';

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
  herName: string;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({ photos, herName }) => {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const activePhoto = activePhotoIndex !== null ? photos[activePhotoIndex] : null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex - 1 + photos.length) % photos.length);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex + 1) % photos.length);
    }
  };

  return (
    <section id="our-gallery" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-rose-950/20 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-950/60 border border-rose-800/40 text-rose-300 text-xs tracking-widest uppercase mb-3">
          <Camera className="w-3.5 h-3.5 text-champagne-400" />
          <span>Our Visual Memories</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-champagne-100 font-normal tracking-tight mb-3">
          Our Photo Gallery 📸
        </h2>
        <p className="font-serif italic text-lg sm:text-xl text-rose-200/90 max-w-2xl mx-auto">
          Snapshots of our journey, aesthetic placeholders for our memories, and moments waiting to be filled.
        </p>
      </div>

      {/* Polaroid Masonry Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {photos.map((photo, index) => {
          // slight alternating rotations for authentic scrapbook polaroid effect
          const rotations = ['-rotate-1', 'rotate-2', '-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2'];
          const rotationClass = rotations[index % rotations.length];

          return (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => setActivePhotoIndex(index)}
              className={`bg-[#fdfaf5] p-4 pb-6 rounded-xl shadow-[0_15px_35px_rgba(0,0,0,0.5)] border border-[#dfc5a0] transition-all cursor-pointer group ${rotationClass} hover:rotate-0 hover:z-20`}
            >
              {/* Photo Image Frame */}
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-neutral-900 border border-neutral-200/50">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3">
                  <span className="text-[11px] font-sans text-white/90 font-medium flex items-center gap-1">
                    <ZoomIn className="w-3.5 h-3.5 text-champagne-300" />
                    <span>View Photo</span>
                  </span>
                  <Heart className="w-4 h-4 text-rose-400 fill-current" />
                </div>
              </div>

              {/* Polaroid Handwritten Caption */}
              <div className="mt-3 text-burgundy-950">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-serif font-bold text-base text-burgundy-950">
                    {photo.title}
                  </h4>
                  <span className="font-sans text-[11px] text-rose-800 font-semibold">
                    {photo.date}
                  </span>
                </div>
                <p className="font-handwriting text-base text-burgundy-900/80 leading-snug">
                  &ldquo;{photo.caption}&rdquo;
                </p>
                {photo.location && (
                  <p className="font-sans text-[10px] text-burgundy-800/60 mt-2 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-rose-600" />
                    <span>{photo.location}</span>
                  </p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Krishuuu Note for Easy Photo Replacement */}
      <div className="mt-12 text-center text-xs font-sans text-rose-300/60 relative z-10">
        <p>
          💡 Tip for Krishuuu: You can easily drop your photos into{' '}
          <code className="text-champagne-300 bg-rose-950/60 px-2 py-0.5 rounded border border-rose-800/40">
            public/images/gallery/
          </code>{' '}
          and update <code className="text-champagne-300">src/data/relationship.ts</code> anytime!
        </p>
      </div>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhotoIndex(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 select-none"
          >
            {/* Close Button */}
            <button
              onClick={() => setActivePhotoIndex(null)}
              className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-50"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Left */}
            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 text-white flex items-center justify-center transition-colors z-50"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>

            {/* Navigation Right */}
            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 text-white flex items-center justify-center transition-colors z-50"
            >
              <ChevronRight className="w-7 h-7" />
            </button>

            {/* Lightbox Content Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full paper-texture rounded-2xl p-4 sm:p-6 text-burgundy-950 shadow-2xl border-2 border-[#dfc5a0] flex flex-col"
            >
              <div className="relative w-full max-h-[65vh] rounded-xl overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="w-full h-auto max-h-[65vh] object-contain"
                />
              </div>

              <div className="mt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h3 className="font-serif text-2xl text-burgundy-950 font-bold">
                    {activePhoto.title}
                  </h3>
                  <p className="font-handwriting text-xl text-rose-900 mt-0.5">
                    &ldquo;{activePhoto.caption}&rdquo;
                  </p>
                </div>
                <div className="flex flex-col sm:items-end text-xs font-sans text-burgundy-800">
                  <span className="font-semibold flex items-center gap-1 text-rose-800">
                    <Calendar className="w-3.5 h-3.5" />
                    {activePhoto.date}
                  </span>
                  {activePhoto.location && (
                    <span className="flex items-center gap-1 opacity-80 mt-0.5">
                      <MapPin className="w-3 h-3 text-rose-600" />
                      {activePhoto.location}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
