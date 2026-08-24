import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { collectionsData } from '../data/collections';
import { articlesData } from '../data/articles';
import { PropertyCard } from '../components/property/PropertyCard';
import { Search, MapPin, Building, ArrowRight, ArrowUpRight, Compass, ShieldCheck, Sparkles, SlidersHorizontal, Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeProps {
  onNavigate: (path: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const { properties, agents, openScheduleModal } = useApp();

  // Search Bar state in Hero
  const [heroCity, setHeroCity] = useState('');
  const [heroType, setHeroType] = useState('All');
  const [heroListingType, setHeroListingType] = useState<'Buy' | 'Rent' | 'Invest'>('Buy');

  const featuredProperties = properties.filter(p => p.featured);
  const heroFeaturedProperty = featuredProperties[0] || properties[0];
  const sideFeaturedProperties = featuredProperties.slice(1, 3);
  const additionalFeatured = featuredProperties.slice(3, 6);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate(`/properties?city=${encodeURIComponent(heroCity)}&type=${encodeURIComponent(heroType)}&listing=${encodeURIComponent(heroListingType)}`);
  };

  return (
    <div className="space-y-24 sm:space-y-32">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-between bg-[#121315] text-[#FAF9F5] overflow-hidden pt-28 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
        {/* Background Architectural Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=85"
            alt="Modern architectural residence at golden hour"
            className="w-full h-full object-cover object-center scale-105 filter brightness-[0.78] contrast-[1.05]"
          />
          {/* Subtle cinematic gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#121315] via-[#121315]/40 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#121315]/80 via-[#121315]/20 to-transparent" />
        </div>

        {/* Hero Top Tag */}
        <div className="relative z-10 max-w-7xl mx-auto w-full pt-8 sm:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#EAE7DF] text-xs font-medium tracking-widest uppercase mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#B79D7D]" />
            <span>Curated Architectural Portfolio · 2026 Edition</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight text-white max-w-4xl leading-[1.08]"
          >
            Find a place worth coming home to.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="text-base sm:text-lg md:text-xl text-[#D0CCC0] max-w-2xl font-light leading-relaxed mt-6"
          >
            Discover exceptional homes, residences and investment properties selected for the way you want to live.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="flex flex-wrap items-center gap-4 mt-8"
          >
            <button
              onClick={() => onNavigate('/properties')}
              className="px-8 py-4 bg-[#B79D7D] hover:bg-[#D4C5B3] text-[#141517] text-xs font-bold tracking-widest uppercase rounded-xl transition-all shadow-lg hover:shadow-2xl flex items-center gap-2.5"
            >
              <span>Explore Properties</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('/collections')}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-widest uppercase rounded-xl backdrop-blur-md border border-white/20 transition-colors"
            >
              View Collections
            </button>
          </motion.div>
        </div>

        {/* Hero Search Module */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="relative z-10 max-w-5xl mx-auto w-full mt-12"
        >
          <div className="bg-[#FAF9F5] text-[#18191B] rounded-2xl p-4 sm:p-5 shadow-2xl border border-[#E0DDD2]">
            {/* Listing Type Tabs */}
            <div className="flex items-center gap-2 pb-3 mb-3 border-b border-[#E0DDD2]">
              {(['Buy', 'Rent', 'Invest'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setHeroListingType(tab)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                    heroListingType === tab
                      ? 'bg-[#18191B] text-[#FAF9F5]'
                      : 'text-[#5B5D68] hover:text-[#18191B]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Form Fields */}
            <form onSubmit={handleHeroSearch} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              <div className="sm:col-span-4 relative">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#71737D] mb-1">
                  Location / City
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#846847] absolute left-3 top-3" />
                  <select
                    value={heroCity}
                    onChange={(e) => setHeroCity(e.target.value)}
                    className="w-full bg-[#F4F2EB] border border-[#E0DDD2] rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
                  >
                    <option value="">All Regions (Mumbai, Pune, Goa, Bengaluru...)</option>
                    <option value="Pune">Pune, Maharashtra</option>
                    <option value="Mumbai">Mumbai, Maharashtra</option>
                    <option value="Goa">Goa (Assagao, Siolim)</option>
                    <option value="Bengaluru">Bengaluru, Karnataka</option>
                    <option value="Alibaug">Alibaug / Coastal</option>
                    <option value="Delhi NCR">Delhi NCR</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-4 relative">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#71737D] mb-1">
                  Property Typology
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 text-[#846847] absolute left-3 top-3" />
                  <select
                    value={heroType}
                    onChange={(e) => setHeroType(e.target.value)}
                    className="w-full bg-[#F4F2EB] border border-[#E0DDD2] rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
                  >
                    <option value="All">All Typologies</option>
                    <option value="Private Residence">Private Residence</option>
                    <option value="Luxury Penthouse">Luxury Penthouse</option>
                    <option value="Heritage Villa">Heritage Villa</option>
                    <option value="Waterfront Estate">Waterfront Estate</option>
                    <option value="Modern Retreat">Modern Retreat</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-4 flex items-end pt-3 sm:pt-0">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#18191B] hover:bg-[#2C2D30] text-[#FAF9F5] text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Search className="w-3.5 h-3.5 text-[#B79D7D]" />
                  <span>Search Properties</span>
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </section>

      {/* 2. FEATURED PROPERTIES SHOWCASE (Editorial Layout) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold tracking-widest text-[#846847] uppercase">
              Curated Portfolio
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#18191B] font-light mt-1">
              Exceptional places.
            </h2>
            <p className="text-sm text-[#5B5D68] mt-2 max-w-xl">
              A selection of properties chosen for their architecture, location and character.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/properties')}
            className="text-xs font-semibold tracking-widest uppercase text-[#18191B] hover:text-[#846847] transition-colors flex items-center gap-2 group self-start sm:self-auto"
          >
            <span>View All Properties ({properties.length})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Large 50% Hero Property Card */}
          <div className="lg:col-span-7">
            <PropertyCard
              property={heroFeaturedProperty}
              onNavigate={onNavigate}
              variant="featured-hero"
            />
          </div>

          {/* Two Smaller Side Cards */}
          <div className="lg:col-span-5 flex flex-col gap-8 justify-between">
            {sideFeaturedProperties.map((prop) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                onNavigate={onNavigate}
                variant="standard"
              />
            ))}
          </div>
        </div>

        {/* Additional 3 featured properties in standard grid */}
        {additionalFeatured.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {additionalFeatured.map((prop) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                onNavigate={onNavigate}
                variant="standard"
              />
            ))}
          </div>
        )}
      </section>

      {/* 3. CURATED COLLECTIONS */}
      <section className="bg-[#141517] text-[#FAF9F5] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4">
            <div>
              <span className="text-xs font-semibold tracking-widest text-[#B79D7D] uppercase">
                Curated Themes
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF9F5] font-light mt-1">
                Discover by Collection
              </h2>
              <p className="text-sm text-[#8D909D] mt-2 max-w-xl">
                Editorial selections tailored to specific lifestyles, architectural movements, and capital objectives.
              </p>
            </div>

            <button
              onClick={() => onNavigate('/collections')}
              className="text-xs font-semibold tracking-widest uppercase text-[#B79D7D] hover:text-white transition-colors flex items-center gap-2"
            >
              <span>Explore All Collections</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collectionsData.slice(0, 3).map((collection) => (
              <div
                key={collection.id}
                onClick={() => onNavigate(`/collections/${collection.slug}`)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl bg-[#1C1E22] border border-[#2F3136] aspect-[4/5] flex flex-col justify-end p-8 shadow-xl"
              >
                <img
                  src={collection.coverImage}
                  alt={collection.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121315] via-[#121315]/50 to-transparent" />

                <div className="relative z-10 space-y-2">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-[#B79D7D]">
                    {collection.propertyCount} Properties
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-white font-light group-hover:text-[#B79D7D] transition-colors">
                    {collection.title}
                  </h3>
                  <p className="text-xs text-[#A8ABB7] line-clamp-2 leading-relaxed">
                    {collection.description}
                  </p>
                  <div className="pt-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white group-hover:text-[#B79D7D] transition-colors">
                    <span>Explore Collection</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BRAND PHILOSOPHY & METRICS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF9F5] border border-[#E0DDD2] rounded-3xl p-8 sm:p-14 lg:p-20 relative overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-semibold tracking-widest text-[#846847] uppercase">
                The Avenza Standard
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#18191B] font-light leading-tight">
                Real estate, considered differently.
              </h2>
              <p className="text-sm sm:text-base text-[#4B4D54] leading-relaxed">
                We believe true luxury is rarely loud. It resides in the quiet harmony of spatial balance, timeless materials, and thoughtful architecture that stands resolute through generations.
              </p>
              <p className="text-xs text-[#71737D] leading-relaxed">
                Every property represented by Avenza undergoes rigorous structural, legal, and environmental vetting by our private advisory panel prior to presentation.
              </p>

              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigate('/about')}
                  className="px-6 py-3 bg-[#18191B] text-[#FAF9F5] text-xs font-semibold tracking-widest uppercase rounded-xl hover:bg-[#2C2D30] transition-colors"
                >
                  Our Philosophy
                </button>
                <button
                  onClick={() => onNavigate('/agents')}
                  className="px-6 py-3 bg-[#F4F2EB] text-[#18191B] border border-[#E0DDD2] text-xs font-semibold tracking-widest uppercase rounded-xl hover:bg-[#EBE7DC] transition-colors"
                >
                  Meet the Advisors
                </button>
              </div>
            </div>

            {/* Metrics */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="p-6 bg-white border border-[#E0DDD2] rounded-2xl">
                <div className="font-serif text-3xl sm:text-4xl text-[#18191B] font-light">12+</div>
                <div className="text-xs text-[#71737D] uppercase tracking-wider mt-1">Cities Explored</div>
              </div>
              <div className="p-6 bg-white border border-[#E0DDD2] rounded-2xl">
                <div className="font-serif text-3xl sm:text-4xl text-[#18191B] font-light">480+</div>
                <div className="text-xs text-[#71737D] uppercase tracking-wider mt-1">Properties Represented</div>
              </div>
              <div className="p-6 bg-white border border-[#E0DDD2] rounded-2xl">
                <div className="font-serif text-3xl sm:text-4xl text-[#18191B] font-light">94%</div>
                <div className="text-xs text-[#71737D] uppercase tracking-wider mt-1">Client Satisfaction</div>
              </div>
              <div className="p-6 bg-white border border-[#E0DDD2] rounded-2xl">
                <div className="font-serif text-3xl sm:text-4xl text-[#18191B] font-light">100%</div>
                <div className="text-xs text-[#71737D] uppercase tracking-wider mt-1">Title Verified</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL JOURNAL TEASER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold tracking-widest text-[#846847] uppercase">
              The Journal
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#18191B] font-light mt-1">
              Architecture & Insights
            </h2>
          </div>

          <button
            onClick={() => onNavigate('/journal')}
            className="text-xs font-semibold tracking-widest uppercase text-[#18191B] hover:text-[#846847] transition-colors flex items-center gap-2"
          >
            <span>Read All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articlesData.slice(0, 2).map((article) => (
            <div
              key={article.id}
              onClick={() => onNavigate(`/journal/${article.slug}`)}
              className="group cursor-pointer bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#EBE7DC]">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#71737D]">
                  <span className="font-semibold uppercase tracking-wider text-[#846847]">
                    {article.category}
                  </span>
                  <span>{article.readingTime}</span>
                </div>

                <h3 className="font-serif text-2xl text-[#18191B] font-light group-hover:text-[#846847] transition-colors">
                  {article.title}
                </h3>

                <p className="text-xs text-[#5B5D68] leading-relaxed line-clamp-2">
                  {article.excerpt}
                </p>

                <div className="pt-4 flex items-center gap-3 border-t border-[#E0DDD2]">
                  <img
                    src={article.author.avatar}
                    alt={article.author.name}
                    className="w-8 h-8 rounded-full object-cover border border-[#D0CCC0]"
                  />
                  <div>
                    <div className="text-xs font-semibold text-[#18191B]">{article.author.name}</div>
                    <div className="text-[10px] text-[#71737D]">{article.date}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CALL TO SCHEDULE VISIT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#18191B] text-[#FAF9F5] rounded-3xl p-8 sm:p-14 text-center relative overflow-hidden border border-[#2F3136] shadow-2xl">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <span className="text-xs font-semibold tracking-widest text-[#B79D7D] uppercase">
              Private Representation
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-white leading-tight">
              Ready to explore your next residence?
            </h2>
            <p className="text-xs sm:text-sm text-[#A8ABB7] leading-relaxed">
              Connect with our senior property advisors for discreet viewings, architectural appraisals, and private off-market listings.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => openScheduleModal()}
                className="px-8 py-3.5 bg-[#B79D7D] hover:bg-[#D4C5B3] text-[#141517] text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-lg flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule a Visit</span>
              </button>
              <button
                onClick={() => onNavigate('/contact')}
                className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-widest rounded-xl backdrop-blur-md border border-white/20 transition-colors"
              >
                Contact Advisory
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
