import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  User,
  Calendar,
  MessageSquare,
  Heart,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Edit2,
  Trash2
} from 'lucide-react';

interface AccountProps {
  initialTab?: 'overview' | 'enquiries' | 'visits' | 'profile';
  onNavigate: (path: string) => void;
}

export const Account: React.FC<AccountProps> = ({ initialTab = 'overview', onNavigate }) => {
  const { userProfile, updateProfile, appointments, enquiries, savedPropertyIds, cancelAppointment, addToast } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'enquiries' | 'visits' | 'profile'>(initialTab);

  // Profile edit state
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [phone, setPhone] = useState(userProfile.phone);
  const [city, setCity] = useState(userProfile.city);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, email, phone, city });
    addToast('success', 'Profile Updated', 'Your client portal information has been saved.');
  };

  const handleCancelVisit = (id: string) => {
    if (window.confirm('Are you sure you want to cancel this scheduled property tour?')) {
      cancelAppointment(id);
    }
  };

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Client Portal Header */}
      <div className="bg-[#FAF9F5] border border-[#E0DDD2] rounded-3xl p-6 sm:p-10 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-[#18191B] text-[#FAF9F5] flex items-center justify-center font-serif text-2xl font-light">
            {userProfile.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#846847]">
                Private Client Portal
              </span>
              <span className="px-2 py-0.5 bg-[#EBF1ED] text-[#2C4334] text-[9px] font-bold rounded uppercase">
                Verified
              </span>
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl text-[#18191B] font-light mt-0.5">
              {userProfile.name}
            </h1>
            <p className="text-xs text-[#71737D] mt-0.5">{userProfile.email} · {userProfile.city}</p>
          </div>
        </div>

        {/* Quick Tabs */}
        <div className="flex items-center gap-1.5 bg-[#F4F2EB] p-1.5 rounded-2xl border border-[#E0DDD2] self-start md:self-auto overflow-x-auto max-w-full">
          {[
            { key: 'overview', label: 'Overview', icon: User },
            { key: 'visits', label: `Visits (${appointments.length})`, icon: Calendar },
            { key: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: MessageSquare },
            { key: 'profile', label: 'Profile Settings', icon: Edit2 }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === tab.key
                  ? 'bg-[#18191B] text-[#FAF9F5] shadow-sm'
                  : 'text-[#5B5D68] hover:text-[#18191B]'
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 1. OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div
              onClick={() => setActiveTab('visits')}
              className="p-6 bg-white border border-[#E0DDD2] rounded-2xl cursor-pointer hover:border-[#846847] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#71737D]">Scheduled Tours</span>
                <Calendar className="w-4 h-4 text-[#846847]" />
              </div>
              <div className="font-serif text-3xl text-[#18191B] font-light mt-2">
                {appointments.length}
              </div>
              <p className="text-[11px] text-[#5B5D68] mt-1">
                {appointments.filter(a => a.status === 'Upcoming').length} upcoming in-person visits
              </p>
            </div>

            <div
              onClick={() => setActiveTab('enquiries')}
              className="p-6 bg-white border border-[#E0DDD2] rounded-2xl cursor-pointer hover:border-[#846847] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#71737D]">Active Inquiries</span>
                <MessageSquare className="w-4 h-4 text-[#846847]" />
              </div>
              <div className="font-serif text-3xl text-[#18191B] font-light mt-2">
                {enquiries.length}
              </div>
              <p className="text-[11px] text-[#5B5D68] mt-1">
                Direct advisory transmissions
              </p>
            </div>

            <div
              onClick={() => onNavigate('/saved')}
              className="p-6 bg-white border border-[#E0DDD2] rounded-2xl cursor-pointer hover:border-[#846847] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#71737D]">Saved Residences</span>
                <Heart className="w-4 h-4 text-[#846847]" />
              </div>
              <div className="font-serif text-3xl text-[#18191B] font-light mt-2">
                {savedPropertyIds.length}
              </div>
              <p className="text-[11px] text-[#5B5D68] mt-1">
                Bookmarked in private shortlist
              </p>
            </div>
          </div>

          {/* Upcoming Tours Section */}
          <div className="bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl text-[#18191B] font-light">
                Upcoming Residence Visits
              </h3>
              <button
                onClick={() => setActiveTab('visits')}
                className="text-xs font-semibold uppercase tracking-wider text-[#846847] hover:text-[#18191B]"
              >
                View All
              </button>
            </div>

            {appointments.length > 0 ? (
              <div className="space-y-3">
                {appointments.slice(0, 2).map((apt) => (
                  <div
                    key={apt.id}
                    className="p-4 bg-white border border-[#E0DDD2] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      {apt.propertyImage && (
                        <img
                          src={apt.propertyImage}
                          alt={apt.propertyName}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                      )}
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                            apt.status === 'Upcoming' ? 'bg-[#EBF1ED] text-[#2C4334]' : 'bg-[#F4F2EB] text-[#71737D]'
                          }`}>
                            {apt.status}
                          </span>
                          <span className="text-xs text-[#71737D]">{apt.type}</span>
                        </div>
                        <h4 className="font-serif text-lg text-[#18191B] font-light mt-0.5">{apt.propertyName}</h4>
                        <div className="text-xs text-[#5B5D68] flex items-center gap-3 mt-1">
                          <span className="flex items-center gap-1 font-medium text-[#846847]">
                            <Calendar className="w-3.5 h-3.5" />
                            {apt.date} at {apt.time}
                          </span>
                          <span>Advisor: {apt.agentName}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button
                        onClick={() => onNavigate(`/properties/${apt.propertyId}`)}
                        className="px-3 py-1.5 bg-[#F4F2EB] hover:bg-[#18191B] hover:text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors"
                      >
                        View Residence
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#71737D]">You have no upcoming tours scheduled.</p>
            )}
          </div>
        </div>
      )}

      {/* 2. VISITS TAB */}
      {activeTab === 'visits' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl text-[#18191B] font-light">
              Your Scheduled Private Tours
            </h2>
            <button
              onClick={() => onNavigate('/properties')}
              className="text-xs font-semibold uppercase tracking-wider text-[#18191B] hover:text-[#846847]"
            >
              + Schedule Another Visit
            </button>
          </div>

          {appointments.length > 0 ? (
            <div className="space-y-4">
              {appointments.map((apt) => (
                <div
                  key={apt.id}
                  className="p-6 bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex items-start gap-4">
                    {apt.propertyImage && (
                      <img
                        src={apt.propertyImage}
                        alt={apt.propertyName}
                        className="w-24 h-24 rounded-xl object-cover"
                      />
                    )}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                          apt.status === 'Upcoming' ? 'bg-[#EBF1ED] text-[#2C4334]' : 'bg-[#F4F2EB] text-[#71737D]'
                        }`}>
                          {apt.status}
                        </span>
                        <span className="text-xs text-[#71737D]">{apt.type}</span>
                      </div>
                      <h3 className="font-serif text-xl text-[#18191B] font-light">{apt.propertyName}</h3>
                      <p className="text-xs text-[#5B5D68]">{apt.propertyLocation}</p>
                      <div className="text-xs text-[#846847] font-semibold pt-1 flex items-center gap-3">
                        <span>{apt.date} · {apt.time}</span>
                        <span className="text-[#5B5D68] font-normal">Assigned: {apt.agentName}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end md:self-auto">
                    <button
                      onClick={() => onNavigate(`/properties/${apt.propertyId}`)}
                      className="px-4 py-2 bg-white border border-[#E0DDD2] hover:bg-[#18191B] hover:text-white rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors"
                    >
                      Residence Details
                    </button>
                    {apt.status === 'Upcoming' && (
                      <button
                        onClick={() => handleCancelVisit(apt.id)}
                        className="px-3 py-2 text-xs text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                        title="Cancel this appointment"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl space-y-3">
              <Calendar className="w-8 h-8 text-[#846847] mx-auto" />
              <p className="text-sm text-[#18191B] font-serif">No visit appointments booked</p>
              <button
                onClick={() => onNavigate('/properties')}
                className="text-xs font-semibold text-[#846847] underline uppercase tracking-wider"
              >
                Browse properties to schedule a tour
              </button>
            </div>
          )}
        </div>
      )}

      {/* 3. ENQUIRIES TAB */}
      {activeTab === 'enquiries' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl text-[#18191B] font-light">
              Your Inquiries & Submissions
            </h2>
            <button
              onClick={() => onNavigate('/contact')}
              className="text-xs font-semibold uppercase tracking-wider text-[#18191B] hover:text-[#846847]"
            >
              + New Inquiry
            </button>
          </div>

          {enquiries.length > 0 ? (
            <div className="space-y-4">
              {enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="p-6 bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 bg-[#18191B] text-[#FAF9F5] text-[10px] font-semibold uppercase tracking-wider rounded">
                        {enq.type}
                      </span>
                      <span className="text-xs font-semibold text-[#18191B]">
                        {enq.propertyName || `${enq.location} Portfolio`}
                      </span>
                    </div>

                    <span className="text-xs text-[#71737D]">{enq.createdAt}</span>
                  </div>

                  {enq.message && (
                    <p className="text-xs text-[#5B5D68] bg-white p-3 rounded-xl border border-[#E0DDD2]">
                      &ldquo;{enq.message}&rdquo;
                    </p>
                  )}

                  <div className="flex items-center justify-between text-xs text-[#71737D] pt-2 border-t border-[#E0DDD2]">
                    <div className="flex items-center gap-4">
                      <span>Location: {enq.location || 'Pan India'}</span>
                      {enq.budget && <span>Budget: {enq.budget}</span>}
                    </div>

                    <span className="px-2.5 py-1 bg-[#EBF1ED] text-[#2C4334] rounded-md font-semibold text-[10px] uppercase">
                      Status: {enq.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl space-y-3">
              <MessageSquare className="w-8 h-8 text-[#846847] mx-auto" />
              <p className="text-sm text-[#18191B] font-serif">No active inquiries</p>
            </div>
          )}
        </div>
      )}

      {/* 4. PROFILE SETTINGS TAB */}
      {activeTab === 'profile' && (
        <div className="bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl p-6 sm:p-10 max-w-2xl space-y-6">
          <div>
            <h2 className="font-serif text-2xl text-[#18191B] font-light">
              Client Portal Credentials
            </h2>
            <p className="text-xs text-[#71737D] mt-1">
              Update your contact details for private tour confirmations and advisory updates.
            </p>
          </div>

          <form onSubmit={handleProfileSave} className="space-y-4">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4B4D54] mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white border border-[#E0DDD2] rounded-xl px-4 py-2.5 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4B4D54] mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-[#E0DDD2] rounded-xl px-4 py-2.5 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4B4D54] mb-1">
                  Phone / Mobile
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white border border-[#E0DDD2] rounded-xl px-4 py-2.5 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4B4D54] mb-1">
                  Primary Residence City
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-white border border-[#E0DDD2] rounded-xl px-4 py-2.5 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
                />
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="px-6 py-3 bg-[#18191B] hover:bg-[#2C2D30] text-[#FAF9F5] text-xs font-semibold uppercase tracking-widest rounded-xl transition-colors"
              >
                Save Portal Details
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
