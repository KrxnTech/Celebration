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

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const [lat, lng] = location.coordinates;

    const map = L.map(mapContainerRef.current, {
      center: [lat, lng],
      zoom: 14,
      zoomControl: false,
      scrollWheelZoom: false,
    });

    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    const heartIcon = L.divIcon({
      className: 'custom-heart-pin',
      html: `
        <div style="position: relative; width: 38px; height: 38px; display: flex; align-items: center; justify-content: center;">
          <div style="position: absolute; inset: 0; border-radius: 9999px; background-color: rgba(244, 63, 94, 0.35); animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
          <div style="width: 32px; height: 32px; border-radius: 9999px; background: linear-gradient(135deg, #f43f5e, #be123c); border: 2px solid #ffffff; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(244, 63, 94, 0.45); font-size: 15px;">
            🌸
          </div>
        </div>
      `,
      iconSize: [38, 38],
      iconAnchor: [19, 19],
    });

    const marker = L.marker([lat, lng], { icon: heartIcon }).addTo(map);

    marker.bindPopup(`
      <div style="padding: 4px; text-align: center; font-family: 'Poppins', sans-serif;">
        <h4 style="font-weight: 600; color: #be123c; margin: 0 0 3px; font-size: 13px;">${location.name}</h4>
        <p style="font-size: 11px; color: #4a044e; margin: 0 0 4px;">${location.landmark}, ${location.city}</p>
        <span style="display: inline-block; font-size: 9.5px; color: #db2777;">
          A place in my heart that will always remind me of you.
        </span>
      </div>
    `);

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
    <section id="our-place" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-pink-200/35 rounded-full blur-[140px] pointer-events-none" />

      {/* Header (No quotes, lighter weight, reduced size) */}
      <div className="text-center mb-10 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-pink-200 text-pink-700 text-[11px] font-poppins font-medium tracking-wide uppercase mb-2.5 shadow-sm">
          <MapPin className="w-3 h-3 text-pink-500" />
          <span>Our Sacred Landmark</span>
        </div>
        <h2 className="font-poppins font-semibold text-2xl sm:text-3xl md:text-4xl text-[#4a044e] tracking-tight mb-2">
          {location.name} 📍
        </h2>
        <p className="font-poppins text-xs sm:text-sm text-pink-800/80 max-w-xl mx-auto font-normal leading-relaxed">
          {location.quote}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch relative z-10">
        {/* Left Column: Interactive Map */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="relative w-full h-[360px] sm:h-[400px] rounded-2xl overflow-hidden border border-pink-200 shadow-lg romantic-map bg-white">
            <div ref={mapContainerRef} className="w-full h-full" />

            {/* Map Overlay Badge */}
            <div className="absolute top-3.5 left-3.5 z-[500] pointer-events-auto">
              <div className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-pink-200 text-pink-800 text-xs font-poppins font-medium flex items-center gap-1.5 shadow-sm">
                <Heart className="w-3 h-3 text-pink-500 fill-current animate-heartbeat" />
                <span>Science City, Thaltej</span>
              </div>
            </div>

            {/* Quick Map Controls */}
            <div className="absolute bottom-3.5 left-3.5 z-[500] flex gap-2 pointer-events-auto">
              <button
                onClick={handleZoomToggle}
                className="px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-md border border-pink-200 text-pink-800 text-[11px] font-poppins font-medium hover:bg-pink-50 transition-colors flex items-center gap-1 shadow-sm cursor-pointer"
              >
                <Compass className="w-3 h-3 text-pink-500" />
                <span>{isZoomedIn ? 'Wider View' : 'Focus In'}</span>
              </button>

              <button
                onClick={handleResetLocation}
                className="px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-md border border-pink-200 text-pink-800 text-[11px] font-poppins font-medium hover:bg-pink-50 transition-colors flex items-center gap-1 shadow-sm cursor-pointer"
              >
                <Navigation className="w-3 h-3 text-pink-500" />
                <span>Re-center</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Romantic Memory Card & Photo Placeholder */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          {/* Aesthetic Photo Placeholder Card */}
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-5 border border-pink-200 shadow-lg shadow-pink-100/40 flex flex-col">
            <div className="relative w-full h-40 rounded-xl overflow-hidden bg-gradient-to-br from-[#fff0f3] via-[#ffe4e9] to-[#ffd1dc] border border-pink-200 flex flex-col items-center justify-center p-4 text-center group">
              <div className="w-11 h-11 rounded-full bg-white border border-pink-200 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform shadow-sm">
                <Heart className="w-5 h-5 text-pink-500 fill-pink-500/25" />
              </div>
              <span className="font-poppins text-[11px] uppercase tracking-wider text-pink-700 font-semibold block mb-0.5">
                Our Future Photograph Here
              </span>
              <p className="font-poppins text-[11px] text-pink-800/75 max-w-xs font-normal">
                Reserved for the day we walk together through Science City, hand in hand.
              </p>
            </div>

            {/* Location Description */}
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-poppins border-b border-pink-100 pb-1.5">
                <span className="text-pink-600 font-medium uppercase tracking-wider">City</span>
                <span className="text-pink-950 font-semibold">{location.city}, Gujarat</span>
              </div>
              <div className="flex items-center justify-between text-xs font-poppins border-b border-pink-100 pb-1.5">
                <span className="text-pink-600 font-medium uppercase tracking-wider">Coordinates</span>
                <span className="text-pink-950 font-mono text-[11px]">23.0753° N, 72.4982° E</span>
              </div>
              <div className="flex items-center justify-between text-xs font-poppins pb-0.5">
                <span className="text-pink-600 font-medium uppercase tracking-wider">Emotional Value</span>
                <span className="text-pink-600 font-semibold">Unconditional 🌸</span>
              </div>
            </div>
          </div>

          {/* Action Link to Google Maps */}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${location.coordinates[0]},${location.coordinates[1]}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 hover:from-pink-700 hover:to-rose-600 text-white font-poppins text-xs font-medium tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-1.5"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
