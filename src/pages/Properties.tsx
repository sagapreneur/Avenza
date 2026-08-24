import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { PropertyCard } from '../components/property/PropertyCard';
import { ListingType, PropertyType } from '../types';
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  MapPin,
  Building,
  Bed,
  Bath,
  ArrowUpDown,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PropertiesProps {
  initialSearchQuery?: string;
  onNavigate: (path: string) => void;
}

export const Properties: React.FC<PropertiesProps> = ({ onNavigate }) => {
  const { properties } = useApp();

  // Search & Filter State
  const [keyword, setKeyword] = useState('');
  const [cityFilter, setCityFilter] = useState('All');
  const [listingTypeFilter, setListingTypeFilter] = useState<ListingType | 'All'>('All');
  const [propertyTypeFilter, setPropertyTypeFilter] = useState<PropertyType | 'All'>('All');
  const [minBedrooms, setMinBedrooms] = useState<number | 'Any'>('Any');
  const [maxPrice, setMaxPrice] = useState<number>(100000000); // 10 Cr max
  const [furnishedFilter, setFurnishedFilter] = useState<'All' | 'Fully Furnished' | 'Semi-Furnished' | 'Unfurnished'>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'area-desc' | 'newest'>('featured');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Available unique cities
  const cities = ['All', 'Mumbai', 'Pune', 'Goa', 'Bengaluru', 'Alibaug', 'Delhi NCR'];
  const propertyTypes: (PropertyType | 'All')[] = [
    'All',
    'Private Residence',
    'Luxury Penthouse',
    'Heritage Villa',
    'Waterfront Estate',
    'Architectural Studio',
    'Modern Retreat'
  ];

  // Filtering Logic
  const filteredProperties = useMemo(() => {
    return properties.filter((item) => {
      // Keyword
      if (keyword.trim()) {
        const q = keyword.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesLoc = item.location.neighborhood.toLowerCase().includes(q) || item.location.city.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        if (!matchesName && !matchesLoc && !matchesDesc) return false;
      }

      // City
      if (cityFilter !== 'All') {
        if (!item.location.city.toLowerCase().includes(cityFilter.toLowerCase())) {
          return false;
        }
      }

      // Listing Type (Buy / Rent / Invest)
      if (listingTypeFilter !== 'All') {
        if (item.listingType !== listingTypeFilter) {
          return false;
        }
      }

      // Property Type
      if (propertyTypeFilter !== 'All') {
        if (item.propertyType !== propertyTypeFilter) {
          return false;
        }
      }

      // Bedrooms
      if (minBedrooms !== 'Any') {
        if (item.bedrooms < Number(minBedrooms)) {
          return false;
        }
      }

      // Max Price (for Buy/Invest vs Rent)
      if (item.listingType === 'Rent') {
        // for rent, rent price is smaller
      } else {
        if (item.price > maxPrice) {
          return false;
        }
      }

      // Furnishing
      if (furnishedFilter !== 'All') {
        if (item.specifications.furnishing !== furnishedFilter) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'area-desc') return b.areaSqFt - a.areaSqFt;
      if (sortBy === 'newest') return b.yearBuilt - a.yearBuilt;
      // Default: featured first
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [properties, keyword, cityFilter, listingTypeFilter, propertyTypeFilter, minBedrooms, maxPrice, furnishedFilter, sortBy]);

  const resetFilters = () => {
    setKeyword('');
    setCityFilter('All');
    setListingTypeFilter('All');
    setPropertyTypeFilter('All');
    setMinBedrooms('Any');
    setMaxPrice(100000000);
    setFurnishedFilter('All');
    setSortBy('featured');
  };

  const activeFiltersCount = [
    keyword ? 1 : 0,
    cityFilter !== 'All' ? 1 : 0,
    listingTypeFilter !== 'All' ? 1 : 0,
    propertyTypeFilter !== 'All' ? 1 : 0,
    minBedrooms !== 'Any' ? 1 : 0,
    maxPrice < 100000000 ? 1 : 0,
    furnishedFilter !== 'All' ? 1 : 0
  ].reduce((a, b) => a + b, 0);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E0DDD2]">
        <div>
          <span className="text-xs font-semibold tracking-widest text-[#846847] uppercase">
            Curated Real Estate Discovery
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#18191B] font-light mt-1">
            Residences & Estates
          </h1>
          <p className="text-sm text-[#5B5D68] mt-2 max-w-xl">
            Explore architectural homes, sea-facing penthouses, and private retreats across premier Indian destinations.
          </p>
        </div>

        {/* Listing Type Top Selector (Buy / Rent / Invest) */}
        <div className="flex items-center gap-1.5 bg-[#F4F2EB] p-1.5 rounded-xl border border-[#E0DDD2] self-start md:self-auto">
          {(['All', 'Buy', 'Rent', 'Invest'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setListingTypeFilter(tab)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                listingTypeFilter === tab
                  ? 'bg-[#18191B] text-[#FAF9F5] shadow-sm'
                  : 'text-[#5B5D68] hover:text-[#18191B]'
              }`}
            >
              {tab === 'All' ? 'All Portfolios' : tab}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Control Bar */}
      <div className="bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
        {/* Search Bar + Quick Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          {/* Keyword Search */}
          <div className="sm:col-span-4 relative">
            <Search className="w-4 h-4 text-[#846847] absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search by name, neighborhood, or architect..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full bg-white border border-[#E0DDD2] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#18191B] placeholder-[#71737D] focus:outline-none focus:border-[#18191B]"
            />
            {keyword && (
              <button
                onClick={() => setKeyword('')}
                className="absolute right-3 top-3 text-[#71737D] hover:text-[#18191B]"
                aria-label="Clear keyword"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* City Selector */}
          <div className="sm:col-span-3">
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="w-full bg-white border border-[#E0DDD2] rounded-xl px-3 py-2.5 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
            >
              {cities.map(c => (
                <option key={c} value={c}>{c === 'All' ? 'All Locations' : c}</option>
              ))}
            </select>
          </div>

          {/* Typology Selector */}
          <div className="sm:col-span-3">
            <select
              value={propertyTypeFilter}
              onChange={(e) => setPropertyTypeFilter(e.target.value as any)}
              className="w-full bg-white border border-[#E0DDD2] rounded-xl px-3 py-2.5 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
            >
              {propertyTypes.map(t => (
                <option key={t} value={t}>{t === 'All' ? 'All Typologies' : t}</option>
              ))}
            </select>
          </div>

          {/* Mobile Filter Toggle & Sort */}
          <div className="sm:col-span-2 flex items-center gap-2">
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className={`w-full py-2.5 px-3 rounded-xl border text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${
                showMobileFilters || activeFiltersCount > 0
                  ? 'bg-[#18191B] text-[#FAF9F5] border-[#18191B]'
                  : 'bg-white text-[#5B5D68] border-[#E0DDD2] hover:border-[#B79D7D]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#B79D7D]" />
              <span>Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
            </button>
          </div>
        </div>

        {/* Expandable Advanced Filters Drawer / Section */}
        <AnimatePresence>
          {showMobileFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="pt-4 border-t border-[#E0DDD2] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 overflow-hidden"
            >
              {/* Bedrooms */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4B4D54] mb-1.5">
                  Bedrooms
                </label>
                <div className="grid grid-cols-4 gap-1 bg-white p-1 rounded-xl border border-[#E0DDD2]">
                  {['Any', 3, 4, 5].map((b) => (
                    <button
                      key={b}
                      onClick={() => setMinBedrooms(b as any)}
                      className={`py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                        minBedrooms === b
                          ? 'bg-[#18191B] text-white'
                          : 'text-[#5B5D68] hover:text-[#18191B]'
                      }`}
                    >
                      {b === 'Any' ? 'Any' : `${b}+`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Furnishing */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4B4D54] mb-1.5">
                  Furnishing
                </label>
                <select
                  value={furnishedFilter}
                  onChange={(e) => setFurnishedFilter(e.target.value as any)}
                  className="w-full bg-white border border-[#E0DDD2] rounded-xl px-3 py-2 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
                >
                  <option value="All">All Specifications</option>
                  <option value="Fully Furnished">Fully Furnished</option>
                  <option value="Semi-Furnished">Semi-Furnished</option>
                  <option value="Unfurnished">Unfurnished</option>
                </select>
              </div>

              {/* Max Budget */}
              <div>
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#4B4D54] mb-1.5">
                  <span>Max Guide Price</span>
                  <span className="text-[#846847]">
                    {maxPrice >= 100000000 ? 'Any Budget' : `₹${(maxPrice / 10000000).toFixed(1)} Cr`}
                  </span>
                </div>
                <input
                  type="range"
                  min={20000000}
                  max={100000000}
                  step={5000000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#846847] cursor-pointer"
                />
              </div>

              {/* Sort By */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4B4D54] mb-1.5 flex items-center gap-1">
                  <ArrowUpDown className="w-3 h-3 text-[#846847]" />
                  <span>Sort Order</span>
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full bg-white border border-[#E0DDD2] rounded-xl px-3 py-2 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
                >
                  <option value="featured">Featured Curations</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="area-desc">Area: Largest Floor Plate</option>
                  <option value="newest">Year Built (Newest)</option>
                </select>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Filter Badges */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
            <span className="text-[11px] uppercase tracking-wider text-[#71737D] font-semibold">Active:</span>
            {cityFilter !== 'All' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-[#E0DDD2] rounded-full text-[#18191B]">
                {cityFilter}
                <X className="w-3 h-3 cursor-pointer text-[#71737D] hover:text-[#18191B]" onClick={() => setCityFilter('All')} />
              </span>
            )}
            {propertyTypeFilter !== 'All' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-[#E0DDD2] rounded-full text-[#18191B]">
                {propertyTypeFilter}
                <X className="w-3 h-3 cursor-pointer text-[#71737D] hover:text-[#18191B]" onClick={() => setPropertyTypeFilter('All')} />
              </span>
            )}
            {minBedrooms !== 'Any' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-[#E0DDD2] rounded-full text-[#18191B]">
                {minBedrooms}+ Beds
                <X className="w-3 h-3 cursor-pointer text-[#71737D] hover:text-[#18191B]" onClick={() => setMinBedrooms('Any')} />
              </span>
            )}

            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-[11px] text-[#846847] hover:text-[#18191B] font-semibold ml-auto"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-[#5B5D68]">
        <div>
          Showing <span className="font-semibold text-[#18191B]">{filteredProperties.length}</span> exceptional {filteredProperties.length === 1 ? 'residence' : 'residences'}
        </div>
        <div className="text-[11px] tracking-wider uppercase text-[#71737D]">
          Live Mock Data · Verified Titles
        </div>
      </div>

      {/* Properties Grid */}
      {filteredProperties.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onNavigate={onNavigate}
              variant="standard"
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl p-12 sm:p-20 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#F4F2EB] border border-[#E0DDD2] flex items-center justify-center mx-auto text-[#846847]">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-2xl text-[#18191B] font-light">
            No properties match your current criteria
          </h3>
          <p className="text-xs text-[#71737D] max-w-md mx-auto leading-relaxed">
            Try adjusting your budget range, resetting location filters, or connect directly with an Avenza advisor for off-market inventory.
          </p>
          <div className="pt-2">
            <button
              onClick={resetFilters}
              className="px-6 py-2.5 bg-[#18191B] text-[#FAF9F5] text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-[#2C2D30] transition-colors inline-flex items-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Filter Criteria</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
