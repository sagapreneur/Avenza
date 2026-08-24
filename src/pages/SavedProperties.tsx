import React from 'react';
import { useApp } from '../context/AppContext';
import { PropertyCard } from '../components/property/PropertyCard';
import { Heart, Search, ArrowRight, Trash2 } from 'lucide-react';

interface SavedPropertiesProps {
  onNavigate: (path: string) => void;
}

export const SavedProperties: React.FC<SavedPropertiesProps> = ({ onNavigate }) => {
  const { properties, savedPropertyIds, toggleSaveProperty } = useApp();

  const savedPropertiesList = properties.filter(p => savedPropertyIds.includes(p.id));

  const totalValuation = savedPropertiesList.reduce((acc, curr) => acc + (curr.price || 0), 0);

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E0DDD2]">
        <div>
          <span className="text-xs font-semibold tracking-widest text-[#846847] uppercase">
            Client Shortlist
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#18191B] font-light mt-1">
            Saved Residences
          </h1>
          <p className="text-sm text-[#5B5D68] mt-2">
            Your private bookmarked portfolio stored across sessions.
          </p>
        </div>

        {savedPropertiesList.length > 0 && (
          <div className="text-left sm:text-right">
            <span className="text-[10px] text-[#71737D] uppercase tracking-wider block">Shortlist Value</span>
            <span className="font-serif text-2xl text-[#18191B] font-light">
              ₹{(totalValuation / 10000000).toFixed(1)} Cr ({savedPropertiesList.length} items)
            </span>
          </div>
        )}
      </div>

      {savedPropertiesList.length > 0 ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {savedPropertiesList.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onNavigate={onNavigate}
                variant="standard"
              />
            ))}
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="bg-[#FAF9F5] border border-[#E0DDD2] rounded-3xl p-12 sm:p-20 text-center space-y-4 max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-[#F4F2EB] border border-[#E0DDD2] text-[#846847] flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#18191B] font-light">
            Your shortlist is currently empty
          </h3>
          <p className="text-xs sm:text-sm text-[#5B5D68] leading-relaxed">
            Click the heart icon on any residence to bookmark it for private review or comparison.
          </p>
          <div className="pt-4">
            <button
              onClick={() => onNavigate('/properties')}
              className="px-8 py-3 bg-[#18191B] text-[#FAF9F5] text-xs font-semibold uppercase tracking-widest rounded-xl hover:bg-[#2C2D30] transition-colors inline-flex items-center gap-2"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Explore Available Residences</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
