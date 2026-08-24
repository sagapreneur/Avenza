import React from 'react';
import { Property } from '../../types';
import { useApp } from '../../context/AppContext';
import { Heart, Bed, Bath, Maximize2, MapPin, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface PropertyCardProps {
  property: Property;
  onNavigate: (path: string) => void;
  variant?: 'standard' | 'featured-hero' | 'compact' | 'editorial-wide';
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onNavigate,
  variant = 'standard'
}) => {
  const { isPropertySaved, toggleSaveProperty, openScheduleModal } = useApp();
  const saved = isPropertySaved(property.id);

  const handleCardClick = () => {
    onNavigate(`/properties/${property.id}`);
  };

  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSaveProperty(property.id);
  };

  const handleScheduleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    openScheduleModal(property);
  };

  if (variant === 'featured-hero') {
    return (
      <div
        onClick={handleCardClick}
        className="group relative cursor-pointer overflow-hidden rounded-2xl bg-[#18191B] text-white border border-[#2F3136] shadow-xl flex flex-col justify-between min-h-[480px] lg:min-h-[580px]"
      >
        {/* Background Image with subtle zoom */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={property.heroImage}
            alt={property.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121315] via-[#121315]/40 to-black/20" />
        </div>

        {/* Top Badges */}
        <div className="relative z-10 p-6 flex items-start justify-between">
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-[#18191B]/80 backdrop-blur-md border border-white/20 text-[#EAE7DF] text-[11px] font-semibold tracking-widest uppercase rounded-full">
              {property.propertyType}
            </span>
            <span className="px-3 py-1 bg-[#B79D7D] text-[#18191B] text-[11px] font-bold tracking-widest uppercase rounded-full">
              {property.listingType}
            </span>
          </div>

          <button
            onClick={handleSaveClick}
            className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 ${
              saved
                ? 'bg-[#B79D7D] text-[#18191B] shadow-lg'
                : 'bg-[#18191B]/60 text-white hover:bg-white hover:text-[#18191B]'
            }`}
            aria-label={saved ? 'Remove from saved' : 'Save property'}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Bottom Details */}
        <div className="relative z-10 p-6 sm:p-8 space-y-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-[#B79D7D] tracking-wider uppercase font-medium">
              <MapPin className="w-3.5 h-3.5" />
              <span>{property.location.neighborhood}, {property.location.city}</span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#FAF9F5] font-light mt-1 tracking-tight group-hover:text-[#B79D7D] transition-colors">
              {property.name}
            </h3>
            <p className="text-xs text-[#C8C2B3] mt-1 line-clamp-2 max-w-lg leading-relaxed">
              {property.tagline}
            </p>
          </div>

          {/* Specs Bar */}
          <div className="flex flex-wrap items-center gap-6 text-xs text-[#EAE7DF] pt-2 border-t border-white/15">
            {property.bedrooms > 0 && (
              <div className="flex items-center gap-1.5">
                <Bed className="w-4 h-4 text-[#B79D7D]" />
                <span>{property.bedrooms} Beds</span>
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <Bath className="w-4 h-4 text-[#B79D7D]" />
              <span>{property.bathrooms} Baths</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Maximize2 className="w-4 h-4 text-[#B79D7D]" />
              <span>{property.areaSqFt.toLocaleString()} sq.ft.</span>
            </div>
          </div>

          {/* Price & Schedule CTA */}
          <div className="flex items-center justify-between pt-2">
            <div>
              <div className="text-[10px] text-[#9B9DA8] uppercase tracking-wider">Guide Price</div>
              <div className="font-serif text-2xl sm:text-3xl text-white font-normal">
                {property.priceDisplay}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleScheduleClick}
                className="px-4 py-2 bg-white/10 hover:bg-white text-white hover:text-[#18191B] text-xs font-semibold uppercase tracking-wider rounded-xl backdrop-blur-md border border-white/20 transition-colors"
              >
                Schedule Visit
              </button>
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white group-hover:bg-[#B79D7D] group-hover:text-[#18191B] transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Standard Card
  return (
    <div
      onClick={handleCardClick}
      className="group relative cursor-pointer bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EBE7DC]">
        <img
          src={property.heroImage}
          alt={property.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        {/* Floating Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="px-2.5 py-1 bg-[#18191B]/80 backdrop-blur-md text-[#FAF9F5] text-[10px] font-semibold tracking-wider uppercase rounded-md border border-white/15">
              {property.propertyType}
            </span>
            <span className="px-2.5 py-1 bg-[#B79D7D] text-[#18191B] text-[10px] font-bold tracking-wider uppercase rounded-md">
              {property.listingType}
            </span>
          </div>

          <button
            onClick={handleSaveClick}
            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-colors ${
              saved
                ? 'bg-[#B79D7D] text-[#18191B] shadow-md'
                : 'bg-black/40 text-white hover:bg-white hover:text-[#18191B]'
            }`}
            aria-label={saved ? 'Remove from saved' : 'Save property'}
          >
            <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Location tag on bottom of image */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-[11px] font-medium tracking-wide">
          <MapPin className="w-3 h-3 text-[#B79D7D]" />
          <span>{property.location.neighborhood}, {property.location.city}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-serif text-xl sm:text-2xl text-[#18191B] font-light tracking-tight group-hover:text-[#846847] transition-colors">
            {property.name}
          </h3>
          <p className="text-xs text-[#71737D] mt-1 line-clamp-1">
            {property.tagline}
          </p>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#E0DDD2] text-xs text-[#5B5D68]">
          <div className="flex items-center gap-1.5">
            <Bed className="w-3.5 h-3.5 text-[#846847]" />
            <span>{property.bedrooms > 0 ? `${property.bedrooms} Beds` : 'Studio'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-3.5 h-3.5 text-[#846847]" />
            <span>{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5 text-[#846847]" />
            <span>{property.areaSqFt.toLocaleString()} sq.ft.</span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="text-[10px] text-[#71737D] uppercase tracking-wider block">Price</span>
            <span className="font-serif text-xl font-normal text-[#18191B]">
              {property.priceDisplay}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleScheduleClick}
              className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 bg-[#F4F2EB] hover:bg-[#18191B] text-[#18191B] hover:text-[#FAF9F5] rounded-lg transition-colors border border-[#E0DDD2]"
            >
              Tour
            </button>
            <div className="w-7 h-7 rounded-lg bg-[#F4F2EB] flex items-center justify-center text-[#5B5D68] group-hover:text-[#18191B] group-hover:bg-[#EBE7DC] transition-colors">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
