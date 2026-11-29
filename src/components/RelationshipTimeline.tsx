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
        return <Sparkles className="w-5 h-5 text-pink-500" />;
      case 'message-circle':
        return <MessageCircle className="w-5 h-5 text-pink-500" />;
      case 'heart':
        return <Heart className="w-5 h-5 text-pink-500 fill-current" />;
      case 'star':
        return <Star className="w-5 h-5 text-pink-500 fill-pink-500/30" />;
      case 'gift':
        return <Gift className="w-5 h-5 text-pink-500" />;
      case 'infinity':
        return <InfinityIcon className="w-5 h-5 text-pink-500" />;
      case 'calendar':
        return <Calendar className="w-5 h-5 text-pink-500" />;
      default:
        return <Heart className="w-5 h-5 text-pink-500 fill-current" />;
    }
  };

  return (
    <section id="our-timeline" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-pink-200/35 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-pink-300 text-pink-700 text-xs font-poppins font-semibold tracking-wider uppercase mb-3 shadow-sm">
          <Clock className="w-3.5 h-3.5 text-pink-500" />
          <span>Our Journey Through Time</span>
        </div>
        <h2 className="font-poppins font-bold text-3xl sm:text-4xl md:text-5xl text-[#4a044e] tracking-tight mb-3">
          Our Relationship Timeline ⏳
        </h2>
        <p className="font-poppins italic text-lg sm:text-xl text-pink-800/80 max-w-2xl mx-auto font-medium">
          From two strangers on a professional network to two hearts beating across every mile.
        </p>
      </div>

      {/* Vertical Animated Timeline */}
      <div className="relative z-10">
        {/* Central Vertical Spine Line */}
        <div className="absolute left-6 md:left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-gradient-to-b from-pink-300 via-rose-400 to-pink-300" />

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
                {/* Node Icon on Center Spine */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-2 transition-transform hover:scale-110 ${
                      item.isMilestone
                        ? 'bg-gradient-to-tr from-pink-600 to-rose-600 border-white text-white'
                        : 'bg-white border-pink-300'
                    }`}
                  >
                    {getIcon(item.iconName)}
                  </div>
                </div>

                {/* Content Card (Left or Right on desktop, always right of line on mobile) */}
                <div
                  className={`w-full md:w-1/2 pl-16 md:pl-0 ${
                    isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'
                  }`}
                >
                  <div
                    className={`bg-white/95 backdrop-blur-md rounded-2xl p-6 sm:p-7 border-2 shadow-xl shadow-pink-100/50 transition-all hover:scale-[1.02] ${
                      item.isMilestone
                        ? 'border-pink-400 shadow-[0_15px_35px_rgba(244,114,182,0.3)]'
                        : 'border-pink-200'
                    }`}
                  >
                    {/* Date Badge */}
                    <div
                      className={`flex items-center gap-2 mb-2 ${
                        isEven ? 'md:justify-end' : 'md:justify-start'
                      } justify-start`}
                    >
                      <span className="font-poppins text-xs font-bold text-pink-600 uppercase tracking-wider">
                        {item.date}
                      </span>
                      {item.isPlaceholder && (
                        <span className="text-[10px] font-poppins text-pink-500/80 italic font-semibold">
                          (Special memory)
                        </span>
                      )}
                    </div>

                    <h3 className="font-poppins font-bold text-xl text-[#4a044e] mb-2">
                      {item.title}
                    </h3>

                    <p className="font-poppins text-sm sm:text-base text-pink-950/90 leading-relaxed font-normal">
                      {item.description}
                    </p>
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
