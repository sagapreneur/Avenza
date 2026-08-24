import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FloorPlanViewer } from '../components/property/FloorPlanViewer';
import { LocationMap } from '../components/property/LocationMap';
import { PropertyCard } from '../components/property/PropertyCard';
import {
  Heart,
  Share2,
  Calendar,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Check,
  ShieldCheck,
  Phone,
  Mail,
  ArrowLeft,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Compass,
  Building,
  Layers,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PropertyDetailProps {
  propertyId: string;
  onNavigate: (path: string) => void;
}

export const PropertyDetail: React.FC<PropertyDetailProps> = ({ propertyId, onNavigate }) => {
  const { properties, agents, isPropertySaved, toggleSaveProperty, openScheduleModal, openEnquiryModal, addAppointment, addToast } = useApp();

  const property = properties.find(p => p.id === propertyId) || properties[0];
  const assignedAgent = agents.find(a => a.id === property.agentId) || agents[0];
  const saved = isPropertySaved(property.id);

  // Gallery state
  const allImages = [property.heroImage, ...(property.galleryImages || [])];
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // In-line schedule tour form state
  const [tourDate, setTourDate] = useState('2026-08-29');
  const [tourTime, setTourTime] = useState('11:00 AM');
  const [tourType, setTourType] = useState<'In-Person Private Tour' | 'Virtual Video Walkthrough'>('In-Person Private Tour');
  const [tourName, setTourName] = useState('Alex DeSouza');
  const [tourEmail, setTourEmail] = useState('alex.desouza@example.com');
  const [tourPhone, setTourPhone] = useState('+91 98200 99881');
  const [tourSubmitting, setTourSubmitting] = useState(false);
  const [tourSuccess, setTourSuccess] = useState(false);

  const handleInlineTourSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTourSubmitting(true);
    setTimeout(() => {
      addAppointment({
        propertyId: property.id,
        propertyName: property.name,
        propertyLocation: `${property.location.neighborhood}, ${property.location.city}`,
        propertyImage: property.heroImage,
        agentId: assignedAgent.id,
        agentName: assignedAgent.name,
        agentAvatar: assignedAgent.avatar,
        userName: tourName,
        userEmail: tourEmail,
        userPhone: tourPhone,
        date: tourDate,
        time: tourTime,
        type: tourType,
        status: 'Upcoming',
        notes: 'In-line property detail reservation'
      });
      setTourSubmitting(false);
      setTourSuccess(true);
    }, 600);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText?.(window.location.href);
    addToast('info', 'Link Copied', 'Residence link copied to clipboard.');
  };

  // Related properties in same city or collection
  const relatedProperties = properties
    .filter(p => p.id !== property.id && (p.location.city === property.location.city || p.propertyType === property.propertyType))
    .slice(0, 3);

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Top Breadcrumb & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={() => onNavigate('/properties')}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5B5D68] hover:text-[#18191B] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Properties</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={handleShare}
            className="px-3.5 py-2 rounded-xl bg-[#FAF9F5] border border-[#E0DDD2] hover:bg-[#F4F2EB] text-xs font-semibold uppercase tracking-wider text-[#18191B] flex items-center gap-1.5 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>

          <button
            onClick={() => toggleSaveProperty(property.id)}
            className={`px-4 py-2 rounded-xl border text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-colors ${
              saved
                ? 'bg-[#B79D7D] text-[#18191B] border-[#B79D7D]'
                : 'bg-[#FAF9F5] text-[#18191B] border-[#E0DDD2] hover:bg-[#F4F2EB]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
            <span>{saved ? 'Saved in Portfolio' : 'Save Residence'}</span>
          </button>
        </div>
      </div>

      {/* 1. LARGE IMAGE GALLERY SECTION */}
      <section className="space-y-3">
        {/* Main Hero Large Stage */}
        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-2xl overflow-hidden bg-[#18191B] shadow-xl group">
          <img
            src={allImages[activeImageIndex]}
            alt={property.name}
            className="w-full h-full object-cover transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />

          {/* Image Counter & Fullscreen trigger */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-auto">
            <span className="px-3 py-1.5 bg-[#18191B]/80 backdrop-blur-md rounded-lg text-white text-xs font-medium tracking-wider border border-white/15">
              {activeImageIndex + 1} / {allImages.length} Photographs
            </span>

            <button
              onClick={() => setLightboxOpen(true)}
              className="px-4 py-1.5 bg-[#18191B]/80 hover:bg-[#18191B] text-white text-xs font-semibold uppercase tracking-wider rounded-lg backdrop-blur-md border border-white/15 transition-colors flex items-center gap-1.5"
            >
              <Maximize className="w-3.5 h-3.5" />
              <span>Full Screen Gallery</span>
            </button>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={() => setActiveImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1))}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-md transition-colors opacity-0 group-hover:opacity-100"
            aria-label="Previous photograph"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setActiveImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1))}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-md transition-colors opacity-0 group-hover:opacity-100"
            aria-label="Next photograph"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Thumbnails row */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          {allImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImageIndex(idx)}
              className={`relative aspect-[4/3] w-24 sm:w-32 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                activeImageIndex === idx
                  ? 'border-[#18191B] scale-100 opacity-100'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-8"
          >
            <div className="flex items-center justify-between text-white">
              <div>
                <h3 className="font-serif text-xl font-light">{property.name}</h3>
                <span className="text-xs text-[#B79D7D]">Photograph {activeImageIndex + 1} of {allImages.length}</span>
              </div>
              <button
                onClick={() => setLightboxOpen(false)}
                className="p-2 text-[#A8ABB7] hover:text-white rounded-full bg-white/10"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center p-4">
              <img
                src={allImages[activeImageIndex]}
                alt={property.name}
                className="max-h-[80vh] max-w-full object-contain rounded-lg shadow-2xl"
              />

              <button
                onClick={() => setActiveImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1))}
                className="absolute left-2 sm:left-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={() => setActiveImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1))}
                className="absolute right-2 sm:right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="flex justify-center gap-2 overflow-x-auto py-2">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-16 h-12 rounded overflow-hidden border-2 ${
                    activeImageIndex === idx ? 'border-[#B79D7D]' : 'border-transparent opacity-50'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. MAIN HEADER & SPECIFICATIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Details, Highlights, Amenities, Floor Plans, Map */}
        <div className="lg:col-span-8 space-y-12">
          {/* Header Info */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-[#F4F2EB] border border-[#E0DDD2] text-[#846847] text-xs font-semibold uppercase tracking-widest rounded-md">
                {property.propertyType}
              </span>
              <span className="px-3 py-1 bg-[#18191B] text-[#FAF9F5] text-xs font-semibold uppercase tracking-widest rounded-md">
                For {property.listingType}
              </span>
              <span className="px-3 py-1 bg-[#EBF1ED] text-[#2C4334] text-xs font-semibold uppercase tracking-widest rounded-md">
                Status: {property.status}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl text-[#18191B] font-light tracking-tight">
              {property.name}
            </h1>

            <div className="flex items-center gap-2 text-sm text-[#5B5D68]">
              <MapPin className="w-4 h-4 text-[#846847]" />
              <span>{property.location.fullAddress}</span>
            </div>

            {/* Quick Specs Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-[#E0DDD2] text-xs">
              <div className="p-3 bg-[#FAF9F5] rounded-xl border border-[#E0DDD2]">
                <span className="text-[#71737D] uppercase tracking-wider block text-[10px]">Bedrooms</span>
                <span className="font-serif text-2xl font-light text-[#18191B] block mt-0.5">
                  {property.bedrooms > 0 ? property.bedrooms : 'Studio'}
                </span>
              </div>

              <div className="p-3 bg-[#FAF9F5] rounded-xl border border-[#E0DDD2]">
                <span className="text-[#71737D] uppercase tracking-wider block text-[10px]">Bathrooms</span>
                <span className="font-serif text-2xl font-light text-[#18191B] block mt-0.5">
                  {property.bathrooms}
                </span>
              </div>

              <div className="p-3 bg-[#FAF9F5] rounded-xl border border-[#E0DDD2]">
                <span className="text-[#71737D] uppercase tracking-wider block text-[10px]">Total Area</span>
                <span className="font-serif text-2xl font-light text-[#18191B] block mt-0.5">
                  {property.areaSqFt.toLocaleString()} sq.ft.
                </span>
              </div>

              <div className="p-3 bg-[#FAF9F5] rounded-xl border border-[#E0DDD2]">
                <span className="text-[#71737D] uppercase tracking-wider block text-[10px]">Year Completed</span>
                <span className="font-serif text-2xl font-light text-[#18191B] block mt-0.5">
                  {property.yearBuilt}
                </span>
              </div>
            </div>
          </div>

          {/* Section: Overview */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#18191B] font-light">
              Architectural Overview
            </h2>
            <p className="text-sm sm:text-base text-[#4B4D54] leading-relaxed font-light">
              {property.description}
            </p>
          </section>

          {/* Section: Highlights */}
          <section className="space-y-4 bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-[#18191B] font-light">
              Key Residence Highlights
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {property.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs text-[#2C2D30]">
                  <div className="w-5 h-5 rounded-full bg-[#EBF1ED] text-[#2C4334] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="font-medium leading-relaxed">{highlight}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Section: Property Features & Specifications */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#18191B] font-light">
              Features & Specifications
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 bg-white border border-[#E0DDD2] rounded-xl">
                <span className="text-[#71737D] uppercase tracking-wider block text-[10px]">Furnishing</span>
                <span className="font-semibold text-[#18191B] block mt-1">{property.specifications.furnishing}</span>
              </div>
              <div className="p-4 bg-white border border-[#E0DDD2] rounded-xl">
                <span className="text-[#71737D] uppercase tracking-wider block text-[10px]">Parking</span>
                <span className="font-semibold text-[#18191B] block mt-1">{property.specifications.parking}</span>
              </div>
              <div className="p-4 bg-white border border-[#E0DDD2] rounded-xl">
                <span className="text-[#71737D] uppercase tracking-wider block text-[10px]">Orientation</span>
                <span className="font-semibold text-[#18191B] block mt-1">{property.specifications.facing}</span>
              </div>
              <div className="p-4 bg-white border border-[#E0DDD2] rounded-xl">
                <span className="text-[#71737D] uppercase tracking-wider block text-[10px]">Flooring</span>
                <span className="font-semibold text-[#18191B] block mt-1">{property.specifications.flooring}</span>
              </div>
              <div className="p-4 bg-white border border-[#E0DDD2] rounded-xl">
                <span className="text-[#71737D] uppercase tracking-wider block text-[10px]">Ceiling Height</span>
                <span className="font-semibold text-[#18191B] block mt-1">{property.specifications.ceilingHeight}</span>
              </div>
              <div className="p-4 bg-white border border-[#E0DDD2] rounded-xl">
                <span className="text-[#71737D] uppercase tracking-wider block text-[10px]">Gated Estate</span>
                <span className="font-semibold text-[#18191B] block mt-1">{property.specifications.gatedCommunity ? 'Yes, 24/7 Security' : 'Private Standalone'}</span>
              </div>
            </div>

            {/* Amenities Tag Cloud */}
            <div className="pt-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4B4D54] block mb-2">
                Exclusive Amenities
              </span>
              <div className="flex flex-wrap gap-2">
                {property.amenities.map((amenity) => (
                  <span
                    key={amenity}
                    className="px-3 py-1.5 bg-[#F4F2EB] border border-[#E0DDD2] rounded-lg text-xs text-[#2A2C30] font-medium"
                  >
                    {amenity}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Section: Floor Plan Visualizer */}
          <FloorPlanViewer floorPlan={property.floorPlan} propertyName={property.name} />

          {/* Section: Location Context */}
          <LocationMap location={property.location} propertyName={property.name} />
        </div>

        {/* Right Sticky Column: Price, Tour Booking & Dedicated Advisor */}
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          {/* Price & Primary Action Card */}
          <div className="bg-[#18191B] text-[#FAF9F5] rounded-2xl p-6 sm:p-8 border border-[#2F3136] shadow-xl space-y-6">
            <div>
              <span className="text-[10px] text-[#A8ABB7] uppercase tracking-widest font-semibold block">
                Guide Price / Valuation
              </span>
              <div className="font-serif text-3xl sm:text-4xl text-white font-normal mt-1">
                {property.priceDisplay}
              </div>
              <p className="text-[11px] text-[#A8ABB7] mt-1">
                Inclusive of all title clearance and verified RERA certificates.
              </p>
            </div>

            {/* In-line Tour Booking Form */}
            {tourSuccess ? (
              <div className="p-5 bg-white/5 border border-white/10 rounded-xl text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#EBF1ED] text-[#2C4334] flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-lg text-white font-light">Tour Reserved</h4>
                <p className="text-xs text-[#C8C2B3]">
                  Scheduled for {tourDate} at {tourTime}. Your confirmation reference has been recorded.
                </p>
                <button
                  onClick={() => setTourSuccess(false)}
                  className="text-xs text-[#B79D7D] underline"
                >
                  Book another time
                </button>
              </div>
            ) : (
              <form onSubmit={handleInlineTourSubmit} className="space-y-4 pt-2 border-t border-white/10">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#B79D7D]">
                  Request Private Viewing
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#A8ABB7] mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={tourDate}
                    onChange={(e) => setTourDate(e.target.value)}
                    className="w-full bg-[#121315] border border-[#3E4148] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#B79D7D]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#A8ABB7] mb-1">
                    Preferred Time
                  </label>
                  <select
                    value={tourTime}
                    onChange={(e) => setTourTime(e.target.value)}
                    className="w-full bg-[#121315] border border-[#3E4148] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#B79D7D]"
                  >
                    <option value="10:00 AM">10:00 AM (Morning)</option>
                    <option value="11:30 AM">11:30 AM (Mid-day)</option>
                    <option value="02:30 PM">02:30 PM (Afternoon)</option>
                    <option value="04:30 PM">04:30 PM (Golden Hour)</option>
                  </select>
                </div>

                <div className="pt-2 flex flex-col gap-2.5">
                  <button
                    type="submit"
                    disabled={tourSubmitting}
                    className="w-full py-3 bg-[#B79D7D] hover:bg-[#D4C5B3] text-[#141517] text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    {tourSubmitting ? (
                      <span>Reserving...</span>
                    ) : (
                      <>
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Confirm Private Viewing</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => openEnquiryModal(property)}
                    className="w-full py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors border border-white/15"
                  >
                    Direct Property Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Assigned Senior Advisor Card */}
          <div className="bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl p-6 shadow-sm space-y-4">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[#846847] block">
              Representing Advisor
            </span>

            <div className="flex items-center gap-4">
              <img
                src={assignedAgent.avatar}
                alt={assignedAgent.name}
                className="w-14 h-14 rounded-full object-cover border border-[#D0CCC0]"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-serif text-lg text-[#18191B] font-light leading-tight">
                  {assignedAgent.name}
                </h4>
                <p className="text-xs text-[#71737D] mt-0.5">{assignedAgent.role}</p>
                <p className="text-[11px] text-[#846847] font-medium">{assignedAgent.specialty}</p>
              </div>
            </div>

            <p className="text-xs text-[#5B5D68] leading-relaxed line-clamp-3">
              {assignedAgent.bio}
            </p>

            <div className="pt-2 border-t border-[#E0DDD2] space-y-2 text-xs text-[#18191B]">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#846847]" />
                <span>{assignedAgent.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#846847]" />
                <span className="truncate">{assignedAgent.email}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate(`/agents/${assignedAgent.id}`)}
                className="w-full py-2.5 bg-[#F4F2EB] hover:bg-[#18191B] text-[#18191B] hover:text-[#FAF9F5] text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors border border-[#E0DDD2]"
              >
                View Full Advisor Dossier
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Properties */}
      {relatedProperties.length > 0 && (
        <section className="pt-16 border-t border-[#E0DDD2] space-y-8">
          <div>
            <span className="text-xs font-semibold tracking-widest text-[#846847] uppercase">
              Similar Architectural Estates
            </span>
            <h3 className="font-serif text-3xl text-[#18191B] font-light mt-1">
              You may also consider
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProperties.map((p) => (
              <PropertyCard
                key={p.id}
                property={p}
                onNavigate={onNavigate}
                variant="standard"
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
