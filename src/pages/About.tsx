import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Compass, Award, Building, Users, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutProps {
  onNavigate: (path: string) => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  const { agents } = useApp();

  return (
    <div className="space-y-20 sm:space-y-28 pb-20">
      {/* Hero */}
      <section className="pt-32 pb-16 bg-[#FAF9F5] border-b border-[#E0DDD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center space-y-6">
          <span className="text-xs font-semibold tracking-widest text-[#846847] uppercase">
            The Avenza Philosophy
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#18191B] font-light leading-tight">
            We represent properties that elevate human experience.
          </h1>
          <p className="text-base sm:text-lg text-[#5B5D68] leading-relaxed font-light">
            Founded on the principle that exceptional architecture transforms daily life, Avenza is a private real estate advisory uniting collectors, investors, and homeowners with India’s most refined residential creations.
          </p>
        </div>
      </section>

      {/* Pillars of Integrity */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#EBF1ED] text-[#2C4334] flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl text-[#18191B] font-light">
              Architectural Curation
            </h3>
            <p className="text-xs text-[#5B5D68] leading-relaxed">
              We reject mass-market homogeny. Every home on our platform is hand-selected for its spatial integrity, light study, cross-ventilation, and authentic material composition.
            </p>
          </div>

          <div className="p-8 bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#F4F2EB] text-[#846847] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl text-[#18191B] font-light">
              Absolute Title Clearance
            </h3>
            <p className="text-xs text-[#5B5D68] leading-relaxed">
              Discreet acquisitions demand ironclad certainty. Our legal partners verify municipal approvals, RERA compliance, encumbrance certificates, and heritage bylaws before any public offering.
            </p>
          </div>

          <div className="p-8 bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#FAF9F5] border border-[#D0CCC0] text-[#18191B] flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl text-[#18191B] font-light">
              Discreet Advisory
            </h3>
            <p className="text-xs text-[#5B5D68] leading-relaxed">
              High-profile principals and family offices trust our team for off-market access, confidential negotiations, and bespoke property management representation.
            </p>
          </div>
        </div>
      </section>

      {/* Metrics Banner */}
      <section className="bg-[#141517] text-[#FAF9F5] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="font-serif text-4xl sm:text-5xl text-[#FAF9F5] font-light">₹2,400 Cr+</div>
              <div className="text-xs text-[#8D909D] uppercase tracking-wider">Transactions Advised</div>
            </div>
            <div className="space-y-2">
              <div className="font-serif text-4xl sm:text-5xl text-[#FAF9F5] font-light">12+</div>
              <div className="text-xs text-[#8D909D] uppercase tracking-wider">Luxury Corridors</div>
            </div>
            <div className="space-y-2">
              <div className="font-serif text-4xl sm:text-5xl text-[#FAF9F5] font-light">480+</div>
              <div className="text-xs text-[#8D909D] uppercase tracking-wider">Curated Estates</div>
            </div>
            <div className="space-y-2">
              <div className="font-serif text-4xl sm:text-5xl text-[#FAF9F5] font-light">94%</div>
              <div className="text-xs text-[#8D909D] uppercase tracking-wider">Client Retention</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold tracking-widest text-[#846847] uppercase">
              Leadership
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#18191B] font-light mt-1">
              Senior Advisory Directors
            </h2>
          </div>

          <button
            onClick={() => onNavigate('/agents')}
            className="text-xs font-semibold uppercase tracking-wider text-[#18191B] hover:text-[#846847] flex items-center gap-1.5"
          >
            <span>All Advisors</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {agents.map((agent) => (
            <div
              key={agent.id}
              onClick={() => onNavigate(`/agents/${agent.id}`)}
              className="cursor-pointer group bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl p-5 space-y-3 hover:shadow-md transition-all"
            >
              <img
                src={agent.avatar}
                alt={agent.name}
                className="w-full aspect-square rounded-xl object-cover"
              />
              <div>
                <h4 className="font-serif text-lg text-[#18191B] font-light group-hover:text-[#846847] transition-colors">
                  {agent.name}
                </h4>
                <p className="text-[11px] text-[#71737D]">{agent.role}</p>
                <p className="text-[10px] text-[#846847] font-medium mt-0.5">{agent.specialty}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
