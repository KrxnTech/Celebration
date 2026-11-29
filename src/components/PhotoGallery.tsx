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
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-pink-200/35 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-pink-300 text-pink-700 text-xs font-poppins font-semibold tracking-wider uppercase mb-3 shadow-sm">
          <Camera className="w-3.5 h-3.5 text-pink-500" />
          <span>Our Visual Memories</span>
        </div>
        <h2 className="font-poppins font-bold text-3xl sm:text-4xl md:text-5xl text-[#4a044e] tracking-tight mb-3">
          Our Photo Gallery 📸
        </h2>
        <p className="font-poppins italic text-lg sm:text-xl text-pink-800/80 max-w-2xl mx-auto font-medium">
          Snapshots of our journey, aesthetic placeholders for our memories, and moments waiting to be filled.
        </p>
      </div>

      {/* Polaroid Masonry Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {photos.map((photo, index) => {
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
              className={`bg-white p-4 pb-6 rounded-2xl shadow-[0_15px_35px_rgba(244,114,182,0.22)] border-2 border-pink-200 transition-all cursor-pointer group ${rotationClass} hover:rotate-0 hover:z-20`}
            >
              {/* Photo Image Frame */}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-pink-100 border border-pink-200">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pink-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3">
                  <span className="text-[11px] font-poppins text-white font-medium flex items-center gap-1">
                    <ZoomIn className="w-3.5 h-3.5 text-pink-200" />
                    <span>View Photo</span>
                  </span>
                  <Heart className="w-4 h-4 text-pink-400 fill-current" />
                </div>
              </div>

              {/* Polaroid Handwritten Caption */}
              <div className="mt-4 px-1 text-center">
                <p className="font-handwriting text-2xl text-pink-700 font-bold leading-tight">
                  {photo.caption}
                </p>
                <div className="flex items-center justify-between text-[11px] font-poppins text-pink-600/75 mt-2 pt-2 border-t border-pink-100">
                  <span className="font-semibold">{photo.title}</span>
                  <span className="italic">{photo.date}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhotoIndex(null)}
            className="fixed inset-0 z-50 bg-[#fff5f7]/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 select-none"
          >
            {/* Close Button */}
            <button
              onClick={() => setActivePhotoIndex(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white text-pink-800 hover:text-pink-600 border border-pink-300 shadow-md transition-colors z-50 cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Prev Arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white text-pink-800 hover:text-pink-600 border border-pink-300 shadow-md transition-colors z-50 cursor-pointer"
              aria-label="Previous Photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Right Next Arrow */}
            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white text-pink-800 hover:text-pink-600 border border-pink-300 shadow-md transition-colors z-50 cursor-pointer"
              aria-label="Next Photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Lightbox Content Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full bg-white rounded-3xl p-6 sm:p-8 border-2 border-pink-200 shadow-2xl text-pink-950 flex flex-col max-h-[90vh] overflow-y-auto"
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden bg-pink-50 mb-5 border border-pink-200 shadow-md">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <div className="flex flex-wrap justify-between items-start gap-2 border-b border-pink-200/80 pb-3 mb-3">
                  <div>
                    <span className="text-[10px] font-poppins uppercase tracking-widest text-pink-600 font-bold">
                      Memory Snapshot #{activePhotoIndex! + 1}
                    </span>
                    <h3 className="font-poppins font-bold text-2xl text-[#4a044e]">
                      {activePhoto.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-poppins text-pink-700 font-semibold bg-pink-50 px-3 py-1.5 rounded-xl border border-pink-200">
                    <Calendar className="w-3.5 h-3.5 text-pink-500" />
                    <span>{activePhoto.date}</span>
                  </div>
                </div>

                <p className="font-handwriting text-3xl text-pink-700 leading-snug">
                  &ldquo;{activePhoto.caption}&rdquo;
                </p>

                <p className="font-poppins text-sm text-pink-950/80 mt-2 font-medium">
                  {activePhoto.location || 'Science City & Special Moments'}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
