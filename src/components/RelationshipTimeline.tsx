import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  MessageCircle,
  Heart,
  Star,
  Gift,
  Infinity as InfinityIcon,
  Calendar,
  Clock,
} from 'lucide-react';
import { TimelineItem } from '../types';

interface RelationshipTimelineProps {
  timeline: TimelineItem[];
  herName: string;
}

export const RelationshipTimeline: React.FC<RelationshipTimelineProps> = ({ timeline, herName }) => {
  const getIcon = (iconName: TimelineItem['iconName']) => {
    switch (iconName) {
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-champagne-300" />;
      case 'message-circle':
        return <MessageCircle className="w-5 h-5 text-champagne-300" />;
      case 'heart':
        return <Heart className="w-5 h-5 text-rose-400 fill-current" />;
      case 'star':
        return <Star className="w-5 h-5 text-champagne-300 fill-champagne-300/30" />;
      case 'gift':
        return <Gift className="w-5 h-5 text-rose-300" />;
      case 'infinity':
        return <InfinityIcon className="w-5 h-5 text-champagne-300" />;
      case 'calendar':
        return <Calendar className="w-5 h-5 text-rose-400" />;
      default:
        return <Heart className="w-5 h-5 text-rose-400 fill-current" />;
    }
  };

  return (
    <section id="our-timeline" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-rose-950/20 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-950/60 border border-rose-800/40 text-rose-300 text-xs tracking-widest uppercase mb-3">
          <Clock className="w-3.5 h-3.5 text-champagne-400" />
          <span>Our Journey Through Time</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-champagne-100 font-normal tracking-tight mb-3">
          Our Relationship Timeline ⏳
        </h2>
        <p className="font-serif italic text-lg sm:text-xl text-rose-200/90 max-w-2xl mx-auto">
          From two strangers on a professional network to two hearts beating across every mile.
        </p>
      </div>

      {/* Vertical Animated Timeline */}
      <div className="relative z-10">
        {/* Central Vertical Spine Line */}
        <div className="absolute left-6 md:left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-gradient-to-b from-rose-500/20 via-champagne-400/50 to-rose-500/20" />

        <div className="space-y-12">
          {timeline.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={`relative flex items-center ${
                  isEven ? 'md:flex-row-reverse' : 'md:flex-row'
                } flex-row`}
              >
                {/* Node Center Marker */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#18060f] border-2 border-champagne-400/80 shadow-[0_0_20px_rgba(212,170,92,0.4)] flex items-center justify-center z-20">
                  {getIcon(item.iconName)}
                </div>

                {/* Timeline Card Content */}
                <div
                  className={`ml-16 md:ml-0 md:w-1/2 ${
                    isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'
                  } w-full`}
                >
                  <div
                    className={`glass-card p-6 rounded-2xl border transition-all hover:border-champagne-400/50 shadow-xl ${
                      item.isMilestone
                        ? 'border-champagne-400/40 bg-gradient-to-br from-rose-950/40 via-black/40 to-black/60'
                        : 'border-white/10'
                    }`}
                  >
                    {/* Tag & Date */}
                    <div
                      className={`flex items-center gap-2 mb-2 flex-wrap ${
                        isEven ? 'md:justify-end' : 'md:justify-start'
                      }`}
                    >
                      {item.tag && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-sans font-semibold uppercase tracking-wider bg-rose-900/50 text-champagne-300 border border-rose-700/40">
                          {item.tag}
                        </span>
                      )}
                      <span
                        className={`text-xs font-sans font-bold ${
                          item.isPlaceholder ? 'text-champagne-300 italic' : 'text-rose-300'
                        }`}
                      >
                        {item.date}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="font-serif text-xl sm:text-2xl text-champagne-100 font-bold tracking-tight">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p className="font-script text-xl text-rose-300 font-semibold mt-0.5">
                        {item.subtitle}
                      </p>
                    )}

                    {/* Description */}
                    <p className="font-serif text-sm sm:text-base text-rose-100/80 mt-2 leading-relaxed">
                      {item.description}
                    </p>

                    {item.isPlaceholder && (
                      <div className="mt-3 text-[10px] font-sans text-champagne-400/80 italic">
                        ★ This milestone is reserved for our special moment together.
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
