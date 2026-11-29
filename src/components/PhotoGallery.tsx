import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight, Heart, Calendar, ZoomIn } from 'lucide-react';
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
    <section id="our-gallery" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-pink-200/30 rounded-full blur-[130px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-12 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-pink-200 text-pink-700 text-[11px] font-poppins font-medium tracking-wide uppercase mb-2.5 shadow-sm">
          <Camera className="w-3 h-3 text-pink-500" />
          <span>Our Visual Memories</span>
        </div>
        <h2 className="font-poppins font-semibold text-2xl sm:text-3xl md:text-4xl text-[#4a044e] tracking-tight mb-2">
          Our Photo Gallery 📸
        </h2>
        <p className="font-poppins text-xs sm:text-sm text-pink-800/80 max-w-xl mx-auto font-normal leading-relaxed">
          Snapshots of our journey, aesthetic placeholders for our memories, and moments waiting to be filled.
        </p>
      </div>

      {/* Polaroid Masonry Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {photos.map((photo, index) => {
          const rotations = ['-rotate-1', 'rotate-1', '-rotate-1', 'rotate-1', '-rotate-1', 'rotate-1'];
          const rotationClass = rotations[index % rotations.length];

          return (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -6, scale: 1.01 }}
              onClick={() => setActivePhotoIndex(index)}
              className={`bg-white p-3.5 pb-5 rounded-xl shadow-md border border-pink-200 transition-all cursor-pointer group ${rotationClass} hover:rotate-0 hover:z-20`}
            >
              {/* Photo Image Frame */}
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-pink-50 border border-pink-100">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pink-900/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-2.5">
                  <span className="text-[10px] font-poppins text-white font-normal flex items-center gap-1">
                    <ZoomIn className="w-3 h-3 text-pink-200" />
                    <span>View Photo</span>
                  </span>
                  <Heart className="w-3.5 h-3.5 text-pink-300 fill-current" />
                </div>
              </div>

              {/* Polaroid Caption (Normal weight, clean) */}
              <div className="mt-3 px-1 text-center">
                <p className="font-handwriting text-xl text-pink-700 font-normal leading-tight">
                  {photo.caption}
                </p>
                <div className="flex items-center justify-between text-[10px] font-poppins text-pink-600/75 mt-1.5 pt-1.5 border-t border-pink-100">
                  <span className="font-medium">{photo.title}</span>
                  <span className="font-normal">{photo.date}</span>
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
            className="fixed inset-0 z-50 bg-[#fff5f7]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 select-none"
          >
            {/* Close Button */}
            <button
              onClick={() => setActivePhotoIndex(null)}
              className="absolute top-5 right-5 p-2.5 rounded-full bg-white text-pink-800 hover:text-pink-600 border border-pink-200 shadow-sm transition-colors z-50 cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Prev Arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white text-pink-800 hover:text-pink-600 border border-pink-200 shadow-sm transition-colors z-50 cursor-pointer"
              aria-label="Previous Photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Right Next Arrow */}
            <button
              onClick={handleNext}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white text-pink-800 hover:text-pink-600 border border-pink-200 shadow-sm transition-colors z-50 cursor-pointer"
              aria-label="Next Photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Lightbox Content Container */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full bg-white rounded-2xl p-5 sm:p-7 border border-pink-200 shadow-xl text-pink-950 flex flex-col max-h-[85vh] overflow-y-auto"
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-xl overflow-hidden bg-pink-50 mb-4 border border-pink-100 shadow-sm">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <div className="flex flex-wrap justify-between items-start gap-2 border-b border-pink-100 pb-2.5 mb-2.5">
                  <div>
                    <span className="text-[9.5px] font-poppins uppercase tracking-wider text-pink-600 font-medium">
                      Memory Snapshot #{activePhotoIndex! + 1}
                    </span>
                    <h3 className="font-poppins font-medium text-xl text-[#4a044e]">
                      {activePhoto.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-poppins text-pink-700 font-medium bg-pink-50 px-2.5 py-1 rounded-lg border border-pink-100">
                    <Calendar className="w-3 h-3 text-pink-500" />
                    <span>{activePhoto.date}</span>
                  </div>
                </div>

                {/* Unquoted caption with normal font weight */}
                <p className="font-handwriting text-2xl text-pink-700 font-normal leading-snug">
                  {activePhoto.caption}
                </p>

                <p className="font-poppins text-xs text-pink-950/75 mt-1.5 font-normal">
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
