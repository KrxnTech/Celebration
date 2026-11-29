import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, Navigation, ExternalLink, Heart, Compass } from 'lucide-react';
import { RelationshipConfig } from '../types';

interface ScienceCityMapProps {
  location: RelationshipConfig['specialLocation'];
  herName: string;
}

export const ScienceCityMap: React.FC<ScienceCityMapProps> = ({ location, herName }) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [isZoomedIn, setIsZoomedIn] = useState<boolean>(true);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Clean up existing instance if any
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const [lat, lng] = location.coordinates;

    // Initialize Leaflet Map
    const map = L.map(mapContainerRef.current, {
      center: [lat, lng],
      zoom: 14,
      zoomControl: false,
      scrollWheelZoom: false,
    });

    mapInstanceRef.current = map;

    // Add romantic warm tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Custom Heart Pulsing Marker Icon
    const heartIcon = L.divIcon({
      className: 'custom-heart-pin',
      html: `
        <div style="position: relative; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center;">
          <div style="position: absolute; inset: 0; border-radius: 9999px; background-color: rgba(225, 29, 72, 0.35); animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
          <div style="width: 38px; height: 38px; border-radius: 9999px; background: linear-gradient(135deg, #be123c, #881337); border: 2px solid #d4aa5c; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 15px rgba(0,0,0,0.5); font-size: 18px;">
            ❤️
          </div>
        </div>
      `,
      iconSize: [44, 44],
      iconAnchor: [22, 22],
    });

    // Add marker with popup
    const marker = L.marker([lat, lng], { icon: heartIcon }).addTo(map);

    marker.bindPopup(`
      <div style="padding: 6px; text-align: center; font-family: 'Plus Jakarta Sans', sans-serif;">
        <h4 style="font-weight: 700; color: #d4aa5c; margin: 0 0 4px; font-size: 14px;">${location.name}</h4>
        <p style="font-size: 12px; color: #fdf4f5; margin: 0 0 6px;">${location.landmark}, ${location.city}</p>
        <span style="display: inline-block; font-size: 10px; color: #fda4af; font-style: italic;">
          "A place in my heart that will always remind me of you."
        </span>
      </div>
    `);

    // Add subtle zoom controls in top right
    L.control.zoom({ position: 'topright' }).addTo(map);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [location]);

  const handleZoomToggle = () => {
    if (!mapInstanceRef.current) return;
    const [lat, lng] = location.coordinates;
    if (isZoomedIn) {
      mapInstanceRef.current.flyTo([lat, lng], 11, { duration: 1.5 });
      setIsZoomedIn(false);
    } else {
      mapInstanceRef.current.flyTo([lat, lng], 15, { duration: 1.5 });
      setIsZoomedIn(true);
    }
  };

  const handleResetLocation = () => {
    if (!mapInstanceRef.current) return;
    const [lat, lng] = location.coordinates;
    mapInstanceRef.current.flyTo([lat, lng], 15, { duration: 1.2 });
    setIsZoomedIn(true);
  };

  return (
    <section id="our-place" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-950/20 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-14 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/60 border border-rose-800/40 text-rose-300 text-xs tracking-widest uppercase mb-3">
          <MapPin className="w-3.5 h-3.5 text-champagne-400" />
          <span>Our Sacred Landmark</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-champagne-100 font-normal tracking-tight mb-3">
          {location.name} 📍
        </h2>
        <p className="font-serif italic text-lg sm:text-xl text-rose-200/90 max-w-2xl mx-auto">
          &ldquo;{location.quote}&rdquo;
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10">
        {/* Left Column: Interactive Map */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="relative w-full h-[400px] sm:h-[450px] rounded-3xl overflow-hidden border-2 border-champagne-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.6)] romantic-map">
            <div ref={mapContainerRef} className="w-full h-full" />

            {/* Map Overlay Badge */}
            <div className="absolute top-4 left-4 z-[500] pointer-events-auto">
              <div className="px-3.5 py-1.5 rounded-full bg-burgundy-950/90 backdrop-blur-md border border-champagne-400/40 text-champagne-200 text-xs font-sans flex items-center gap-2 shadow-lg">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-current animate-heartbeat" />
                <span className="font-medium">Science City, Thaltej</span>
              </div>
            </div>

            {/* Quick Map Controls */}
            <div className="absolute bottom-4 left-4 z-[500] flex gap-2 pointer-events-auto">
              <button
                onClick={handleZoomToggle}
                className="px-3 py-1.5 rounded-xl bg-burgundy-950/90 backdrop-blur-md border border-champagne-400/30 text-champagne-100 text-xs font-sans hover:bg-rose-900 transition-colors flex items-center gap-1.5 shadow-md"
              >
                <Compass className="w-3.5 h-3.5 text-champagne-400" />
                <span>{isZoomedIn ? 'Wider View' : 'Focus In'}</span>
              </button>

              <button
                onClick={handleResetLocation}
                className="px-3 py-1.5 rounded-xl bg-burgundy-950/90 backdrop-blur-md border border-champagne-400/30 text-champagne-100 text-xs font-sans hover:bg-rose-900 transition-colors flex items-center gap-1.5 shadow-md"
              >
                <Navigation className="w-3.5 h-3.5 text-rose-400" />
                <span>Re-center</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Romantic Memory Card & Photo Placeholder */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          {/* Aesthetic Photo Placeholder Card */}
          <div className="glass-card rounded-3xl p-6 border border-champagne-400/20 shadow-xl flex flex-col">
            <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#2a0c16] via-[#1a070f] to-[#120409] border border-champagne-500/20 flex flex-col items-center justify-center p-6 text-center group">
              <div className="w-14 h-14 rounded-full bg-rose-950/70 border border-rose-700/50 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Heart className="w-7 h-7 text-champagne-300 fill-rose-600/30" />
              </div>
              <p className="font-serif italic text-base text-champagne-200">
                &ldquo;{location.subQuote}&rdquo;
              </p>
              <span className="text-[11px] font-sans text-rose-300/70 mt-2">
                {location.placeholderImageDescription}
              </span>
            </div>

            {/* Place Details */}
            <div className="mt-5 space-y-3 font-sans text-xs">
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-rose-300/70">Landmark</span>
                <span className="font-medium text-champagne-200">{location.landmark}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-rose-300/70">City &amp; State</span>
                <span className="font-medium text-champagne-200">{location.city}, {location.state}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-rose-300/70">Coordinates</span>
                <span className="font-mono text-champagne-300">23.0753° N, 72.4982° E</span>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="text-rose-300/70">Emotional Signpost</span>
                <span className="font-serif italic text-rose-300">Our Future Walk Together ❤️</span>
              </div>
            </div>

            {/* Direct Google Maps Navigation Button */}
            <a
              href={location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full py-3 rounded-full bg-gradient-to-r from-rose-800 to-rose-700 hover:from-rose-700 hover:to-rose-600 text-white font-sans text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg transition-all"
            >
              <span>View On Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Emotional Quote Capsule */}
          <div className="paper-texture rounded-2xl p-5 border border-[#dfc5a0] text-burgundy-950 shadow-md">
            <p className="font-handwriting text-lg sm:text-xl text-burgundy-950 leading-relaxed">
              &ldquo;One day soon, {herName}, we won&apos;t just be looking at this map. We will be walking these exact pathways, hand in hand, laughing together.&rdquo;
            </p>
            <p className="text-right font-script text-2xl text-rose-900 font-bold mt-1">
              — Your Krishuuu
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
