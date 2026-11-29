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
        <div style="position: relative; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center;">
          <div style="position: absolute; inset: 0; border-radius: 9999px; background-color: rgba(244, 63, 94, 0.4); animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
          <div style="width: 38px; height: 38px; border-radius: 9999px; background: linear-gradient(135deg, #f43f5e, #be123c); border: 2px solid #ffffff; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 15px rgba(244, 63, 94, 0.5); font-size: 18px;">
            🌸
          </div>
        </div>
      `,
      iconSize: [44, 44],
      iconAnchor: [22, 22],
    });

    const marker = L.marker([lat, lng], { icon: heartIcon }).addTo(map);

    marker.bindPopup(`
      <div style="padding: 6px; text-align: center; font-family: 'Poppins', sans-serif;">
        <h4 style="font-weight: 700; color: #be123c; margin: 0 0 4px; font-size: 14px;">${location.name}</h4>
        <p style="font-size: 12px; color: #4a044e; margin: 0 0 6px;">${location.landmark}, ${location.city}</p>
        <span style="display: inline-block; font-size: 10px; color: #db2777; font-style: italic;">
          "A place in my heart that will always remind me of you."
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
    <section id="our-place" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-200/40 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-14 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-pink-300 text-pink-700 text-xs font-poppins font-semibold tracking-wider uppercase mb-3 shadow-sm">
          <MapPin className="w-3.5 h-3.5 text-pink-500" />
          <span>Our Sacred Landmark</span>
        </div>
        <h2 className="font-poppins font-bold text-3xl sm:text-4xl md:text-5xl text-[#4a044e] tracking-tight mb-3">
          {location.name} 📍
        </h2>
        <p className="font-poppins italic text-lg sm:text-xl text-pink-800/80 max-w-2xl mx-auto font-medium">
          &ldquo;{location.quote}&rdquo;
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10">
        {/* Left Column: Interactive Map */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="relative w-full h-[400px] sm:h-[450px] rounded-3xl overflow-hidden border-2 border-pink-200 shadow-[0_20px_50px_rgba(244,114,182,0.25)] romantic-map bg-white">
            <div ref={mapContainerRef} className="w-full h-full" />

            {/* Map Overlay Badge */}
            <div className="absolute top-4 left-4 z-[500] pointer-events-auto">
              <div className="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-pink-200 text-pink-800 text-xs font-poppins font-semibold flex items-center gap-2 shadow-md">
                <Heart className="w-3.5 h-3.5 text-pink-500 fill-current animate-heartbeat" />
                <span>Science City, Thaltej</span>
              </div>
            </div>

            {/* Quick Map Controls */}
            <div className="absolute bottom-4 left-4 z-[500] flex gap-2 pointer-events-auto">
              <button
                onClick={handleZoomToggle}
                className="px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-pink-200 text-pink-800 text-xs font-poppins font-semibold hover:bg-pink-50 transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5 text-pink-500" />
                <span>{isZoomedIn ? 'Wider View' : 'Focus In'}</span>
              </button>

              <button
                onClick={handleResetLocation}
                className="px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-pink-200 text-pink-800 text-xs font-poppins font-semibold hover:bg-pink-50 transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <Navigation className="w-3.5 h-3.5 text-pink-500" />
                <span>Re-center</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Romantic Memory Card & Photo Placeholder */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          {/* Aesthetic Photo Placeholder Card */}
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border-2 border-pink-200 shadow-xl shadow-pink-100/50 flex flex-col">
            <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#fff0f3] via-[#ffe4e9] to-[#ffd1dc] border border-pink-200 flex flex-col items-center justify-center p-6 text-center group">
              <div className="w-14 h-14 rounded-full bg-white border border-pink-300 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-md">
                <Heart className="w-7 h-7 text-pink-500 fill-pink-500/30" />
              </div>
              <span className="font-poppins text-xs uppercase tracking-wider text-pink-700 font-bold block mb-1">
                Our Future Photograph Here
              </span>
              <p className="font-poppins text-xs text-pink-800/80 max-w-xs font-medium">
                Reserved for the day we walk together through Science City, hand in hand.
              </p>
            </div>

            {/* Location Description */}
            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between text-xs font-poppins border-b border-pink-100 pb-2">
                <span className="text-pink-600 font-semibold uppercase tracking-wider">City</span>
                <span className="text-pink-950 font-bold">{location.city}, Gujarat</span>
              </div>
              <div className="flex items-center justify-between text-xs font-poppins border-b border-pink-100 pb-2">
                <span className="text-pink-600 font-semibold uppercase tracking-wider">Coordinates</span>
                <span className="text-pink-950 font-mono">23.0753° N, 72.4982° E</span>
              </div>
              <div className="flex items-center justify-between text-xs font-poppins pb-1">
                <span className="text-pink-600 font-semibold uppercase tracking-wider">Emotional Value</span>
                <span className="text-pink-600 font-bold">Unconditional 🌸</span>
              </div>
            </div>
          </div>

          {/* Action Link to Google Maps */}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${location.coordinates[0]},${location.coordinates[1]}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 hover:from-pink-700 hover:to-rose-600 text-white font-poppins text-xs font-semibold tracking-wider uppercase transition-all shadow-[0_8px_25px_rgba(244,63,94,0.35)] flex items-center justify-center gap-2"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
