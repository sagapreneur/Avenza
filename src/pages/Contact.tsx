import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Phone, MapPin, Clock, ShieldCheck, Check, Send } from 'lucide-react';

interface ContactProps {
  onNavigate: (path: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onNavigate }) => {
  const { addEnquiry, addToast } = useApp();

  const [type, setType] = useState<'Buy' | 'Rent' | 'Sell' | 'Invest' | 'Partnership'>('Buy');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Mumbai');
  const [budget, setBudget] = useState('₹5 Cr - ₹15 Cr');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addEnquiry({
      name,
      email,
      phone,
      type,
      location,
      budget,
      message,
      status: 'Received'
    });
    setSubmitted(true);
    addToast('success', 'Enquiry Submitted', 'Our senior advisory director will contact you within 4 business hours.');
  };

  const offices = [
    {
      city: 'Mumbai',
      area: 'Worli Sea Face',
      address: 'Level 24, Tower One, Worli Sea Face, Mumbai 400018',
      phone: '+91 22 6890 1200',
      email: 'mumbai@avenza.com',
      hours: 'Mon – Sat: 9:00 AM – 7:00 PM'
    },
    {
      city: 'Pune',
      area: 'Koregaon Park',
      address: 'Lane 7, North Main Road, Koregaon Park, Pune 411001',
      phone: '+91 20 4910 8820',
      email: 'pune@avenza.com',
      hours: 'Mon – Sat: 9:30 AM – 6:30 PM'
    },
    {
      city: 'Bengaluru',
      area: 'Indiranagar',
      address: '100ft Road Sanctuary, Indiranagar, Bengaluru 560038',
      phone: '+91 80 4120 7700',
      email: 'bengaluru@avenza.com',
      hours: 'Mon – Sat: 9:00 AM – 7:00 PM'
    },
    {
      city: 'Goa',
      area: 'Assagao & Coastal',
      address: 'Badem Road Pavilion, Assagao, North Goa 403507',
      phone: '+91 832 291 4050',
      email: 'goa@avenza.com',
      hours: 'Mon – Sun: 10:00 AM – 6:00 PM'
    }
  ];

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="max-w-3xl">
        <span className="text-xs font-semibold tracking-widest text-[#846847] uppercase">
          Private Office & Advisory
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#18191B] font-light mt-1">
          Initiate a Confidential Inquiry
        </h1>
        <p className="text-sm text-[#5B5D68] mt-2 leading-relaxed font-light">
          Whether you are acquiring a flagship architectural residence, listing an off-market estate, or structuring a private portfolio, our senior directors ensure complete discretion.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Form Column */}
        <div className="lg:col-span-7 bg-[#FAF9F5] border border-[#E0DDD2] rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#EBF1ED] text-[#2C4334] flex items-center justify-center mx-auto">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-3xl text-[#18191B] font-light">
                Inquiry Received
              </h3>
              <p className="text-xs sm:text-sm text-[#5B5D68] max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-[#18191B]">{name}</span>. An Avenza Senior Partner has been assigned to review your inquiry and will connect discreetly via {email || phone}.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="px-6 py-2.5 bg-[#18191B] text-[#FAF9F5] text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-[#2C2D30] transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Type selection pills */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4B4D54] mb-2">
                  Nature of Advisory Required
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {(['Buy', 'Rent', 'Sell', 'Invest', 'Partnership'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      className={`py-2 text-xs font-semibold uppercase tracking-wider rounded-xl border transition-all ${
                        type === t
                          ? 'bg-[#18191B] text-[#FAF9F5] border-[#18191B] shadow-sm'
                          : 'bg-white text-[#5B5D68] border-[#E0DDD2] hover:border-[#846847]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4B4D54] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikramaditya Singhania"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white border border-[#E0DDD2] rounded-xl px-4 py-2.5 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4B4D54] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. vikram@singhania.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white border border-[#E0DDD2] rounded-xl px-4 py-2.5 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4B4D54] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98200 00000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white border border-[#E0DDD2] rounded-xl px-4 py-2.5 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4B4D54] mb-1.5">
                    Preferred Location
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-white border border-[#E0DDD2] rounded-xl px-3 py-2.5 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
                  >
                    <option value="Mumbai">Mumbai (Worli, Bandra, Juhu)</option>
                    <option value="Pune">Pune (Koregaon Park, KP Annexe)</option>
                    <option value="Goa">Goa (Assagao, Siolim, Anjuna)</option>
                    <option value="Bengaluru">Bengaluru (Indiranagar, Sadashivanagar)</option>
                    <option value="Alibaug">Alibaug / Mandwa Waterfront</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4B4D54] mb-1.5">
                    Target Budget
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-white border border-[#E0DDD2] rounded-xl px-3 py-2.5 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
                  >
                    <option value="₹3 Cr - ₹7 Cr">₹3 Cr - ₹7 Cr</option>
                    <option value="₹7 Cr - ₹15 Cr">₹7 Cr - ₹15 Cr</option>
                    <option value="₹15 Cr - ₹35 Cr">₹15 Cr - ₹35 Cr</option>
                    <option value="₹35 Cr+">₹35 Cr+ (Ultra High Net Worth)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4B4D54] mb-1.5">
                  Specific Requirements or Property Preferences
                </label>
                <textarea
                  rows={4}
                  placeholder="Outline architectural style, minimum bedrooms, privacy preferences, or target timeline..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white border border-[#E0DDD2] rounded-xl p-4 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-[#18191B] hover:bg-[#2C2D30] text-[#FAF9F5] text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5 text-[#B79D7D]" />
                  <span>Transmit Confidential Inquiry</span>
                </button>
              </div>

              <p className="text-[11px] text-[#71737D] flex items-center justify-center gap-1.5 text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-[#846847]" />
                All transmissions are protected under strict Non-Disclosure Protocols.
              </p>
            </form>
          )}
        </div>

        {/* Regional Offices Column */}
        <div className="lg:col-span-5 space-y-6">
          <span className="text-xs font-semibold tracking-widest text-[#846847] uppercase block">
            Regional Advisory Offices
          </span>

          <div className="space-y-4">
            {offices.map((office) => (
              <div
                key={office.city}
                className="p-5 bg-white border border-[#E0DDD2] rounded-2xl space-y-2 hover:border-[#846847] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-xl text-[#18191B] font-light">
                    {office.city} — {office.area}
                  </h4>
                </div>

                <div className="flex items-start gap-2 text-xs text-[#5B5D68]">
                  <MapPin className="w-3.5 h-3.5 text-[#846847] shrink-0 mt-0.5" />
                  <span>{office.address}</span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-[#18191B] pt-2 border-t border-[#E0DDD2]">
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3 h-3 text-[#846847]" />
                    <span>{office.phone}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-[#846847]" />
                    <span>{office.hours}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
