import React from 'react';
import { collectionsData } from '../data/collections';
import { useApp } from '../context/AppContext';
import { PropertyCard } from '../components/property/PropertyCard';
import { ArrowRight, ArrowLeft, Sparkles, Building, Compass } from 'lucide-react';

interface CollectionsProps {
  onNavigate: (path: string) => void;
}

export const Collections: React.FC<CollectionsProps> = ({ onNavigate }) => {
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="max-w-2xl">
        <span className="text-xs font-semibold tracking-widest text-[#846847] uppercase">
          Curated Thematic Portfolios
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#18191B] font-light mt-1">
          Collections
        </h1>
        <p className="text-sm text-[#5B5D68] mt-2 leading-relaxed">
          Architectural groupings tailored to distinctive sensibilities—from secluded coastal compounds to high-elevation sky penthouses.
        </p>
      </div>

      {/* Collections Grid with dynamic aspect ratios */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {collectionsData.map((col, idx) => (
          <div
            key={col.id}
            onClick={() => onNavigate(`/collections/${col.slug}`)}
            className="group cursor-pointer rounded-2xl overflow-hidden bg-[#18191B] border border-[#2F3136] shadow-md hover:shadow-2xl transition-all duration-500 relative flex flex-col justify-end min-h-[420px] p-8"
          >
            <img
              src={col.coverImage}
              alt={col.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121315] via-[#121315]/50 to-black/20" />

            <div className="relative z-10 space-y-3">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#B79D7D] block">
                {col.propertyCount} Represented Residences
              </span>

              <h2 className="font-serif text-3xl text-white font-light group-hover:text-[#B79D7D] transition-colors">
                {col.title}
              </h2>

              <p className="text-xs text-[#A8ABB7] leading-relaxed line-clamp-2 font-light">
                {col.description}
              </p>

              <div className="pt-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white group-hover:text-[#B79D7D] transition-colors">
                <span>View Collection</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

interface CollectionDetailProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const CollectionDetail: React.FC<CollectionDetailProps> = ({ slug, onNavigate }) => {
  const { properties } = useApp();
  const collection = collectionsData.find(c => c.slug === slug) || collectionsData[0];

  const matchedProperties = properties.filter(p => p.collectionIds?.includes(collection.id));

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Banner for Collection */}
      <section className="relative min-h-[50vh] flex items-end bg-[#141517] text-white pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <img
          src={collection.coverImage}
          alt={collection.title}
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121315] via-[#121315]/60 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full space-y-4">
          <button
            onClick={() => onNavigate('/collections')}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A8ABB7] hover:text-white transition-colors mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Collections</span>
          </button>

          <span className="text-xs font-semibold tracking-widest uppercase text-[#B79D7D] block">
            Curated Architectural Portfolio
          </span>

          <h1 className="font-serif text-4xl sm:text-6xl font-light text-white">
            {collection.title}
          </h1>

          <p className="text-sm sm:text-base text-[#D0CCC0] max-w-2xl leading-relaxed">
            {collection.description}
          </p>
        </div>
      </section>

      {/* Properties in Collection */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between text-xs text-[#5B5D68]">
          <span>Displaying {matchedProperties.length} residences within {collection.title}</span>
          <button
            onClick={() => onNavigate('/properties')}
            className="text-xs font-semibold uppercase tracking-wider text-[#18191B] hover:text-[#846847]"
          >
            Browse All Properties
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {matchedProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onNavigate={onNavigate}
              variant="standard"
            />
          ))}
        </div>
      </section>
    </div>
  );
};
