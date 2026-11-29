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
        return <Sparkles className="w-4 h-4 text-pink-500" />;
      case 'message-circle':
        return <MessageCircle className="w-4 h-4 text-pink-500" />;
      case 'heart':
        return <Heart className="w-4 h-4 text-pink-500 fill-current" />;
      case 'star':
        return <Star className="w-4 h-4 text-pink-500 fill-pink-500/30" />;
      case 'gift':
        return <Gift className="w-4 h-4 text-pink-500" />;
      case 'infinity':
        return <InfinityIcon className="w-4 h-4 text-pink-500" />;
      case 'calendar':
        return <Calendar className="w-4 h-4 text-pink-500" />;
      default:
        return <Heart className="w-4 h-4 text-pink-500 fill-current" />;
    }
  };

  return (
    <section id="our-timeline" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[450px] h-[450px] bg-pink-200/30 rounded-full blur-[130px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-12 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-pink-200 text-pink-700 text-[11px] font-poppins font-medium tracking-wide uppercase mb-2.5 shadow-sm">
          <Clock className="w-3 h-3 text-pink-500" />
          <span>Our Journey Through Time</span>
        </div>
        <h2 className="font-poppins font-semibold text-2xl sm:text-3xl md:text-4xl text-[#4a044e] tracking-tight mb-2">
          Our Relationship Timeline ⏳
        </h2>
        <p className="font-poppins text-xs sm:text-sm text-pink-800/80 max-w-xl mx-auto font-normal leading-relaxed">
          From two strangers on a professional network to two hearts beating across every mile.
        </p>
      </div>

      {/* Vertical Animated Timeline */}
      <div className="relative z-10">
        {/* Central Vertical Spine Line */}
        <div className="absolute left-5 md:left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-gradient-to-b from-pink-300 via-rose-300 to-pink-300" />

        <div className="space-y-8">
          {timeline.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className={`relative flex items-center ${
                  isEven ? 'md:flex-row-reverse' : 'md:flex-row'
                } flex-row`}
              >
                {/* Node Icon on Center Spine */}
                <div className="absolute left-5 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md border transition-transform hover:scale-105 ${
                      item.isMilestone
                        ? 'bg-gradient-to-tr from-pink-600 to-rose-600 border-white text-white'
                        : 'bg-white border-pink-200'
                    }`}
                  >
                    {getIcon(item.iconName)}
                  </div>
                </div>

                {/* Content Card (Reduced sizes, lighter weights) */}
                <div
                  className={`w-full md:w-1/2 pl-14 md:pl-0 ${
                    isEven ? 'md:pr-10 md:text-right' : 'md:pl-10 md:text-left'
                  }`}
                >
                  <div
                    className={`bg-white/95 backdrop-blur-md rounded-xl p-5 border shadow-md transition-all hover:scale-[1.01] ${
                      item.isMilestone
                        ? 'border-pink-300 shadow-[0_10px_25px_rgba(244,114,182,0.2)]'
                        : 'border-pink-100'
                    }`}
                  >
                    {/* Date Badge */}
                    <div
                      className={`flex items-center gap-1.5 mb-1.5 ${
                        isEven ? 'md:justify-end' : 'md:justify-start'
                      } justify-start`}
                    >
                      <span className="font-poppins text-[10.5px] font-semibold text-pink-600 uppercase tracking-wider">
                        {item.date}
                      </span>
                      {item.isPlaceholder && (
                        <span className="text-[9px] font-poppins text-pink-500/80 italic font-medium">
                          (Special memory)
                        </span>
                      )}
                    </div>

                    <h3 className="font-poppins font-medium text-base sm:text-lg text-[#4a044e] mb-1.5">
                      {item.title}
                    </h3>

                    <p className="font-poppins text-xs sm:text-sm text-pink-950/80 leading-relaxed font-normal">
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
