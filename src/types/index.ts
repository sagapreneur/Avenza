export type ListingType = 'Buy' | 'Rent' | 'Invest';

export type PropertyType = 
  | 'Private Residence'
  | 'Luxury Penthouse'
  | 'Heritage Villa'
  | 'Waterfront Estate'
  | 'Architectural Studio'
  | 'Modern Retreat';

export interface Property {
  id: string;
  name: string;
  tagline: string;
  location: {
    neighborhood: string;
    city: string;
    state: string;
    country: string;
    fullAddress: string;
    coordinates: { lat: number; lng: number };
  };
  price: number; // in INR (Rupees)
  priceDisplay: string; // e.g. "₹2.85 Cr" or "₹1.75 L / mo"
  listingType: ListingType;
  propertyType: PropertyType;
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  yearBuilt: number;
  featured?: boolean;
  status: 'Available' | 'Under Offer' | 'Reserved' | 'Off-Market';
  heroImage: string;
  galleryImages: string[];
  description: string;
  highlights: string[];
  amenities: string[];
  specifications: {
    furnishing: 'Fully Furnished' | 'Semi-Furnished' | 'Unfurnished';
    parking: string;
    facing: 'North' | 'East' | 'North-East' | 'West' | 'South' | 'South-East' | 'North-West' | 'South-West';
    flooring: string;
    ceilingHeight: string;
    balconyCount: number;
    gatedCommunity: boolean;
  };
  floorPlan: {
    imageUrl: string;
    levels: {
      name: string;
      dimensions: string;
      features: string[];
    }[];
  };
  agentId: string;
  viewsCount: number;
  enquiriesCount: number;
  collectionIds: string[];
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  specialty: string;
  locations: string[];
  experienceYears: number;
  propertiesCount: number;
  phone: string;
  email: string;
  avatar: string;
  bio: string;
  languages: string[];
  rating: number;
  reviewCount: number;
}

export interface Collection {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  coverImage: string;
  accentColor?: string;
  propertyCount: number;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: 'Architecture' | 'Market Insights' | 'Design & Living' | 'Investment' | 'City Guides';
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readingTime: string;
  coverImage: string;
  content: {
    introduction: string;
    sections: {
      heading: string;
      body: string;
      quote?: string;
    }[];
    conclusion: string;
  };
  tags: string[];
}

export interface VisitAppointment {
  id: string;
  propertyId: string;
  propertyName: string;
  propertyLocation: string;
  propertyImage: string;
  agentId: string;
  agentName: string;
  agentAvatar: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g. "11:00 AM"
  type: 'In-Person Private Tour' | 'Virtual Video Walkthrough' | 'Architectural Advisory';
  status: 'Upcoming' | 'Completed' | 'Cancelled' | 'Rescheduled';
  notes?: string;
  createdAt: string;
}

export interface Enquiry {
  id: string;
  propertyId?: string;
  propertyName?: string;
  propertyImage?: string;
  agentId?: string;
  agentName?: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  enquiryType: 'Buy' | 'Rent' | 'Sell' | 'Invest' | 'Partnership' | 'General';
  message: string;
  status: 'New' | 'In Progress' | 'Responded' | 'Closed';
  date: string;
  priority: 'Low' | 'Medium' | 'High' | 'VIP';
}

export interface CRMLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  propertyInterest: string;
  budget: string;
  source: 'Website Enquiry' | 'Direct Referral' | 'Private Portal' | 'Open Residence';
  status: 'New Lead' | 'Contacted' | 'Viewing Scheduled' | 'Tour Scheduled' | 'Negotiation' | 'Closed Won' | 'Closed / Acquired' | 'Archived';
  lastContactDate: string;
  assignedAgent: string;
  notes: string;
}

export interface CRMMessage {
  id: string;
  senderName: string;
  senderAvatar: string;
  senderRole: 'Client' | 'Agent' | 'Consultant';
  recipientName: string;
  propertyTitle?: string;
  subject: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  thread: {
    id: string;
    sender: string;
    text: string;
    time: string;
    isUser: boolean;
  }[];
}

export interface SearchFilterState {
  keyword: string;
  city: string;
  listingType: ListingType | 'All';
  propertyType: PropertyType | 'All';
  minPrice: number;
  maxPrice: number;
  bedrooms: number | 'Any';
  bathrooms: number | 'Any';
  furnished: 'All' | 'Fully Furnished' | 'Semi-Furnished' | 'Unfurnished';
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'area-desc' | 'newest';
  amenities: string[];
}
