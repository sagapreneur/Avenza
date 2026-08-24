import React from 'react';
import { useApp } from '../context/AppContext';
import { PropertyCard } from '../components/property/PropertyCard';
import { Mail, Phone, MapPin, Award, Star, ArrowRight, ArrowLeft, Calendar, ShieldCheck } from 'lucide-react';

interface AgentsProps {
  onNavigate: (path: string) => void;
}

export const Agents: React.FC<AgentsProps> = ({ onNavigate }) => {
  const { agents } = useApp();

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="max-w-2xl">
        <span className="text-xs font-semibold tracking-widest text-[#846847] uppercase">
          Private Client Advisory
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#18191B] font-light mt-1">
          Property Advisors
        </h1>
        <p className="text-sm text-[#5B5D68] mt-2 leading-relaxed">
          Discreet representation by experienced architectural advisors and capital market directors across India’s premier luxury corridors.
        </p>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {agents.map((agent) => (
          <div
            key={agent.id}
            onClick={() => onNavigate(`/agents/${agent.id}`)}
            className="group cursor-pointer bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between space-y-6"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <img
                src={agent.avatar}
                alt={agent.name}
                className="w-24 h-24 rounded-2xl object-cover border border-[#D0CCC0] flex-shrink-0 group-hover:scale-105 transition-transform"
              />
              <div className="space-y-1.5 flex-1 min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#846847] block">
                  {agent.role}
                </span>
                <h3 className="font-serif text-2xl text-[#18191B] font-light group-hover:text-[#846847] transition-colors">
                  {agent.name}
                </h3>
                <p className="text-xs text-[#5B5D68] font-medium">{agent.specialty}</p>

                <div className="flex items-center gap-1.5 text-xs text-[#71737D] pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#846847]" />
                  <span>{agent.locations.join(' · ')}</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#5B5D68] leading-relaxed line-clamp-3">
              {agent.bio}
            </p>

            {/* Quick Metrics & Actions */}
            <div className="pt-4 border-t border-[#E0DDD2] flex items-center justify-between text-xs">
              <div className="flex items-center gap-4 text-[#71737D]">
                <div>
                  <span className="font-semibold text-[#18191B]">{agent.experienceYears} Years</span> Exp.
                </div>
                <div>
                  <span className="font-semibold text-[#18191B]">{agent.propertiesCount}</span> Residences
                </div>
              </div>

              <div className="flex items-center gap-1 font-semibold uppercase tracking-wider text-[#18191B] group-hover:text-[#846847]">
                <span>Advisor Profile</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

interface AgentDetailProps {
  agentId: string;
  onNavigate: (path: string) => void;
}

export const AgentDetail: React.FC<AgentDetailProps> = ({ agentId, onNavigate }) => {
  const { agents, properties, openScheduleModal } = useApp();
  const agent = agents.find(a => a.id === agentId) || agents[0];

  const representedProperties = properties.filter(p => p.agentId === agent.id);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <button
        onClick={() => onNavigate('/agents')}
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5B5D68] hover:text-[#18191B] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Advisors</span>
      </button>

      {/* Advisor Dossier Card */}
      <div className="bg-[#FAF9F5] border border-[#E0DDD2] rounded-3xl p-8 sm:p-12 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4">
            <img
              src={agent.avatar}
              alt={agent.name}
              className="w-full aspect-[4/5] rounded-2xl object-cover border border-[#D0CCC0] shadow-md"
            />
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div>
              <span className="text-xs font-semibold tracking-widest text-[#846847] uppercase">
                {agent.role}
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl text-[#18191B] font-light mt-1">
                {agent.name}
              </h1>
              <p className="text-sm text-[#5B5D68] font-medium mt-1">
                Specialty: {agent.specialty}
              </p>
            </div>

            <p className="text-sm text-[#4B4D54] leading-relaxed">
              {agent.bio}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#E0DDD2] text-xs">
              <div>
                <span className="text-[#71737D] uppercase tracking-wider block text-[10px]">Experience</span>
                <span className="font-serif text-2xl font-light text-[#18191B]">{agent.experienceYears} Years</span>
              </div>
              <div>
                <span className="text-[#71737D] uppercase tracking-wider block text-[10px]">Represented</span>
                <span className="font-serif text-2xl font-light text-[#18191B]">{agent.propertiesCount} Estates</span>
              </div>
              <div>
                <span className="text-[#71737D] uppercase tracking-wider block text-[10px]">Client Rating</span>
                <span className="font-serif text-2xl font-light text-[#18191B]">{agent.rating} / 5.0</span>
              </div>
              <div>
                <span className="text-[#71737D] uppercase tracking-wider block text-[10px]">Languages</span>
                <span className="font-medium text-[#18191B] block mt-1">{agent.languages.join(', ')}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => openScheduleModal()}
                className="px-6 py-3 bg-[#18191B] text-[#FAF9F5] text-xs font-semibold tracking-widest uppercase rounded-xl hover:bg-[#2C2D30] transition-colors flex items-center gap-2"
              >
                <Calendar className="w-3.5 h-3.5 text-[#B79D7D]" />
                <span>Book Consultation with {agent.name.split(' ')[0]}</span>
              </button>

              <a
                href={`mailto:${agent.email}`}
                className="px-5 py-3 bg-white border border-[#E0DDD2] text-[#18191B] text-xs font-semibold tracking-wider uppercase rounded-xl hover:bg-[#F4F2EB] transition-colors flex items-center gap-2"
              >
                <Mail className="w-3.5 h-3.5 text-[#846847]" />
                <span>{agent.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Properties represented by this advisor */}
      <div className="space-y-8">
        <div>
          <span className="text-xs font-semibold tracking-widest text-[#846847] uppercase">
            Exclusive Listings
          </span>
          <h2 className="font-serif text-3xl text-[#18191B] font-light mt-1">
            Properties Represented by {agent.name}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {representedProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onNavigate={onNavigate}
              variant="standard"
            />
          ))}
        </div>
      </div>
    </div>
  );
};
