import React from 'react';
import { ArrowUpRight, MapPin, Mail, Phone, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#141517] text-[#FAF9F5] pt-20 pb-28 sm:pb-16 border-t border-[#25272B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Tagline & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#25272B]">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#FAF9F5] text-[#141517] flex items-center justify-center font-serif text-lg font-medium">
                A
              </div>
              <span className="font-serif text-2xl tracking-[0.25em] font-medium">
                AVENZA
              </span>
            </div>
            <p className="font-serif text-3xl sm:text-4xl text-[#EAE7DF] font-light leading-tight">
              Find a place worth coming home to.
            </p>
            <p className="text-sm text-[#8D909D] max-w-lg leading-relaxed pt-2">
              A private real estate and architectural advisory dedicated to rare residential estates, coastal pavilions, and high-yield urban assets. Curated with uncompromising aesthetic discretion.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="bg-[#1C1E22] p-6 sm:p-8 rounded-2xl border border-[#2F3136]">
              <span className="text-[11px] font-semibold tracking-widest text-[#B79D7D] uppercase">
                Private Journal Dispatch
              </span>
              <h4 className="text-lg font-serif text-[#FAF9F5] mt-1 font-normal">
                Receive private off-market listings & architectural critiques
              </h4>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Thank you. You have been enrolled in the private Avenza dispatch.');
                }}
                className="mt-4 flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter private email address"
                  className="flex-1 bg-[#141517] border border-[#3A3D44] rounded-xl px-4 py-3 text-sm text-[#FAF9F5] placeholder-[#71737D] focus:outline-none focus:border-[#B79D7D]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#B79D7D] hover:bg-[#D4C5B3] text-[#141517] text-xs font-bold uppercase tracking-widest rounded-xl transition-colors whitespace-nowrap"
                >
                  Join Dispatch
                </button>
              </form>
              <p className="text-[11px] text-[#71737D] mt-2.5 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B79D7D]" />
                Zero spam. Strict client privacy guaranteed.
              </p>
            </div>
          </div>
        </div>

        {/* Middle Navigation & Regional Offices */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 py-16 border-b border-[#25272B] text-xs">
          {/* Navigation */}
          <div>
            <h5 className="font-semibold text-[#FAF9F5] tracking-widest uppercase mb-4 text-[11px]">
              Portfolios
            </h5>
            <ul className="space-y-2.5 text-[#8D909D]">
              <li>
                <button onClick={() => onNavigate('/properties')} className="hover:text-white transition-colors">
                  All Properties
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/collections/modern-retreats')} className="hover:text-white transition-colors">
                  Modern Retreats
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/collections/urban-residences')} className="hover:text-white transition-colors">
                  Urban Sky Villas
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/collections/coastal-living')} className="hover:text-white transition-colors">
                  Coastal & Waterfront
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/collections/investment-properties')} className="hover:text-white transition-colors">
                  High-Yield Assets
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-[#FAF9F5] tracking-widest uppercase mb-4 text-[11px]">
              Advisory
            </h5>
            <ul className="space-y-2.5 text-[#8D909D]">
              <li>
                <button onClick={() => onNavigate('/agents')} className="hover:text-white transition-colors">
                  Property Advisors
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/about')} className="hover:text-white transition-colors">
                  Avenza Philosophy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/journal')} className="hover:text-white transition-colors">
                  The Editorial Journal
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/contact')} className="hover:text-white transition-colors">
                  Private Office & Inquiries
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/account')} className="hover:text-white transition-colors">
                  Client Portal
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-[#FAF9F5] tracking-widest uppercase mb-4 text-[11px]">
              Mumbai & Pune
            </h5>
            <div className="space-y-2 text-[#8D909D] leading-relaxed">
              <p className="text-white font-medium">Worli Sea Face</p>
              <p>Level 24, Tower One, Mumbai 400018</p>
              <p className="text-white font-medium mt-3">Koregaon Park</p>
              <p>Lane 7, Koregaon Park, Pune 411001</p>
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-[#FAF9F5] tracking-widest uppercase mb-4 text-[11px]">
              Bengaluru & Goa
            </h5>
            <div className="space-y-2 text-[#8D909D] leading-relaxed">
              <p className="text-white font-medium">Indiranagar</p>
              <p>100ft Road Sanctuary, Bengaluru 560038</p>
              <p className="text-white font-medium mt-3">Assagao Village</p>
              <p>Badem Road, North Goa 403507</p>
            </div>
          </div>

          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <h5 className="font-semibold text-[#FAF9F5] tracking-widest uppercase mb-4 text-[11px]">
              CRM & Management
            </h5>
            <p className="text-[#8D909D] text-[11px] leading-relaxed mb-3">
              Internal advisor CRM console for leads, appointments, and inventory.
            </p>
            <button
              onClick={() => onNavigate('/dashboard')}
              className="w-full py-2.5 px-3 bg-[#24262B] hover:bg-[#32353B] border border-[#3A3D44] rounded-xl text-[11px] font-semibold tracking-wider uppercase text-white transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Advisor CRM</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#B79D7D]" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71737D]">
          <div>
            © {new Date().getFullYear()} AVENZA Real Estate Private Limited. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate('/about')}>
              Privacy Protocol
            </span>
            <span className="hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate('/about')}>
              Terms of Representation
            </span>
            <span className="hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate('/contact')}>
              RERA Disclosures
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
