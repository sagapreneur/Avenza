import { Property } from '../types';

export const propertiesData: Property[] = [
  {
    id: 'cedar-house-pune',
    name: 'The Cedar House',
    tagline: 'Modernist sanctuary surrounded by century-old tree canopies',
    location: {
      neighborhood: 'Koregaon Park',
      city: 'Pune',
      state: 'Maharashtra',
      country: 'India',
      fullAddress: 'Lane 7, Koregaon Park, Pune, Maharashtra 411001',
      coordinates: { lat: 18.5362, lng: 73.8940 }
    },
    price: 28500000,
    priceDisplay: '₹2.85 Cr',
    listingType: 'Buy',
    propertyType: 'Private Residence',
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 3420,
    yearBuilt: 2023,
    featured: true,
    status: 'Available',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Conceived as an intimate dialog between brutalist monolithic concrete and warm natural cedar wood, The Cedar House sits tucked within Koregaon Park’s leafy boulevard. Featuring 14-foot ceiling heights, a central sunken courtyard with a reflecting pond, and floor-to-ceiling double-glazed thermal glass, this residence embodies discreet tropical modernism.',
    highlights: [
      'Private internal courtyard with reflecting pool',
      'Smart home climate & circadian lighting system',
      'Designer Poggenpohl kitchen with Miele appliances',
      'Natural Italian Travertine and Burma Teak flooring',
      '3-car covered garage with EV fast charger',
      'Multi-tier biometric security and CCTV perimeter'
    ],
    amenities: [
      'Private Swimming Pool',
      'Home Cinema Room',
      'Wine Cellar & Tasting Bar',
      'Staff Quarters with separate access',
      'Solar Rooftop Grid',
      'High-Speed Fiber Network',
      'Zen Garden Pavilion',
      'Rainwater Harvesting'
    ],
    specifications: {
      furnishing: 'Semi-Furnished',
      parking: '3 Covered Spaces',
      facing: 'North-East',
      flooring: 'Italian Travertine & Solid Teak',
      ceilingHeight: '14 Feet',
      balconyCount: 3,
      gatedCommunity: true
    },
    floorPlan: {
      imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80',
      levels: [
        {
          name: 'Ground Level — Living & Social Hub',
          dimensions: '1,840 sq.ft.',
          features: ['Double-Height Foyer', 'Sunken Formal Living', 'Dining Pavilion', 'Wet & Dry Kitchens', 'Guest Bedroom Ensuite', 'Verandah & Pool Terrace']
        },
        {
          name: 'First Level — Private Suites',
          dimensions: '1,580 sq.ft.',
          features: ['Primary Master Suite with Walk-In Wardrobe', 'Spa Bathroom with Freestanding Tub', 'Two Ensuite Family Bedrooms', 'Private Library / Study Lounge']
        }
      ]
    },
    agentId: 'agent-1',
    viewsCount: 1420,
    enquiriesCount: 28,
    collectionIds: ['col-modern-retreats', 'col-architectural-homes']
  },
  {
    id: 'aria-residences-mumbai',
    name: 'Aria Residences',
    tagline: 'Ultra-exclusive sea-facing sky mansion above Worli',
    location: {
      neighborhood: 'Worli Sea Face',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      fullAddress: 'Sea Face Boulevard, Worli, Mumbai, Maharashtra 400018',
      coordinates: { lat: 19.0178, lng: 72.8176 }
    },
    price: 42000000,
    priceDisplay: '₹4.20 Cr',
    listingType: 'Buy',
    propertyType: 'Luxury Penthouse',
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 2680,
    yearBuilt: 2024,
    featured: true,
    status: 'Available',
    heroImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Perched on the 38th floor overlooking the Arabian Sea and the Bandra-Worli Sea Link, Aria Residences offers uninterrupted 270-degree horizons. Private express elevator access opens directly into an expansive salon lined in fluted marble and brushed bronze detailing.',
    highlights: [
      '270-degree Arabian Sea and sunset vistas',
      'Direct private elevator lobby',
      'Wrap-around glass balcony with glass balustrade',
      'Custom acoustic insulation and triple glazing',
      'Italian Statuario marble throughout',
      'Dedicated concierge and valet parking'
    ],
    amenities: [
      'Sky Lounge & Infinity Pool',
      'Wellness Spa & Sauna',
      'Private Boardroom',
      'Helipad Access',
      '24/7 White Glove Concierge',
      'Residents Cigar Room'
    ],
    specifications: {
      furnishing: 'Fully Furnished',
      parking: '2 Basement Stalls',
      facing: 'West',
      flooring: 'Statuario White Marble',
      ceilingHeight: '12.5 Feet',
      balconyCount: 2,
      gatedCommunity: true
    },
    floorPlan: {
      imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80',
      levels: [
        {
          name: 'Sky Mansion Single Floor Plate',
          dimensions: '2,680 sq.ft.',
          features: ['Private Elevator Vestibule', 'Grand Ocean Salon', 'Boffi Show Kitchen', 'Primary Bedroom Ocean Suite', 'Two Guest Ensuite Bedrooms', 'Sunset Viewing Balcony']
        }
      ]
    },
    agentId: 'agent-1',
    viewsCount: 2180,
    enquiriesCount: 44,
    collectionIds: ['col-urban-residences', 'col-coastal-living']
  },
  {
    id: 'grove-villa-goa',
    name: 'The Grove Villa',
    tagline: 'Private Portuguese-modern sanctuary among swaying palms',
    location: {
      neighborhood: 'Assagao',
      city: 'Goa',
      state: 'Goa',
      country: 'India',
      fullAddress: 'Badem Road, Assagao, Goa 403507',
      coordinates: { lat: 15.5898, lng: 73.7712 }
    },
    price: 37500000,
    priceDisplay: '₹3.75 Cr',
    listingType: 'Buy',
    propertyType: 'Heritage Villa',
    bedrooms: 4,
    bathrooms: 5,
    areaSqFt: 4100,
    yearBuilt: 2022,
    featured: true,
    status: 'Available',
    heroImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Set upon a half-acre of landscaped tropical flora in North Goa’s most coveted village of Assagao, The Grove Villa marries Indo-Portuguese arched colonnades with clean Scandinavian interior aesthetics. A 45-foot black granite lap pool serves as the centerpiece of this tranquil haven.',
    highlights: [
      '45-foot private black granite lap pool',
      'Restored antique laterite stone walls and clay tile roof',
      'Separate guest cottage / artist studio',
      'Outdoor dining pergola with wood-fired pizza oven',
      'Lush tropical garden with fruit trees & lotus pond',
      'Fully self-sustaining solar & water filtration'
    ],
    amenities: [
      'Private Lap Pool',
      'Artist Atelier / Studio',
      'Outdoor Kitchen & BBQ',
      'Yoga & Meditation Deck',
      'Caretaker Suite',
      'High Perimeter Privacy Walls'
    ],
    specifications: {
      furnishing: 'Fully Furnished',
      parking: '4 Covered Spaces',
      facing: 'East',
      flooring: 'Handmade Oxide & Terracotta Tiles',
      ceilingHeight: '16 Feet',
      balconyCount: 4,
      gatedCommunity: false
    },
    floorPlan: {
      imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80',
      levels: [
        {
          name: 'Main Villa Ground Floor',
          dimensions: '2,600 sq.ft.',
          features: ['Courtyard Entry', 'Open Living Verandah', 'Farmhouse Dining Room', 'Open Plan Island Kitchen', 'Two Master Suites with Outdoor Showers']
        },
        {
          name: 'Upper Mezzanine & Guest Pavilion',
          dimensions: '1,500 sq.ft.',
          features: ['Mezzanine Library', 'Upper Terrace Suite', 'Independent Guest Annex with Garden View']
        }
      ]
    },
    agentId: 'agent-1',
    viewsCount: 3100,
    enquiriesCount: 52,
    collectionIds: ['col-coastal-living', 'col-modern-retreats']
  },
  {
    id: 'meridian-heights-bengaluru',
    name: 'Meridian Heights',
    tagline: 'Refined penthouse duplex framing lush greenery of Indiranagar',
    location: {
      neighborhood: 'Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      country: 'India',
      fullAddress: '100ft Road Extension, Indiranagar, Bengaluru, Karnataka 560038',
      coordinates: { lat: 12.9784, lng: 77.6408 }
    },
    price: 21000000,
    priceDisplay: '₹2.10 Cr',
    listingType: 'Buy',
    propertyType: 'Luxury Penthouse',
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 2150,
    yearBuilt: 2023,
    featured: true,
    status: 'Available',
    heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'A benchmark in urban sophistication, Meridian Heights offers a double-height loft living experience right in the epicenter of Bengaluru’s tech and culinary scene. Features floor-to-ceiling glass, acoustic sound insulation, and a private landscaped rooftop terrace.',
    highlights: [
      'Double-height 20-foot living room glass wall',
      'Private landscaped rooftop garden with timber deck',
      'Integrated Control4 smart home automation',
      'Custom oak joinery and quartz countertops',
      'Walking distance to top artisanal cafes and boutiques'
    ],
    amenities: [
      'Clubhouse & Fitness Center',
      'Rooftop Plunge Pool',
      'Co-Working Pods',
      'EV Charging Bays',
      '24/7 Power Backup'
    ],
    specifications: {
      furnishing: 'Semi-Furnished',
      parking: '2 Covered Slots',
      facing: 'North',
      flooring: 'Engineered European Oak',
      ceilingHeight: '20 Feet (Living) / 10.5 Feet (Bedrooms)',
      balconyCount: 2,
      gatedCommunity: true
    },
    floorPlan: {
      imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80',
      levels: [
        {
          name: 'Lower Level',
          dimensions: '1,350 sq.ft.',
          features: ['Double-Height Living', 'Open Kitchen & Island', 'Dining Area', 'Guest Bedroom Ensuite', 'Balcony Deck']
        },
        {
          name: 'Upper Level & Rooftop',
          dimensions: '800 sq.ft.',
          features: ['Primary Master Suite', 'Study Loft', 'Private Open Sky Terrace']
        }
      ]
    },
    agentId: 'agent-2',
    viewsCount: 1890,
    enquiriesCount: 31,
    collectionIds: ['col-urban-residences', 'col-investment-properties']
  },
  {
    id: 'solarium-estate-alibaug',
    name: 'The Solarium Estate',
    tagline: 'Waterfront compound with private jetty and coconut groves',
    location: {
      neighborhood: 'Awas Beach',
      city: 'Alibaug',
      state: 'Maharashtra',
      country: 'India',
      fullAddress: 'Awas Coastal Road, Alibaug, Maharashtra 402201',
      coordinates: { lat: 18.7842, lng: 72.8711 }
    },
    price: 55000000,
    priceDisplay: '₹5.50 Cr',
    listingType: 'Buy',
    propertyType: 'Waterfront Estate',
    bedrooms: 5,
    bathrooms: 6,
    areaSqFt: 5800,
    yearBuilt: 2023,
    featured: true,
    status: 'Available',
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Located a swift 20-minute speedboat ride from Gateway of India, The Solarium Estate represents the pinnacle of private weekend estate living. Built with exposed basalt stone, raw timber trusses, and panoramic glass opening into manicured lawns.',
    highlights: [
      'Direct beach access & private boat ramp',
      '60-foot infinity swimming pool with sunken lounge',
      'Five standalone luxury guest pavilions',
      'Organic kitchen garden and 80+ mature coconut palms',
      'Helipad zoning clearance'
    ],
    amenities: [
      'Private Beachfront Access',
      'Heated Infinity Pool',
      'Tennis Court',
      'Chef Kitchen & Staff Quarters',
      'Private Boat Ramp'
    ],
    specifications: {
      furnishing: 'Fully Furnished',
      parking: '6 Vehicle Courtyard',
      facing: 'West',
      flooring: 'Polished Basalt & Burma Teak',
      ceilingHeight: '18 Feet Vaulted',
      balconyCount: 5,
      gatedCommunity: false
    },
    floorPlan: {
      imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80',
      levels: [
        {
          name: 'Main Villa & Pavilions',
          dimensions: '5,800 sq.ft.',
          features: ['Central Great Room', 'Formal Dining Hall', 'Master Wing with Private Plunge Pool', '4 Guest Pavilions', 'Poolside Loggia']
        }
      ]
    },
    agentId: 'agent-3',
    viewsCount: 2740,
    enquiriesCount: 39,
    collectionIds: ['col-coastal-living', 'col-architectural-homes']
  },
  {
    id: 'brutalist-pavilion-hyderabad',
    name: 'The Monolith Pavilion',
    tagline: 'Architectural statement in board-formed concrete and brass',
    location: {
      neighborhood: 'Jubilee Hills',
      city: 'Hyderabad',
      state: 'Telangana',
      country: 'India',
      fullAddress: 'Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033',
      coordinates: { lat: 17.4325, lng: 78.4073 }
    },
    price: 49000000,
    priceDisplay: '₹4.90 Cr',
    listingType: 'Buy',
    propertyType: 'Architectural Studio',
    bedrooms: 4,
    bathrooms: 5,
    areaSqFt: 4600,
    yearBuilt: 2024,
    featured: false,
    status: 'Available',
    heroImage: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Sculpted out of raw textured concrete and monolithic stone slabs, The Monolith Pavilion is an award-winning residence designed for contemporary art collectors. Seamless gallery walls, diffused skylights, and indoor-outdoor courtyards frame dramatic natural rock formations.',
    highlights: [
      'Museum-grade gallery lighting and temperature control',
      'Board-formed architectural concrete throughout',
      'Internal bamboo atrium open to monsoon rain',
      'Cantilevered master bedroom floating above pool',
      'Commercial grade backup generator and solar storage'
    ],
    amenities: [
      'Cantilevered Swimming Pool',
      'Private Art Gallery Wing',
      'Sub-Zero & Wolf Kitchen',
      'Home Automation by Lutron',
      'Security Vault & Safe Room'
    ],
    specifications: {
      furnishing: 'Semi-Furnished',
      parking: '4 Covered Stalls',
      facing: 'North',
      flooring: 'Seamless Microcement & Terrazzo',
      ceilingHeight: '15 Feet',
      balconyCount: 3,
      gatedCommunity: true
    },
    floorPlan: {
      imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80',
      levels: [
        {
          name: 'Ground Level',
          dimensions: '2,600 sq.ft.',
          features: ['Sculpture Foyer', 'Open Living Room', 'Dining Area', 'Show Kitchen & Prep Scullery', 'Guest Suite']
        },
        {
          name: 'Second Level',
          dimensions: '2,000 sq.ft.',
          features: ['Cantilevered Master Suite', 'Two Ensuite Family Bedrooms', 'Private Library']
        }
      ]
    },
    agentId: 'agent-2',
    viewsCount: 1650,
    enquiriesCount: 22,
    collectionIds: ['col-architectural-homes', 'col-modern-retreats']
  },
  {
    id: 'verde-villa-lonavala',
    name: 'Verde Hillside Residence',
    tagline: 'Misty hillside retreat perched over rolling Western Ghats',
    location: {
      neighborhood: 'Tungarli',
      city: 'Lonavala',
      state: 'Maharashtra',
      country: 'India',
      fullAddress: 'Old Khandala Road, Tungarli, Lonavala 410401',
      coordinates: { lat: 18.7548, lng: 73.4072 }
    },
    price: 31000000,
    priceDisplay: '₹3.10 Cr',
    listingType: 'Buy',
    propertyType: 'Modern Retreat',
    bedrooms: 3,
    bathrooms: 4,
    areaSqFt: 3100,
    yearBuilt: 2022,
    featured: false,
    status: 'Available',
    heroImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Designed as a weekend sanctuary from the frenzy of Mumbai and Pune, Verde Hillside Residence steps down a scenic slope to capture panoramic valley views and morning clouds. Featuring a heated infinity pool and warm wooden finishes.',
    highlights: [
      'Heated infinity edge pool with valley overlook',
      'Large glass conservatory for year-round lounging',
      'Fire pit terrace and barbecue station',
      'Fully landscaped alpine stone gardens'
    ],
    amenities: [
      'Heated Pool',
      'Outdoor Firepit',
      'Steam & Sauna Room',
      'Full Generator Backup'
    ],
    specifications: {
      furnishing: 'Fully Furnished',
      parking: '2 Covered Slots',
      facing: 'East',
      flooring: 'Honed Black Granite & Timber',
      ceilingHeight: '12 Feet',
      balconyCount: 3,
      gatedCommunity: true
    },
    floorPlan: {
      imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80',
      levels: [
        {
          name: 'Upper Entrance & Living',
          dimensions: '1,600 sq.ft.',
          features: ['Panoramic Deck', 'Great Room', 'Kitchen & Breakfast Nook']
        },
        {
          name: 'Lower Suite Level',
          dimensions: '1,500 sq.ft.',
          features: ['3 Ensuite Bedrooms with Private Terraces', 'Pool Deck Access']
        }
      ]
    },
    agentId: 'agent-3',
    viewsCount: 1420,
    enquiriesCount: 19,
    collectionIds: ['col-modern-retreats']
  },
  {
    id: 'the-elysian-mumbai-rent',
    name: 'The Elysian Sky Residence',
    tagline: 'High-floor furnished sanctuary in Lower Parel prime',
    location: {
      neighborhood: 'Lower Parel',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      fullAddress: 'Senapati Bapat Marg, Lower Parel, Mumbai 400013',
      coordinates: { lat: 18.9986, lng: 72.8306 }
    },
    price: 350000,
    priceDisplay: '₹3.50 L / mo',
    listingType: 'Rent',
    propertyType: 'Luxury Penthouse',
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 2200,
    yearBuilt: 2023,
    featured: false,
    status: 'Available',
    heroImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Impeccably styled by Milanese interior designers, this high-floor residence offers quiet luxury above the vibrant energy of Mumbai’s financial district. Boasts Poliform wardrobes, B&B Italia furnishings, and unobstructed city views.',
    highlights: [
      'Designer furnishings included (Poliform & Minotti)',
      'Sub-Zero refrigeration and built-in espresso bar',
      'Custom soundproof acoustic glazing',
      'Full access to luxury clubhouse and private screening room'
    ],
    amenities: [
      'Olympics-size Pool',
      'Squash Court & Gym',
      'Private Dining Club',
      '24/7 Security & Concierge'
    ],
    specifications: {
      furnishing: 'Fully Furnished',
      parking: '2 Dedicated Stalls',
      facing: 'South-East',
      flooring: 'Italian Botticino Marble',
      ceilingHeight: '11.5 Feet',
      balconyCount: 2,
      gatedCommunity: true
    },
    floorPlan: {
      imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80',
      levels: [
        {
          name: 'Flat Plate Layout',
          dimensions: '2,200 sq.ft.',
          features: ['Foyer Entry', 'Living & Dining Room', 'Kitchen with Utility', '3 Master Ensuites', 'Maid Quarter']
        }
      ]
    },
    agentId: 'agent-1',
    viewsCount: 940,
    enquiriesCount: 16,
    collectionIds: ['col-urban-residences']
  },
  {
    id: 'kalyani-estate-pune',
    name: 'Kalyani Heritage Villa',
    tagline: 'Stately colonial-modern residence nestled in Kalyani Nagar',
    location: {
      neighborhood: 'Kalyani Nagar',
      city: 'Pune',
      state: 'Maharashtra',
      country: 'India',
      fullAddress: 'Central Avenue, Kalyani Nagar, Pune 411006',
      coordinates: { lat: 18.5482, lng: 73.9030 }
    },
    price: 24000000,
    priceDisplay: '₹2.40 Cr',
    listingType: 'Buy',
    propertyType: 'Heritage Villa',
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 3200,
    yearBuilt: 2021,
    featured: false,
    status: 'Available',
    heroImage: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'An oasis of calm in Pune’s eastern prime district. Features high wood-beam ceilings, wrap-around verandahs, and a lush private perimeter of mango and frangipani trees.',
    highlights: [
      'Wrap-around ground floor verandah',
      'Private walled garden with mature trees',
      'Modern open-plan kitchen extension',
      'Independent home office suite'
    ],
    amenities: [
      'Private Garden',
      'Security Gatehouse',
      'Water Treatment Plant',
      'Dual Carport'
    ],
    specifications: {
      furnishing: 'Semi-Furnished',
      parking: '2 Covered Spaces',
      facing: 'East',
      flooring: 'Heritage Jaisalmer Stone & Teak',
      ceilingHeight: '13 Feet',
      balconyCount: 2,
      gatedCommunity: false
    },
    floorPlan: {
      imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80',
      levels: [
        {
          name: 'Ground & Upper Level',
          dimensions: '3,200 sq.ft.',
          features: ['Foyer & Verandah', 'Living Room', 'Dining Hall', 'Kitchen', '4 Bedrooms with Ensuites']
        }
      ]
    },
    agentId: 'agent-3',
    viewsCount: 1120,
    enquiriesCount: 15,
    collectionIds: ['col-modern-retreats']
  },
  {
    id: 'prime-commercial-yield-gurugram',
    name: 'The Lumina Plaza Asset',
    tagline: 'Prime Grade-A commercial asset with locked 9-year institutional lease',
    location: {
      neighborhood: 'Golf Course Extension',
      city: 'Delhi NCR',
      state: 'Haryana',
      country: 'India',
      fullAddress: 'Golf Course Extension Road, Gurugram 122002',
      coordinates: { lat: 28.4112, lng: 77.0862 }
    },
    price: 68000000,
    priceDisplay: '₹6.80 Cr',
    listingType: 'Invest',
    propertyType: 'Architectural Studio',
    bedrooms: 0,
    bathrooms: 4,
    areaSqFt: 5200,
    yearBuilt: 2023,
    featured: false,
    status: 'Available',
    heroImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'An exceptional passive income vehicle producing 8.6% net rental yield, pre-leased to a Fortune 500 tech tenant with a 5-year lock-in and 15% escalation clause every 3 years. LEED Platinum rated infrastructure.',
    highlights: [
      '8.6% net in-place rental yield',
      'Fortune 500 global tenant with 9-year master lease',
      'LEED Platinum green building certification',
      'Full property management handled by JLL'
    ],
    amenities: [
      'Triple-height Grand Atrium',
      'High-Speed Schindler Elevators',
      '100% Dual Grid Power Redundancy',
      'Multi-level Basement Parking'
    ],
    specifications: {
      furnishing: 'Fully Furnished',
      parking: '8 Reserved Parking Bays',
      facing: 'North-East',
      flooring: 'Commercial Grade Raised Flooring',
      ceilingHeight: '14 Feet',
      balconyCount: 0,
      gatedCommunity: true
    },
    floorPlan: {
      imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80',
      levels: [
        {
          name: 'Floor Plate Unit 701-704',
          dimensions: '5,200 sq.ft.',
          features: ['Executive Boardrooms', 'Open Collaboration Desks', 'Server Room', 'Private Cafeteria']
        }
      ]
    },
    agentId: 'agent-4',
    viewsCount: 2310,
    enquiriesCount: 37,
    collectionIds: ['col-investment-properties']
  },
  {
    id: 'marina-promenade-goa-rent',
    name: 'Casa do Rio Waterfront',
    tagline: 'Serene river-facing villa with private pontoon on the Chapora river',
    location: {
      neighborhood: 'Siolim',
      city: 'Goa',
      state: 'Goa',
      country: 'India',
      fullAddress: 'Siolim Riverbank, Siolim, Goa 403517',
      coordinates: { lat: 15.6267, lng: 73.7663 }
    },
    price: 250000,
    priceDisplay: '₹2.50 L / mo',
    listingType: 'Rent',
    propertyType: 'Waterfront Estate',
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 2800,
    yearBuilt: 2022,
    featured: false,
    status: 'Available',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Wake up to fishermen boats gliding across the Chapora River. Casa do Rio is an authentic yet modern riverside home with open-air baths, a salt-water infinity pool, and sunset deck.',
    highlights: [
      'Direct Chapora river frontage with private kayak dock',
      'Saltwater plunge pool overlooking water',
      'Daily housekeeping and gardener service included',
      'High-speed Starlink internet installed'
    ],
    amenities: [
      'Private Dock',
      'Plunge Pool',
      'High Speed Starlink Internet',
      'Outdoor Dining Deck'
    ],
    specifications: {
      furnishing: 'Fully Furnished',
      parking: '2 Car Spaces',
      facing: 'North-West',
      flooring: 'Hand-poured Grey Oxide',
      ceilingHeight: '14 Feet',
      balconyCount: 2,
      gatedCommunity: false
    },
    floorPlan: {
      imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80',
      levels: [
        {
          name: 'River House Single Level',
          dimensions: '2,800 sq.ft.',
          features: ['Open River Lounge', 'Eat-In Kitchen', '3 Riverfront Master Suites', 'Sunset Deck']
        }
      ]
    },
    agentId: 'agent-1',
    viewsCount: 1300,
    enquiriesCount: 21,
    collectionIds: ['col-coastal-living', 'col-modern-retreats']
  },
  {
    id: 'bavdhan-modernist-pune',
    name: 'Bavdhan Forest Pavilion',
    tagline: 'Glasshouse sanctuary bordered by NDA protected bio-reserve',
    location: {
      neighborhood: 'Bavdhan Hills',
      city: 'Pune',
      state: 'Maharashtra',
      country: 'India',
      fullAddress: 'Hills Road, Bavdhan, Pune 411021',
      coordinates: { lat: 18.5144, lng: 73.7782 }
    },
    price: 34000000,
    priceDisplay: '₹3.40 Cr',
    listingType: 'Buy',
    propertyType: 'Private Residence',
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 3850,
    yearBuilt: 2024,
    featured: false,
    status: 'Available',
    heroImage: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Bordering the protected verdant hills of Bavdhan, this glasshouse residence is a study in peaceful architectural simplicity. Features cantilevered steel frames, natural black granite, and private internal forest courtyards.',
    highlights: [
      'Zero-obstruction views of protected forest reserve',
      'Private temperature-controlled lap pool',
      'Schüco automated thermal sliding glass systems',
      'Dedicated basement gym and media room'
    ],
    amenities: [
      'Lap Pool',
      'Private Gym & Spa',
      'Home Theatre',
      'EV Carport'
    ],
    specifications: {
      furnishing: 'Semi-Furnished',
      parking: '3 Car Bays',
      facing: 'South-East',
      flooring: 'Flamed Granite & White Oak',
      ceilingHeight: '13.5 Feet',
      balconyCount: 3,
      gatedCommunity: true
    },
    floorPlan: {
      imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80',
      levels: [
        {
          name: 'Ground Level & Courtyard',
          dimensions: '2,200 sq.ft.',
          features: ['Glass Living Room', 'Island Kitchen', 'Forest View Dining', 'Guest Suite']
        },
        {
          name: 'Upper Private Level',
          dimensions: '1,650 sq.ft.',
          features: ['Primary Master Suite with Forest Balcony', 'Two Children Ensuite Bedrooms', 'Family Lounge']
        }
      ]
    },
    agentId: 'agent-3',
    viewsCount: 1540,
    enquiriesCount: 20,
    collectionIds: ['col-modern-retreats', 'col-architectural-homes']
  }
];
