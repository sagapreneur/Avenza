import React, { useState } from 'react';
import { Property } from '../../types';
import { MapPin, Navigation, Car, Plane, Coffee, ShieldCheck, Compass } from 'lucide-react';

interface LocationMapProps {
  location: Property['location'];
  propertyName: string;
}

export const LocationMap: React.FC<LocationMapProps> = ({ location, propertyName }) => {
  const [activePoiCategory, setActivePoiCategory] = useState<'all' | 'transit' | 'dining' | 'nature'>('all');

  const neighborhoodHighlights = [
    { name: 'Private Jet Terminal / International Airport', time: '22 mins', type: 'transit', icon: Plane },
    { name: 'Artisan Espresso & Organic Bakeries', time: '4 mins walk', type: 'dining', icon: Coffee },
    { name: 'Private Marina / Yacht Club', time: '12 mins', type: 'nature', icon: Navigation },
    { name: 'Leading International Baccalaureate Academy', time: '8 mins', type: 'transit', icon: Car },
    { name: 'Protected Botanical & Ridge Reserve', time: '6 mins walk', type: 'nature', icon: Compass }
  ];

  const filteredPois = activePoiCategory === 'all'
    ? neighborhoodHighlights
    : neighborhoodHighlights.filter(p => p.type === activePoiCategory);

  return (
    <div className="bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-semibold tracking-widest text-[#846847] uppercase">
            Geographic Context
          </span>
          <h3 className="font-serif text-2xl text-[#18191B] font-light mt-0.5">
            {location.neighborhood}, {location.city}
          </h3>
          <p className="text-xs text-[#5B5D68] mt-1">{location.fullAddress}</p>
        </div>

        {/* POI category filters */}
        <div className="flex items-center gap-1.5 bg-[#F4F2EB] p-1 rounded-xl border border-[#E0DDD2] text-xs">
          {(['all', 'transit', 'dining', 'nature'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActivePoiCategory(cat)}
              className={`px-3 py-1.5 rounded-lg font-semibold uppercase tracking-wider transition-all capitalize ${
                activePoiCategory === cat
                  ? 'bg-[#18191B] text-[#FAF9F5]'
                  : 'text-[#5B5D68] hover:text-[#18191B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Stylized Architectural Map Canvas */}
        <div className="lg:col-span-7 h-[340px] bg-[#18191B] rounded-xl relative overflow-hidden border border-[#2F3136] flex items-center justify-center p-6">
          {/* Subtle topographical and road vector grid */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(#9C7E5A 1px, transparent 1px), linear-gradient(30deg, #354A3D 1px, transparent 1px)',
              backgroundSize: '32px 32px, 64px 64px'
            }}
          />

          {/* Abstract River / Coastline ribbon */}
          <svg className="absolute inset-0 w-full h-full opacity-30 text-[#9C7E5A]" preserveAspectRatio="none">
            <path
              d="M0,180 Q140,90 280,220 T560,140 T900,260"
              fill="none"
              stroke="currentColor"
              strokeWidth="24"
              strokeLinecap="round"
            />
            <path
              d="M-50,220 Q200,340 450,180 T950,220"
              fill="none"
              stroke="#2C4334"
              strokeWidth="12"
            />
          </svg>

          {/* Compass Rose */}
          <div className="absolute top-4 right-4 text-[#B79D7D]/60 flex flex-col items-center">
            <Compass className="w-6 h-6 animate-pulse" />
            <span className="text-[9px] font-mono tracking-widest mt-0.5">N</span>
          </div>

          {/* Property Main Marker Pin */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-[#B79D7D]/30 animate-ping absolute inset-0" />
              <div className="w-12 h-12 rounded-full bg-[#18191B] border-2 border-[#B79D7D] flex items-center justify-center text-[#FAF9F5] shadow-2xl relative">
                <MapPin className="w-5 h-5 text-[#B79D7D]" />
              </div>
            </div>
            <div className="mt-2.5 px-3.5 py-1.5 bg-[#18191B]/90 backdrop-blur-md border border-[#B79D7D]/40 rounded-lg text-center shadow-xl">
              <div className="text-xs font-semibold text-[#FAF9F5]">{propertyName}</div>
              <div className="text-[10px] text-[#B79D7D]">{location.neighborhood}</div>
            </div>
          </div>

          {/* Surrounding Landmark Markers */}
          <div className="absolute bottom-6 left-8 bg-[#18191B]/80 backdrop-blur-sm border border-white/10 px-2.5 py-1 rounded text-[10px] text-[#A8ABB7] flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-[#2C4334]" />
            <span>Ridge Green Canopy</span>
          </div>

          <div className="absolute top-8 left-12 bg-[#18191B]/80 backdrop-blur-sm border border-white/10 px-2.5 py-1 rounded text-[10px] text-[#A8ABB7] flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-[#9C7E5A]" />
            <span>Boulevard Central</span>
          </div>
        </div>

        {/* POI List & Proximity */}
        <div className="lg:col-span-5 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#4B4D54] block">
            Access & Neighborhood Proximity
          </span>

          <div className="space-y-2">
            {filteredPois.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#E0DDD2] hover:border-[#B79D7D] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-[#F4F2EB] text-[#846847] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-medium text-[#18191B] truncate">{item.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-[#846847] bg-[#F4F2EB] px-2.5 py-1 rounded-md shrink-0 ml-2">
                    {item.time}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="pt-2 text-[11px] text-[#71737D] flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#846847]" />
            <span>Precise street geolocation verified by Avenza Municipal Title team.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
